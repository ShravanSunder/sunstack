import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { AgentJobPacket } from "../../../../plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/agent-job-packet.ts";
import { LeadPacket } from "../../../../plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/role-contracts/lead-contract.ts";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const targetFiles = {
  roleInitiativeLead: "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  roleInitiativeLeadYaml:
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/agents/openai.yaml",
} as const;

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const leadBase = {
  role: "lead" as const,
  outcome: "Deliver M1 runnable messaging outcome across projects",
  sources: [
    {
      kind: "pointer" as const,
      location: "docs/initiatives/messaging/milestones.ts",
      relevance: "Owner-approved milestone map",
    },
  ],
  limits: { access: "inspect" as const },
  stopCondition: "Return on milestone completion or an unresolved owner decision",
  returnContract: { kind: "owned-result" as const, owner: "role-lead" },
  workLog: { kind: "noRecord" as const, gap: "Fixture validates packet shape" },
  ownerIntent: "Ship M1 end-to-end messaging before starting M2",
  governingContext: "initiative.ts, milestones.ts, and initiative-decisions.ts",
};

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
    expect(skill).toContain("## Typed assignment");
    expect(skill).not.toContain("// import type { LeadPacket }");
    expect(yaml).toContain("allow_implicit_invocation: true");
  });

  test("LeadPacket discriminated union validates all five valid variants (including omitted leadScope) through both LeadPacket and nested AgentJobPacket while rejecting cross-role mixes and missing milestoneId", () => {
    // Arrange
    const initiativePacket = {
      ...leadBase,
      leadScope: "initiative" as const,
      executionForm: "main" as const,
      requiredReads: { charter: "role-initiative-lead" as const, practices: [], principles: [] },
    };
    const projectExplicitPacket = {
      ...leadBase,
      leadScope: "project" as const,
      executionForm: "main" as const,
      requiredReads: { charter: "role-lead" as const, practices: [], principles: [] },
    };
    const projectDefaultPacket = {
      ...leadBase,
      executionForm: "main" as const,
      requiredReads: { charter: "role-lead" as const, practices: [], principles: [] },
    };
    const milestoneMainPacket = {
      ...leadBase,
      leadScope: "milestone" as const,
      milestoneId: "M1",
      executionForm: "main" as const,
      requiredReads: { charter: "role-lead" as const, practices: [], principles: [] },
    };
    const milestoneSidekickPacket = {
      ...leadBase,
      leadScope: "milestone" as const,
      milestoneId: "M1",
      executionForm: "sidekick" as const,
      requiredReads: { charter: "role-lead" as const, practices: [], principles: [] },
    };
    const validPackets = [
      initiativePacket,
      projectExplicitPacket,
      projectDefaultPacket,
      milestoneMainPacket,
      milestoneSidekickPacket,
    ];
    const invalidPackets = [
      { ...initiativePacket, executionForm: "sidekick" },
      {
        ...initiativePacket,
        requiredReads: { charter: "role-lead", practices: [], principles: [] },
      },
      { ...projectExplicitPacket, executionForm: "sidekick" },
      { ...projectDefaultPacket, executionForm: "sidekick" },
      {
        ...milestoneSidekickPacket,
        requiredReads: { charter: "role-initiative-lead", practices: [], principles: [] },
      },
      {
        ...leadBase,
        leadScope: "milestone" as const,
        executionForm: "sidekick" as const,
        requiredReads: { charter: "role-lead" as const, practices: [], principles: [] },
      },
    ];

    // Act
    const validLeadResults = validPackets.map((pkt) => LeadPacket.safeParse(pkt).success);
    const validUnionResults = validPackets.map((pkt) => AgentJobPacket.safeParse(pkt).success);
    const invalidLeadResults = invalidPackets.map((pkt) => LeadPacket.safeParse(pkt).success);

    // Assert
    expect(validLeadResults).toEqual([true, true, true, true, true]);
    expect(validUnionResults).toEqual([true, true, true, true, true]);
    expect(invalidLeadResults).toEqual([false, false, false, false, false, false]);
  });
});
