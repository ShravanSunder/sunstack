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
  });
});
