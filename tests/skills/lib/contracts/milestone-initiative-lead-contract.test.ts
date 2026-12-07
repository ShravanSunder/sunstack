import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const targetFiles = {
  roleInitiativeLead: "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  roleInitiativeLeadYaml:
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/agents/openai.yaml",
} as const;

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("milestone and initiative lead contracts (S1-S8)", () => {
  test("S2, S3, S6, S8: role-initiative-lead defines map, mandatory map-batch review, persisted deconfliction, decision ledger, lifecycle, S6, and all four receipt checks", () => {
    // Arrange
    const skill = readRepoFile(targetFiles.roleInitiativeLead);
    const yaml = readRepoFile(targetFiles.roleInitiativeLeadYaml);

    // Act: inspect skill text and OpenAI invocation config.

    // Assert
    expect(skill).toContain("Base dependency: locate `sunstack-dev:presentation-html`");
    expect(skill).toContain("with or without declared milestones");
    expect(skill).toContain("never build product code inside milestone chunks");
    expect(skill).toContain("Zero-orphan pass and mandatory map-batch review:");
    expect(skill).toContain(
      "in a milestone-based initiative, any `core` deliverable sits outside all milestones or in two milestones",
    );
    expect(skill).toContain("new or changed milestone map lacks a clean independent different-lineage map-batch review");
    expect(skill).toContain("Shared-surface deconfliction:");
    expect(skill).toContain("persist that assignment in the active milestone map");
    expect(skill).toContain("docs/initiatives/<slug>/initiative-decisions.ts");
    expect(skill).toContain("Milestone Lead lifecycle:");
    expect(skill).toContain("role: lead");
    expect(skill).toContain(
      "When the owner repeats the same correction category a third time in a session, stop appending prose notes, checkpoint current state to files, and propose either rotating to a fresh Lead session or adding a structural or mechanical check that blocks the recurrence.",
    );
    expect(skill).toContain('"I saved a note this time, so I won\'t repeat it."');
    expect(skill).toContain("Receipt-verified milestone status recording:");
    expect(skill).toContain("record only milestone status in the active milestone map");
    expect(skill).toContain("merged commit SHA on the integration branch");
    expect(skill).toContain("original Verifier report on disk");
    expect(skill).toContain("independent delivery review clean pass");
    expect(skill).toContain("passing design/initiative check");
    expect(skill).toContain("load `sunstack-dev:principle-verify-before-accepting`");
    expect(skill).toContain("distinct from the Milestone Lead's pre-review five-condition acceptance");
    expect(skill).not.toContain("## Typed assignment");
    expect(skill).not.toContain("// import type { LeadPacket }");
    expect(yaml).toContain("allow_implicit_invocation: true");
  });
});
