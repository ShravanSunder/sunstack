import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("sunstack-workflow-v2 design, planning, role and management audit invariants", () => {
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
