import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const runtimePluginNames = ["sunstack-dev", "sunstack-workflow-v2"] as const;
const activeSkillRoots = runtimePluginNames.map((name) => path.join(repoRoot, "plugins", name, "skills"));
const discoverRuntimeEntrypoints = (repositoryRoot: string): readonly string[] =>
  runtimePluginNames.flatMap((name) => {
    const root = path.join(repositoryRoot, "plugins", name, "skills");
    if (!existsSync(root)) return [];
    return readdirSync(root, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name === "SKILL.md")
      .map((entry) => path.join(entry.parentPath, entry.name));
  });
const retiredSkillRoot = path.join(
  repoRoot,
  "plugins/sunstack-dev/retired-skills",
);
const provenanceSkillNames = [
  "orchestrator-goal",
  "plan-creation-swarm",
  "plan-review-swarm",
  "implementation-execute-plan",
  "implementation-review-swarm",
] as const;

const fullyRetiredSkillNames = [
  "plan-creation-swarm",
  "plan-review-swarm",
  "implementation-execute-plan",
  "implementation-review-swarm",
] as const;

describe("retired skill runtime discoverability", () => {
  test("keeps complete provenance outside the active skill root", () => {
    for (const skillName of provenanceSkillNames) {
      const activeSkillPaths = activeSkillRoots.map((root) => path.join(root, skillName));
      const retiredSkillPath = path.join(retiredSkillRoot, skillName);

      expect(existsSync(path.join(retiredSkillPath, "SKILL.retired.md"))).toBe(
        true,
      );

      for (const activeSkillPath of activeSkillPaths) expect(existsSync(activeSkillPath)).toBe(false);
    }
  });

  test("active skill discovery sees no retired entrypoint", () => {
    const activeEntrypoints = discoverRuntimeEntrypoints(repoRoot);

    for (const entrypoint of activeEntrypoints) {
      for (const skillName of fullyRetiredSkillNames) {
        expect(entrypoint).not.toContain(`${path.sep}${skillName}${path.sep}`);
      }
    }
  });
});
