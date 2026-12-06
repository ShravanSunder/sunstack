import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const readRepoFile = (relativePath: string): string => readFileSync(path.join(repoRoot, relativePath), "utf8");

const auditSkillPath = "plugins/sunstack-dev/skills/audit-verification-and-review/SKILL.md";
const readerSections = [
  {
    standardPath: "plugins/sunstack-dev/skills/practices-verification-maintenance/references/project-skill-layout.md",
    loadPath: "../practices-verification-maintenance/references/project-skill-layout.md",
    heading: "Checking a finished skill by reading",
  },
  {
    standardPath: "plugins/sunstack-dev/skills/practices-review-maintenance/references/review-file-shape.md",
    loadPath: "../practices-review-maintenance/references/review-file-shape.md",
    heading: "Checking a finished file by reading",
  },
] as const;

describe("audit-verification-and-review enters each standard at a section its owner keeps", () => {
  test.each(readerSections)("$heading is a section of its standard and is named by the audit", ({ standardPath, loadPath, heading }) => {
    // Arrange
    const standardLines = readRepoFile(standardPath).split("\n");
    const auditSkill = readRepoFile(auditSkillPath);

    // Act
    const headingCount = standardLines.filter((line) => line === `## ${heading}`).length;

    // Assert
    expect(headingCount, `${standardPath} must have exactly one "## ${heading}" section`).toBe(1);
    expect(auditSkill, "the audit must load the standard by its relative path").toContain(loadPath);
    expect(auditSkill, "the audit must name the section it enters at").toContain(`"${heading}"`);
    const loadLine = auditSkill.split("\n").find((line) => line.includes(`load \`${loadPath}\``));
    expect(loadLine, "the load and the section it enters at must sit in one call").toContain(`"${heading}"`);
  });
});

const maintenanceSkills = [
  { skillPath: "plugins/sunstack-dev/skills/practices-review-maintenance/SKILL.md", scopeCue: "with the rubric as its only scope" },
  { skillPath: "plugins/sunstack-dev/skills/practices-verification-maintenance/SKILL.md", scopeCue: "with this app's verification skill as its only scope" },
] as const;
const auditLoad = "load `../audit-verification-and-review/SKILL.md`";
const namedTestLoad = "load `../audit-tests/SKILL.md`";

// The text of one call: from its load to the next call's condition or the end of the line.
const callText = (skill: string, load: string): string => {
  const start = skill.indexOf(load);
  if (start < 0) return "";
  const rest = skill.slice(start);
  const nextCall = rest.slice(load.length).search(/ IF |\n/);
  return nextCall < 0 ? rest : rest.slice(0, load.length + nextCall);
};

describe("each maintenance practice takes what is stale from the audit and reads named tests by source only", () => {
  test.each(maintenanceSkills)("$skillPath loads the audit on its own scope and the named-test route with no run", ({ skillPath, scopeCue }) => {
    // Arrange
    const skill = readRepoFile(skillPath);

    // Act
    const auditCall = callText(skill, auditLoad);
    const namedTestCall = callText(skill, namedTestLoad);

    // Assert
    expect(auditCall, "the first audit call must name its one scope and the target commit").toContain(scopeCue);
    expect(auditCall).toContain("the target commit step 1 named");
    expect(namedTestCall, "the named-test call must stay on the few-named-tests route").toContain("on its route for a few named tests");
    expect(namedTestCall, "the named-test call must read source and run nothing").toContain("reading source with no baseline run and executing nothing");
  });

  test("the review file's reader enters the history reference at a section it keeps", () => {
    // Arrange
    const shape = readRepoFile("plugins/sunstack-dev/skills/practices-review-maintenance/references/review-file-shape.md");
    const pastMisses = readRepoFile("plugins/sunstack-dev/skills/practices-review-maintenance/references/past-misses.md").split("\n");

    // Act
    const missesCall = shape.split("\n").find((line) => line.includes("load `past-misses.md`")) ?? "";

    // Assert
    expect(missesCall, "the reader must name the section that defines a miss").toContain("\"What counts as a miss\"");
    expect(pastMisses.filter((line) => line === "## What counts as a miss")).toHaveLength(1);
  });
});
