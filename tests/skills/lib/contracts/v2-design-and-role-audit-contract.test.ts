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

describe("sunstack-workflow-v2 design, planning, role and management audit invariants", () => {
  const classificationTarget = "../../shared-references/review-rule-edit-classification.md";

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
    const loadTargets = readMarkdownLoadTargetLists(readRepoFile(callerFile)).flat();

    // Assert
    for (const target of requiredLoads) {
      expect(loadTargets, `${caller} loads ${target}`).toContain(target);
      const resolvedTarget = path.resolve(repoRoot, path.dirname(callerFile), target);
      expect(statSync(resolvedTarget, { throwIfNoEntry: false })?.isFile(), resolvedTarget).toBe(true);
    }
  });

  test("the review file shape reference does not load the shared rule-edit classification", () => {
    // Arrange
    const shapeFile =
      "plugins/sunstack-dev/skills/practices-review-maintenance/references/review-file-shape.md";

    // Act
    const loadedFilenames = readMarkdownLoadTargetLists(readRepoFile(shapeFile))
      .flat()
      .map((target) => path.basename(target));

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
