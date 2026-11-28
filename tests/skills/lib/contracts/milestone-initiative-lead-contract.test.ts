import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { AgentJobPacket } from "../../../../plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/agent-job-packet.ts";
import { DelegatedAgentCall } from "../../../../plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/delegated-agent-call.ts";
import { LeadPacket } from "../../../../plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/role-contracts/lead-contract.ts";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const targetFiles = {
  designDocuments: "plugins/sunstack-dev/shared-references/design-documents.md",
  roleInitiativeLead: "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  roleInitiativeLeadYaml:
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/agents/openai.yaml",
  roleLead: "plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md",
  leadReviewRef:
    "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-checker-review.md",
  roleImplementer: "plugins/sunstack-workflow-v2/skills/role-implementer/SKILL.md",
  roleChecker: "plugins/sunstack-workflow-v2/skills/role-checker/SKILL.md",
  checkerReviewDuty: "plugins/sunstack-workflow-v2/skills/role-checker/references/review-duty.md",
  checkerReviewWithLead:
    "plugins/sunstack-workflow-v2/skills/role-checker/references/review-with-lead.md",
  planImplementation: "plugins/sunstack-workflow-v2/skills/plan-implementation/SKILL.md",
  manageAgents: "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
  recipientStartup:
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/recipient-startup.md",
  designSpecification: "plugins/sunstack-workflow-v2/skills/design-specification/SKILL.md",
  designReview: "plugins/sunstack-workflow-v2/skills/design-review/SKILL.md",
  v2Readme: "plugins/sunstack-workflow-v2/README.md",
  v2Agents: "plugins/sunstack-workflow-v2/AGENTS.md",
  rootReadme: "README.md",
  pluginsReadme: "plugins/README.md",
  rootAgents: "AGENTS.md",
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
  test("S1: design-documents.md owns Project, Deliverable, Milestone, active scope, design depth, interim stand-in, initiative-decisions.ts, and single order rule", () => {
    // Arrange
    const doc = readRepoFile(targetFiles.designDocuments);

    // Act: contract is checked directly against the shared reference wording.

    // Assert
    expect(doc).toContain("full-stack capability or domain design home");
    expect(doc).toContain("never a horizontal stack layer");
    expect(doc).toContain("never a 1:1 rename of a project bucket");
    expect(doc).toContain("belongs to exactly one Milestone (zero orphans)");
    expect(doc).toContain("supporting parallel open milestones");
    expect(doc).toContain("**active project** means any open project at the lowest open number");
    expect(doc).toContain("governed by the target deliverable scope's earliest milestone");
    expect(doc).toContain("docs/initiatives/<slug>/milestones.ts");
    expect(doc).toContain("docs/initiatives/<slug>/initiative-decisions.ts");
    expect(doc).toContain("using the guide's `DesignDecision` schema without extra non-schema fields");
    expect(doc).toContain("when milestones are declared, milestone order governs");
    expect(doc).toContain("milestone that is neither this one nor one of its prerequisites");
    expect(doc).toContain("When no milestones are declared, project-number order");
  });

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

  test("S2, S3, S5, S6, S8: role-lead focuses on Project/Milestone Lead with internal receive-side startup, receipt list, order cutover, S5, and S6", () => {
    // Arrange
    const skill = readRepoFile(targetFiles.roleLead);
    const reviewRef = readRepoFile(targetFiles.leadReviewRef);

    // Act: inspect Lead skill and Checker review reference.

    // Assert
    expect(skill).toContain(
      "**Project Lead** (standalone project, or a project inside an initiative with no declared milestones)",
    );
    expect(skill).toContain("**Milestone Lead**");
    expect(skill).toContain(
      "merged commit SHA, original Verifier report path, clean independent review pass, and passing design/initiative check",
    );
    expect(skill).toContain(
      "IF a live call selects `role: lead`, MUST load `../practices-manage-agents/references/recipient-startup.md` and validate the milestone `LeadPacket` (`executionForm: sidekick`, `leadScope: milestone`, `milestoneId`) internally without a packet readback",
    );
    expect(skill).toContain("verify from governing sources that the Initiative Lead commissioned it");
    expect(skill).toContain(
      "Route any change to a shared entity, contract, or rule relied on by another milestone",
    );
    expect(skill).toContain("route the new `core` deliverable's milestone membership through the Initiative Lead");
    expect(skill).not.toContain("IF the owner starts an initiative or adds a project to one");
    expect(skill).toContain(
      "Do not delete working product behavior or its existing behavior tests on the integration branch until the replacement carries a verified end-to-end journey proving parity on that branch, unless the owner explicitly retires that behavior with a cited owner decision.",
    );
    expect(skill).toContain(
      '"we\'ll delete the old path now and finish the replacement in the next slice."',
    );
    expect(skill).toContain(
      "When the owner repeats the same correction category a third time in a session, stop appending prose notes, checkpoint current state to files, and propose either rotating to a fresh Lead session or adding a structural or mechanical check that blocks the recurrence.",
    );
    expect(skill).toContain('"I saved a note this time, so I won\'t repeat it."');
    expect(reviewRef).toContain("For full delivery review, MUST load `accepting-work.md`");
    expect(reviewRef).toContain("**Full delivery review inputs:**");
    expect(reviewRef).toContain("**Map-batch / initiative-direction review inputs:**");
    expect(reviewRef).toContain("no five-condition acceptance artifact or Verifier report is required");
    expect(reviewRef).toContain("Different-lineage independent review gates both Initiative Lead");
  });

  test("S4 & S5: role-implementer branches Lead fallback, admits milestone/active-project core deliverables, and enforces parity before deletion", () => {
    // Arrange
    const skill = readRepoFile(targetFiles.roleImplementer);

    // Act: inspect Implementer skill wording.

    // Assert
    expect(skill).toContain(
      "an Initiative Lead (`role-initiative-lead`) routes product work to a Milestone Lead (`role-lead`) rather than commissioning an Implementer directly",
    );
    expect(skill).toContain(
      "Inside a typed project or initiative, refuse any product-changing commission that does not name a `core` deliverable ID in the current milestone (or the active project under project-number order when no milestones are declared, or standalone project), its generated `brief`, and its plan page, returning that exact gap before editing.",
    );
    expect(skill).toContain(
      '"it\'s a small fix, the Lead sent a scratch brief so I can start now."',
    );
    expect(skill).toContain(
      "Do not delete working product behavior or its existing behavior tests on the integration branch until the replacement carries a verified end-to-end journey proving parity on that branch, unless the owner explicitly retires that behavior with a cited owner decision.",
    );
  });

  test("S7: role-checker covers REVIEW.md/repo review skills, scoped open choices, map-batch admission without delivery acceptance, and commissioner-direct reporting", () => {
    // Arrange
    const skill = readRepoFile(targetFiles.roleChecker);
    const duty = readRepoFile(targetFiles.checkerReviewDuty);
    const withLead = readRepoFile(targetFiles.checkerReviewWithLead);

    // Act: inspect Checker skill and review references.

    // Assert
    expect(skill).toContain("(`role-lead` or `role-initiative-lead`)");
    expect(duty).toContain(
      "For code or diff targets, check the target repository for `REVIEW.md` and repo-local review skills (`.agents/skills/review-*` or `.claude/skills/review-*`)",
    );
    expect(duty).toContain("The commissioned procedure keeps check selection and the report");
    expect(duty).toContain("For an Initiative Lead map or milestone batch review");
    expect(duty).toContain(
      "active milestone map (`initiative.ts` once native milestones ship, or interim `milestones.ts`)",
    );
    expect(duty).toContain("never filtered through a Milestone Lead under review");
    expect(withLead).toContain(
      "every delivered change traces to a `core` deliverable ID in the current milestone (or the active project under project-number order when no milestones are declared) with no open owner choice governing those deliverables or the active scope",
    );
    expect(withLead).toContain("For full delivery review, MUST load `../../role-lead/references/accepting-work.md`");
    expect(withLead).toContain("without requiring five-condition delivery acceptance or a Verifier report");
    expect(withLead).toContain("Initiative Lead receipt recording updates milestone status bookkeeping");
  });

  test("S5 & S8: plan-implementation, design-specification, and design-review cut over to active milestone map inspection and single order rule", () => {
    // Arrange
    const plan = readRepoFile(targetFiles.planImplementation);
    const spec = readRepoFile(targetFiles.designSpecification);
    const designRev = readRepoFile(targetFiles.designReview);

    // Act: inspect planning, specification, and design-review skills.

    // Assert
    expect(plan).toContain("active milestone map — `initiative.ts` once native milestones ship, or interim `milestones.ts`");
    expect(plan).toContain("same-milestone cross-project dependencies are permitted");
    expect(plan).toContain(
      "never write an unmet dependency on a deliverable in a milestone that is neither this one nor one of its prerequisites",
    );
    expect(plan).toContain(
      "an unmet dependency names a deliverable in a milestone that is neither this one nor one of its prerequisites",
    );
    expect(plan).toContain(
      "Do not plan any step that deletes working product behavior or its existing behavior tests on the integration branch before the replacement carries a verified end-to-end journey proving parity on that branch",
    );
    expect(spec).toContain("target deliverable scope is held under the single order rule");
    expect(spec).toContain("project has only `later` deliverables and no `core` deliverable in any milestone");
    expect(designRev).toContain("inspect the active milestone map (`initiative.ts` once native milestones ship, or interim `milestones.ts`) and each deliverable's declared dependencies directly");
    expect(designRev).toContain("known interim Demistify CLI gap");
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

  test("DelegatedAgentCall and five-role management docs/READMEs/AGENTS agree on five roles and Initiative-Lead-only role: lead", () => {
    // Arrange
    const manage = readRepoFile(targetFiles.manageAgents);
    const startup = readRepoFile(targetFiles.recipientStartup);
    const readme = readRepoFile(targetFiles.v2Readme);
    const v2Agents = readRepoFile(targetFiles.v2Agents);
    const rootReadme = readRepoFile(targetFiles.rootReadme);
    const pluginsReadme = readRepoFile(targetFiles.pluginsReadme);
    const rootAgents = readRepoFile(targetFiles.rootAgents);

    // Act
    const liveLeadCall = DelegatedAgentCall.safeParse({
      role: "lead",
      files: ["docs/initiatives/messaging/milestones.ts"],
    });

    // Assert
    expect(liveLeadCall.success).toBe(true);
    expect(manage).toContain("`role-initiative-lead`");
    expect(manage).toContain("only the Initiative Lead issuing `role: lead`");
    expect(startup).toContain("Only the Initiative Lead may issue `role: lead`");
    expect(startup).toContain("`milestoneId`");
    expect(readme).toContain("Version **0.10.0**");
    expect(readme).toContain("Requires `sunstack-dev` 3.10.1 or later");
    expect(readme).toContain("role-initiative-lead");
    expect(v2Agents).toContain("Management has five role skills");
    expect(v2Agents).not.toContain("selected four-role schema/model changes");
    expect(rootReadme).toContain("Editable five-role design and management");
    expect(rootReadme).toContain("five role skills and agent management");
    expect(pluginsReadme).toContain("Editable v2 workflow at 0.10.0");
    expect(pluginsReadme).toContain("five role skills (Initiative Lead, Lead, Implementer, Operator and Checker)");
    expect(rootAgents).toContain("Editable five-role design and management workflow");
  });

  test("changed skills contain no rejected intermediary role names", () => {
    // Arrange
    const skillFiles = [
      targetFiles.designDocuments,
      targetFiles.roleInitiativeLead,
      targetFiles.roleLead,
      targetFiles.leadReviewRef,
      targetFiles.roleImplementer,
      targetFiles.roleChecker,
      targetFiles.checkerReviewDuty,
      targetFiles.checkerReviewWithLead,
      targetFiles.planImplementation,
      targetFiles.manageAgents,
      targetFiles.recipientStartup,
      targetFiles.designSpecification,
      targetFiles.designReview,
    ];

    // Act & Assert
    for (const relPath of skillFiles) {
      const content = readRepoFile(relPath);
      expect(content, relPath).not.toContain("Plan Keeper");
      expect(content, relPath).not.toContain("Chief of Staff");
    }
  });
});
