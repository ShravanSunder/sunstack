import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

function readMarkdownLoadTargetLists(markdown: string): readonly (readonly string[])[] {
  return [
    ...markdown.matchAll(
      /\bload\s+(`[^`\r\n]+`(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)`[^`\r\n]+`)*)/gi,
    ),
  ].map(([, targets = ""]) =>
    [...targets.matchAll(/`([^`\r\n]+)`/g)].flatMap(([, target]) =>
      target !== undefined && !path.isAbsolute(target) ? [target] : [],
    ),
  );
}

// Test entrypoints do not import one another. Keep this reader in sync with the split-role contract.
// Reads MUST load and IF ... load outside frontmatter, fenced blocks, and blockquotes.
// An inline quotation in running prose still counts as a call. It does not judge what a condition means.
// A fence closes on the same character at least as long as its opener, and an unclosed fence runs to the end.
function readOperativeLoadCalls(markdown: string): readonly { target: string; conditional: boolean }[] {
  const prose = markdown.replace(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, "");
  const mandatoryMarker = /\bMUST[ \t]+$/;
  const negation = /\b(?:do[ \t]+not|don['’]t|never|no[ \t]+longer|not|without)[ \t]+$/i;
  let openingFence: string | undefined;

  return prose.split(/\r?\n/).flatMap((line) => {
    const [, fenceRun, trailingText] = /^ {0,3}(`{3,}|~{3,})([^\r\n]*)$/.exec(line) ?? [];
    if (openingFence !== undefined) {
      if (fenceRun?.startsWith(openingFence) && /^[ \t]*$/.test(trailingText ?? "")) {
        openingFence = undefined;
      }
      return [];
    }
    if (fenceRun !== undefined) {
      openingFence = fenceRun;
      return [];
    }
    if (/^\s*>/.test(line)) return [];

    return [...line.matchAll(/\bload[ \t]+`([^`]+)`/g)].flatMap((match) => {
      const [, target] = match;
      const beforeLoad = line.slice(0, match.index).split(/[.!?;](?=\s)/).at(-1) ?? "";
      const conditional = /\bIF\b/.test(beforeLoad);
      const mandatory = mandatoryMarker.test(beforeLoad);
      const beforeCall = beforeLoad.replace(mandatoryMarker, "");

      return target !== undefined && (conditional || mandatory) && !negation.test(beforeCall)
        ? [{ target, conditional }]
        : [];
    });
  });
}

function loadTargetResolvesToFile(callerFile: string, target: string): boolean {
  const resolvedTarget = path.resolve(repoRoot, path.dirname(callerFile), target);
  return statSync(resolvedTarget, { throwIfNoEntry: false })?.isFile() === true;
}

describe("sunstack-workflow-v2 design, planning, role and management audit invariants", () => {
  const classificationTarget = "../../shared-references/review-rule-edit-classification.md";

  test("reads operative load calls but not negations or incidental mentions", () => {
    // Arrange
    const markdown = [
      "IF the policy is absent, load `references/fallback.md`.",
      "MUST load `references/required.md`.",
      "Do not load `references/retired.md`.",
      "Mention `references/example.md` before you load the policy.",
      "> Obsolete example: IF a legacy rubric exists, load `references/obsolete.md`.",
      "An obsolete instruction used to load `references/old.md`.",
      "IF a, then once b, and before c, load `references/guarded.md`.",
      "**Step.** MUST load `references/a.md`.",
    ].join("\n");

    // Act
    const operativeLoads = readOperativeLoadCalls(markdown);

    // Assert
    expect(operativeLoads).toEqual([
      { target: "references/fallback.md", conditional: true },
      { target: "references/required.md", conditional: false },
      { target: "references/guarded.md", conditional: true },
      { target: "references/a.md", conditional: false },
    ]);
  });

  const insideFenceCall = "MUST load `references/inside-fence.md`.";
  const afterFenceTarget = "references/after-fence.md";
  const afterFenceCall = `MUST load \`${afterFenceTarget}\`.`;

  test.each([
    {
      fenceCase: "equal-length backticks",
      lines: ["```markdown", insideFenceCall, "```", afterFenceCall],
      expectedTargets: [afterFenceTarget],
    },
    {
      fenceCase: "a longer backtick close",
      lines: ["   ```markdown", insideFenceCall, "  ````\t", afterFenceCall],
      expectedTargets: [afterFenceTarget],
    },
    {
      fenceCase: "a shorter backtick run inside the fence",
      lines: ["````markdown", "```", insideFenceCall, "````"],
      expectedTargets: [],
    },
    {
      fenceCase: "backticks inside a tilde fence",
      lines: ["~~~markdown", "```", insideFenceCall, "~~~"],
      expectedTargets: [],
    },
    {
      fenceCase: "an unclosed fence",
      lines: ["```markdown", insideFenceCall],
      expectedTargets: [],
    },
  ])("skips calls inside $fenceCase", ({ lines, expectedTargets }) => {
    // Arrange
    const markdown = lines.join("\n");

    // Act
    const loadTargets = readOperativeLoadCalls(markdown).map(({ target }) => target);

    // Assert
    expect(loadTargets).toEqual(expectedTargets);
  });

  test("load resolution requires a regular file relative to the actual caller", () => {
    // Arrange
    const callerFile = "plugins/sunstack-dev/skills/practices-review/SKILL.md";

    // Act
    const namingReferenceExists = loadTargetResolvesToFile(callerFile, "references/naming-the-revisions.md");
    const missingReferenceExists = loadTargetResolvesToFile(callerFile, "references/no-such-reference.md");

    // Assert
    expect(namingReferenceExists).toBe(true);
    expect(missingReferenceExists).toBe(false);
  });

  test.each([
    {
      caller: "practices-review/SKILL.md",
      requiredLoads: [
        "references/naming-the-revisions.md",
        "references/investigating-the-change.md",
        "references/trusted-rubric.md",
        "references/review-cases.md",
        classificationTarget,
        "../principle-verify-before-accepting/SKILL.md",
        "../principle-write-tests-that-can-fail/SKILL.md",
        "../practices-research/SKILL.md",
      ],
    },
    {
      caller: "practices-review/references/investigating-the-change.md",
      requiredLoads: ["../../practices-testing/SKILL.md"],
    },
    {
      caller: "practices-review-maintenance/SKILL.md",
      requiredLoads: [classificationTarget],
    },
  ])("$caller loads its required references and skills from files", ({ caller, requiredLoads }) => {
    // Arrange
    const callerFile = path.join("plugins/sunstack-dev/skills", caller);

    // Act
    const loadTargets = readOperativeLoadCalls(readRepoFile(callerFile)).map(({ target }) => target);

    // Assert
    for (const target of requiredLoads) {
      expect(loadTargets, `${caller} loads ${target}`).toContain(target);
      expect(loadTargetResolvesToFile(callerFile, target), `${caller} resolves ${target}`).toBe(true);
    }
  });

  test("the review file shape reference has no operative load of the shared rule-edit classification", () => {
    // Arrange
    const shapeFile =
      "plugins/sunstack-dev/skills/practices-review-maintenance/references/review-file-shape.md";

    // Act
    const loadedFilenames = readOperativeLoadCalls(readRepoFile(shapeFile))
      .map(({ target }) => path.basename(target));

    // Assert
    expect(loadedFilenames).not.toContain(path.basename(classificationTarget));
  });

  test("Lead loads the ordered design chain and the UI acceptance procedure", () => {
    // Arrange
    const skillsRoot = "plugins/sunstack-workflow-v2/skills";
    const leadDir = path.join(skillsRoot, "role-lead");
    const acceptanceDir = path.join(leadDir, "references");
    const phaseNames = [
      "design-specification",
      "design-program",
      "design-verification",
      "design-review",
    ];
    const expectedChain = phaseNames.map((phase) =>
      path.join(repoRoot, skillsRoot, phase, "SKILL.md"),
    );
    const uiProcedure = path.join(repoRoot, acceptanceDir, "ui-acceptance.md");

    // Act
    const phaseLoads = readMarkdownLoadTargetLists(
      readRepoFile(path.join(leadDir, "SKILL.md")),
    ).map((targets) =>
      targets
        .map((target) => path.resolve(repoRoot, leadDir, target))
        .filter(
          (target) =>
            path.basename(target) === "SKILL.md" &&
            phaseNames.includes(path.basename(path.dirname(target))),
        ),
    );
    const uiLoads = readMarkdownLoadTargetLists(
      readRepoFile(path.join(acceptanceDir, "accepting-work.md")),
    )
      .flat()
      .filter((target) => path.basename(target) === "ui-acceptance.md");

    // Assert
    expect(phaseLoads, "Lead design-chain load order").toContainEqual(expectedChain);
    expect(uiLoads, "accepting-work.md loads the UI acceptance procedure").not.toHaveLength(0);
    for (const target of uiLoads) {
      expect(path.resolve(repoRoot, acceptanceDir, target)).toBe(uiProcedure);
    }
    for (const target of [...expectedChain, uiProcedure]) {
      expect(statSync(target, { throwIfNoEntry: false })?.isFile(), target).toBe(true);
    }
  });

  test("all four v2 design skills load the canonical design-rule runner", () => {
    // Arrange
    const skillsRoot = "plugins/sunstack-workflow-v2/skills";
    const designSkills = [
      "design-specification",
      "design-program",
      "design-verification",
      "design-review",
    ];
    const runnerPath = path.join(
      repoRoot,
      skillsRoot,
      "design-review/references/design-rules-run.md",
    );

    for (const skill of designSkills) {
      const callerDir = path.join(skillsRoot, skill);
      const caller = readRepoFile(path.join(callerDir, "SKILL.md"));

      // Act
      const resolvedLoads = [...caller.matchAll(/\bload\s+`([^`\r\n]+)`/gi)].flatMap(
        ([, target]) =>
          target !== undefined && path.basename(target) === "design-rules-run.md"
            ? [path.resolve(repoRoot, callerDir, target)]
            : [],
      );

      // Assert
      expect(resolvedLoads, skill).not.toHaveLength(0);
      for (const target of resolvedLoads) {
        expect(target, skill).toBe(runnerPath);
      }
    }
    expect(statSync(runnerPath, { throwIfNoEntry: false })?.isFile(), runnerPath).toBe(true);
  });

  test("D3 & D14: design-review references avoid duplicate design-documents loads and hoist shared lane schema preamble while keeping all 15 lane files separate", () => {
    const revSpec = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/design-review/references/reviewing-specification.md",
    );
    const revFour = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/design-review/references/reviewing-four-document-design.md",
    );
    expect(revSpec).not.toContain("MUST load `sunstack-dev/shared-references/design-documents.md`");
    expect(revFour).not.toContain("MUST load `sunstack-dev/shared-references/design-documents.md`");

    const laneSchema = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/design-review/references/lanes/lane-schema.md",
    );
    expect(laneSchema).toContain("requires the complete target/source set and is read-only");
    expect(laneSchema).toContain("stricter prerequisites or narrower boundaries");

    const allLanes = [
      "architecture-boundary.md",
      "artifact-navigation.md",
      "chunk-reviewer.md",
      "contract.md",
      "dispel.md",
      "failure-concurrency.md",
      "implementation-difference.md",
      "lane-schema.md",
      "mode-complete-reviewer.md",
      "platform-harness.md",
      "proof-challenge.md",
      "proof.md",
      "reader-understanding.md",
      "security-trust.md",
      "specification-authority.md",
    ];
    for (const file of allLanes) {
      const rel = `plugins/sunstack-workflow-v2/skills/design-review/references/lanes/${file}`;
      expect(existsSync(path.join(repoRoot, rel)), rel).toBe(true);
    }
  });
});
