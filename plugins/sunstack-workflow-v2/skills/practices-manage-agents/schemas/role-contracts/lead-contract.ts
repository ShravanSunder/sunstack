// The Lead's own entry, continuation, or Milestone Lead commission packet. Read with ../assignment-fields.ts; no other role contract is needed.
import * as z from "zod@4.6.5";
import {
  JobBase,
  RequiredReads,
  RequiredText,
  roleCharterDescription,
  roleRequiredReadsDescription,
} from "../assignment-fields.ts";

const LeadSharedFields = {
  role: z.literal("lead").describe("The Lead: governing initiative map, design, plan or acceptance"),
  ownerIntent: RequiredText.describe(
    "The owner's intent in their words, for the Lead's entry, continuation or milestone commission",
  ),
  governingContext: RequiredText.describe("The current governing initiative, design, plan and decisions"),
};

const InitiativeLeadPacket = JobBase.extend({
  ...LeadSharedFields,
  leadScope: z
    .literal("initiative")
    .describe("Multi-project Initiative Lead owning the milestone map, seams, deconfliction and receipts"),
  executionForm: z
    .literal("main")
    .describe("An Initiative Lead always runs in the owner's main conversation"),
  requiredReads: RequiredReads.extend({
    charter: z.literal("role-initiative-lead").describe(roleCharterDescription),
  }).describe(roleRequiredReadsDescription),
}).describe("Initiative Lead entry or continuation; always owner main conversation");

const ProjectLeadPacket = JobBase.extend({
  ...LeadSharedFields,
  leadScope: z
    .literal("project")
    .optional()
    .describe(
      "Project Lead for a standalone project or a project in an initiative with no declared milestones (default when leadScope is omitted)",
    ),
  executionForm: z
    .literal("main")
    .describe("A Project Lead runs in the owner's main conversation"),
  requiredReads: RequiredReads.extend({
    charter: z.literal("role-lead").describe(roleCharterDescription),
  }).describe(roleRequiredReadsDescription),
}).describe("Project Lead entry or continuation; a helper never appoints a Lead");

const MilestoneLeadPacket = JobBase.extend({
  ...LeadSharedFields,
  leadScope: z
    .literal("milestone")
    .describe("Short-lived Milestone Lead owning one open milestone inside an initiative"),
  milestoneId: RequiredText.describe(
    "The active milestone id assigned to this Milestone Lead from the active milestone map",
  ),
  executionForm: z
    .enum(["main", "sidekick"])
    .describe(
      "Owner-opened main conversation, or Sidekick when commissioned by the Initiative Lead on the owner-chosen Lead model",
    ),
  requiredReads: RequiredReads.extend({
    charter: z.literal("role-lead").describe(roleCharterDescription),
  }).describe(roleRequiredReadsDescription),
}).describe(
  "Milestone Lead entry, continuation or Initiative-Lead commission; helpers never appoint a Lead",
);

export const LeadPacket = z
  .discriminatedUnion("leadScope", [InitiativeLeadPacket, ProjectLeadPacket, MilestoneLeadPacket])
  .describe(
    "The Lead's resolved assignment tying leadScope, executionForm and charter; helpers never appoint a Lead",
  );

export type LeadPacket = z.infer<typeof LeadPacket>;
