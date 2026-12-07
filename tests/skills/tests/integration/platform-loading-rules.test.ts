import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { afterEach, expect, test } from "vitest";
import {
  cleanupRulebookFixtures,
  configRelative,
  createRulebookFixture,
  type NativeReport,
  nativeReportSchema,
  readJson,
  runNativeLint,
  writeJson,
} from "#test-support/sunstack-process";

afterEach(cleanupRulebookFixtures);

async function lintPlatformSkill(options: {
  readonly file: string;
  readonly content: string;
}): Promise<NativeReport> {
  const root = createRulebookFixture();
  const target = path.join(root, options.file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, options.content);

  const filename = path.join(root, configRelative);
  const config = readJson(filename);
  config["filters"] = {};
  config["rulebook"] = [
    {
      markdown: "../references/platform.md",
      rules: "platform.rules.json",
    },
  ];
  writeJson(filename, config);

  const output = await runNativeLint({ root, arguments: ["--format", "json", options.file] });
  const report = nativeReportSchema.parse(JSON.parse(output.stdout));

  expect(output.status, output.stderr).toBe(report.counts.error ? 1 : 0);
  expect(report.usage.model_requests).toBe(0);
  return report;
}

function makeSkill(body: string): string {
  return [
    "---",
    "name: sample-skill",
    'description: "Use when checking multi-harness loading rules."',
    "---",
    "",
    "# Sample Skill",
    "",
    body,
    "",
  ].join("\n");
}

test.each([
  ["Claude tilde path", "Read `~/.claude/plugins/cache/base/1.0.0/skills/foo/SKILL.md`."],
  ["Codex tilde path", "Read `~/.codex/plugins/cache/base/1.0.0/skills/foo/SKILL.md`."],
  ["Cursor tilde path", "Read `~/.cursor/plugins/cache/base/abc123/skills/foo/SKILL.md`."],
  ["Antigravity tilde path", "Read `~/.gemini/config/plugins/base/skills/foo/SKILL.md`."],
  ["$HOME Claude path", "Read `$HOME/.claude/plugins/installed_plugins.json`."],
  ["${HOME} Cursor path", "Read `${HOME}/.cursor/plugins/cache/base/hash/SKILL.md`."],
  ["$HOME Antigravity path", "Read `$HOME/.gemini/config/plugins/base/SKILL.md`."],
  ["macOS user home Codex path", "Read `/Users/alice/.codex/plugins/cache/base/SKILL.md`."],
  ["Linux user home Claude path", "Read `/home/bob/.claude/plugins/cache/base/SKILL.md`."],
  ["${CODEX_HOME} path", "Read `${CODEX_HOME}/plugins/cache/base/SKILL.md`."],
  ["$CODEX_HOME path", "Read `$CODEX_HOME/plugins/base/SKILL.md`."],
  ["$CLAUDE_CONFIG_DIR path", "Read `$CLAUDE_CONFIG_DIR/plugins/installed_plugins.json`."],
  ["${CLAUDE_CONFIG_DIR} path", "Read `${CLAUDE_CONFIG_DIR}/plugins/cache/base/SKILL.md`."],
] satisfies [string, string][])(
  "K001 flags hardcoded host plugin cache path: %s",
  async (_label, line) => {
    const report = await lintPlatformSkill({
      file: "plugins/sample/skills/sample-skill/SKILL.md",
      content: makeSkill(line),
    });
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        rule: "platform.no-hardcoded-host-cache-path",
        severity: "error",
      }),
    );
  },
);

test.each([
  ["two-up plugins traversal", "Load `../../plugins/core/skills/foo/SKILL.md`."],
  ["three-up plugins traversal", "Load `../../../plugins/core/skills/foo/SKILL.md`."],
  ["other plugin skills traversal", "Load `../../../core-plugin/skills/foo/SKILL.md`."],
  ["other plugin shared-references traversal", "Load `../../../core-plugin/shared-references/bar.md`."],
] satisfies [string, string][])(
  "K002 flags cross-plugin relative traversal: %s",
  async (_label, line) => {
    const report = await lintPlatformSkill({
      file: "plugins/sample/skills/sample-skill/references/guide.md",
      content: `# Guide\n\n${line}\n`,
    });
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        rule: "platform.no-cross-plugin-relative-traversal",
        severity: "warn",
      }),
    );
  },
);

test("K001 and K002 allow valid local, same-plugin, symlink, and placeholder paths", async () => {
  const report = await lintPlatformSkill({
    file: "plugins/sample/skills/sample-skill/references/checks/guide.md",
    content: [
      "# Guide",
      "",
      "- MUST load `references/foo.md` and return the check result.",
      "- MUST load `../sibling/SKILL.md` and return the sibling decision.",
      "- MUST load `../../shared-references/foo.md` and return the shared contract.",
      "- MUST load `../../../shared-references/foo.md` and return the shared contract.",
      "- MUST load `../../../domain-skill-crafting/references/calls-and-placement.md` and return its standards.",
      "- Valid project-local symlink: `../../.agents/skills/verify-app`.",
      "- Teaching placeholder: never write `../../../<other-plugin>/skills/<name>/SKILL.md`.",
      "",
    ].join("\n"),
  });
  expect(report.findings).toEqual([]);
  expect(report.counts).toEqual({ warn: 0, error: 0 });
});

test("K003 is not_applicable on same-plugin skills and on N1 prose 'use `path:line` anchors'", async () => {
  const report = await lintPlatformSkill({
    file: "plugins/sample/skills/sample-skill/SKILL.md",
    content: makeSkill(
      [
        "MUST load `../sibling/SKILL.md` and return its verdict.",
        "MUST load `../../shared-references/foo.md` and return its schema.",
        "In findings, use `path:line` anchors so every claim can be checked.",
      ].join("\n\n"),
    ),
  });
  expect(report.findings).toEqual([]);
  expect(
    report.results.find(
      (result) => result.name === "platform.cross-plugin-load-declares-base-root-anchor",
    )?.outcome,
  ).toBe("not_applicable");
});

test.each([
  ["direct cross-plugin load", "MUST load `core:domain-sql` and return the schema decision."],
  ["v1-style through invocation", "Route checks through `other:skill` and return the status."],
  ["cross-plugin subpath load", "MUST load `other:skill/references/guide.md` and return its verdict."],
  [
    "cross-plugin shared-references with unrelated same-plugin ../../",
    "First read `../../shared-references/local.md`.\n\n## Next\n\nIF blocked, load `core/shared-references/bar.md` and return the escalation brief.",
  ],
] satisfies [string, string][])(
  "K003 warns when a SKILL.md lacks a base-root anchor declaration: %s",
  async (_label, body) => {
    const report = await lintPlatformSkill({
      file: "plugins/sample/skills/sample-skill/SKILL.md",
      content: makeSkill(body),
    });
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        rule: "platform.cross-plugin-load-declares-base-root-anchor",
        severity: "warn",
      }),
    );
  },
);

test("K003 passes when SKILL.md declares an H1 base-root anchor lookup", async () => {
  const report = await lintPlatformSkill({
    file: "plugins/sample/skills/sample-skill/SKILL.md",
    content: makeSkill(
      [
        "Base dependency: locate `core:anchor` using the host's listed skill path; walk `../..` from its skill directory to the target plugin root.",
        "",
        "## Steps",
        "",
        "MUST load `core:domain-sql` and return the schema decision.",
      ].join("\n"),
    ),
  });
  expect(report.findings).toEqual([]);
  expect(
    report.results.find(
      (result) => result.name === "platform.cross-plugin-load-declares-base-root-anchor",
    )?.outcome,
  ).toBe("pass");
});

test("K003 passes with multi-line anchor declaration and late H2 through-call", async () => {
  const report = await lintPlatformSkill({
    file: "plugins/sample/skills/sample-skill/SKILL.md",
    content: makeSkill(
      [
        "Locate the advertised anchor skill `other:anchor` via the host path.",
        "Walk `../..` to the installed root before reading skills beneath it.",
        "",
        "## Step 1",
        "",
        "Gather facts.",
        "",
        "## Step 2",
        "",
        "Delegate verification through `other:skill` and return the findings.",
      ].join("\n"),
    ),
  });
  expect(report.findings).toEqual([]);
  expect(
    report.results.find(
      (result) => result.name === "platform.cross-plugin-load-declares-base-root-anchor",
    )?.outcome,
  ).toBe("pass");
});

test.each([
  ["bare skill in MUST load", "- MUST load `practices-manage-agents` and return the selected model."],
  ["bare skill in IF load", "- IF delegating work, load `practices-delegation` and return the route."],
  ["bare skill after inline-code predicate", "- IF status is `blocked`, load `practices-wrapup` and return the state."],
  ["bare skill after quoted-value predicate", '- IF status is "blocked", load `practices-wrapup` and return the state.'],
  ["bare skill after straight single-quoted predicate", "- IF status is 'blocked', load `practices-wrapup` and return the state."],
  ["bare skill after curly single-quoted predicate", "- IF status is \u2018blocked\u2019, load `practices-wrapup` and return the state."],
  ["bare skill after possessive apostrophe", "- After the run's design, IF ready, load `practices-wrapup` and return the state."],
  ["bare skill on second line of paragraph", "Read the checklist first.\nMUST load `practices-manage-agents` and return the route."],
  ["bare second target", "- MUST load `references/guide.md` and `practices-wrapup` and return both."],
  ["bare third target after Oxford comma", "- MUST load `references/a.md`, `references/b.md`, and `practices-wrapup` and return all three."],
  ["bare wildcard target", "- IF managing ops, load `ops-*` and return the status."],
  ["wildcard target after 'load the'", "- IF drawing a picture, load the `presentation-*` skill and return the view."],
  ["qualified wildcard target", "- IF managing ops, load `sunstack-dev:ops-*` and return the status."],
  ["question-mark glob target", "- IF managing ops, load `ops-?` and return the status."],
  ["absolute non-cache path", "- MUST load `/opt/skills/guide.md` and return its steps."],
  ["Windows absolute path", "- MUST load `C:\\skills\\guide.md` and return its steps."],
  ["UNC absolute path", "- MUST load `\\\\server\\share\\guide.md` and return its steps."],
] satisfies [string, string][])(
  "K004 flags non-portable load target: %s",
  async (_label, line) => {
    const report = await lintPlatformSkill({
      file: "plugins/sample/skills/sample-skill/SKILL.md",
      content: makeSkill(
        [
          "Base dependency: locate `sunstack-dev:presentation-html` using the host's listed skill path; walk `../..` to the base plugin root.",
          "",
          "## Methods",
          "",
          line,
        ].join("\n"),
      ),
    });
    expect(report.findings).toContainEqual(
      expect.objectContaining({
        rule: "platform.portable-load-target",
        severity: "warn",
      }),
    );
  },
);

test("K004 passes portable relative, qualified, template, and mixed valid+quoted-example load targets", async () => {
  const report = await lintPlatformSkill({
    file: "plugins/sample/skills/sample-skill/SKILL.md",
    content: makeSkill(
      [
        "Base dependency: locate `sunstack-dev:presentation-html` using the host's listed skill path; walk `../..` to the base plugin root.",
        "",
        "## Methods",
        "",
        "- MUST load `references/guide.md` and return its steps.",
        "- IF needed, load `../sibling/SKILL.md` and return its check.",
        "- MUST load `../../shared-references/design-documents.md` and return the hierarchy.",
        "- IF wrapping up, load `sunstack-dev:practices-wrapup` and return the verified state.",
        "- IF writing code, load `sunstack-dev:domain-<lang>` and return the language standards.",
        "- IF checking rules, load `rules/README.md` and return the rule index.",
        "- IF reading a guide, load the `references/guide.md` file and return its steps.",
        "- MUST load `references/guide.md` and never write \"MUST load `practices-manage-agents`\" as a bare name.",
        "- IF ready, load `references/guide.md`. Never write \"IF blocked, load `ops-*`\".",
      ].join("\n"),
    ),
  });
  expect(report.findings).toEqual([]);
  const k004Results = report.results.filter(
    (result) => result.name === "platform.portable-load-target",
  );
  expect(k004Results.length).toBeGreaterThanOrEqual(9);
  expect(k004Results.every((result) => result.outcome === "pass")).toBe(true);
});

test.each([
  ["straight double quotes", '- Never write "MUST load `practices-manage-agents`" as a bare name.'],
  ["straight single quotes", "- Never write 'MUST load `practices-manage-agents`' as a bare name."],
  ["curly double quotes", "- Never write \u201cMUST load `practices-manage-agents`\u201d as a bare name."],
  ["curly single quotes", "- Never write \u2018MUST load `practices-manage-agents`\u2019 as a bare name."],
  ["wrapped multi-line quoted example", '- Never write "bad example:\nMUST load `practices-manage-agents`" in a skill.'],
  ["straight single quotes with internal apostrophe", "- Never write 'After the run's design, MUST load `ops-*`' as an instruction."],
  ["curly single quotes with internal apostrophe", "- Never write \u2018After the run\u2019s design, MUST load `ops-*`\u2019 as an instruction."],
  ["quoted 'load the' wildcard example", '- Never write "IF drawing, load the `presentation-*` skill" as a wildcard.'],
] satisfies [string, string][])(
  "K004 is not_applicable on standalone quoted negative example: %s",
  async (_label, line) => {
    const report = await lintPlatformSkill({
      file: "plugins/sample/skills/sample-skill/SKILL.md",
      content: makeSkill(
        [
          "## Methods",
          "",
          line,
        ].join("\n"),
      ),
    });
    expect(report.findings).toEqual([]);
    const k004Results = report.results.filter(
      (result) => result.name === "platform.portable-load-target",
    );
    expect(k004Results.length).toBeGreaterThan(0);
    expect(k004Results.every((result) => result.outcome === "not_applicable")).toBe(true);
  },
);
