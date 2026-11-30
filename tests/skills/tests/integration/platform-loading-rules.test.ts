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
