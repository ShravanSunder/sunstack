import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("v2 Sidekick provenance and Initiative Lead guardrails contract (R1-R7)", () => {
  const manageAgents = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
  );
  const delegationExamples = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
  );
  const roleLead = readRepoFile("plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md");
  const acceptingWork = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/accepting-work.md",
  );
  const leadWorkingWithReviewer = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-reviewer.md",
  );
  const roleReviewer = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-reviewer/SKILL.md",
  );
  const reviewerWorkingWithLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-reviewer/references/working-with-lead.md",
  );
  const roleInitiativeLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  );

  test("R1-R3: practices-manage-agents enforces Sidekick-only delivery roles, provider-family lineage stop, single-home Sidekick provenance schema, and preserves Operator/non-role surveys", () => {
    expect(manageAgents).toContain("**Formal delivery roles are strictly Sidekick-only.**");
    expect(manageAgents).toContain("while owner-opened Project/Milestone Leads remain `main`");
    expect(manageAgents).toContain("`Operator` (`exact-steps`) remains `Subagent; Sidekick when needed`");
    expect(manageAgents).toContain("or a forked copy of an author's or Implementer's conversation");
    expect(manageAgents).toContain(
      '"the Router just restarted / was down so I\'ll stay on native subagents"',
    );
    expect(manageAgents).toContain(
      "**Lineage** means provider model family (`OpenAI`, `Claude`, or `Gemini`)",
    );
    expect(manageAgents).toContain(
      "Require a different lineage from Implementer (`Verifier lineage != Implementer lineage`).",
    );
    expect(manageAgents).not.toContain("name its absence without dropping verification");
    expect(manageAgents).not.toContain("report unavailable coverage instead of claiming it");
    expect(delegationExamples).not.toContain("name that coverage limit rather than omitting verification");
    expect(delegationExamples).toContain(
      "when no eligible different-lineage Verifier Sidekick is available, stop dependent work and return the exact capability gap unless the owner cites an explicit `ownerWaiver`",
    );
    expect(manageAgents).toContain("### Sidekick provenance");
    expect(manageAgents).toContain("`executionForm`");
    expect(manageAgents).toContain("`endpointId`");
    expect(manageAgents).toContain("`sessionId`");
    expect(manageAgents).toContain("`model`");
    expect(manageAgents).toContain("`lineage`");
    expect(manageAgents).toContain("`ownerWaiver`");
    expect(manageAgents).toContain("**Verify provenance:** branch on `executionForm`:");
    expect(manageAgents).toContain("**Resolve own identity:**");
    expect(manageAgents).toContain(
      "record its session address and fresh-creation receipt pointer in the existing work record before the first role call and carry that pointer through continuations",
    );
    expect(manageAgents).toContain(
      "An explicit `ownerWaiver` may relax only the lineage comparison, never the Sidekick-only form rule.",
    );
    expect(manageAgents).toContain(
      "that the original handback or report under review was produced by that same session address for the declared target and revision (using the build where the procedure calls for one",
    );
    expect(manageAgents).toContain(
      "For `executionForm: main` (owner-opened Project or Milestone Lead): verify `endpointId`, `sessionId`, `model`, and `lineage` from host session metadata and confirm authorship of the acceptance artifact or milestone receipt (no commissioner creation record is required).",
    );
    expect(manageAgents).toContain(
      "while `Operator` (`exact-steps`) keeps its route and handback checks without a delivery provenance seat",
    );
    expect(manageAgents).toContain(
      "causes full delivery review admission to return `review-not-started` naming the missing access",
    );
  });

  test("R4: role-lead records and checks Sidekick provenance via explicit MUST load, carries it into review inputs and Milestone Lead handback receipts, and tightens post-compaction Methods", () => {
    expect(acceptingWork).toContain(
      "MUST load `../../practices-manage-agents/SKILL.md` (`### Sidekick provenance`)",
    );
    expect(acceptingWork).toContain("`Verifier lineage != Implementer lineage`");
    expect(acceptingWork).toContain("missing inspection access");
    expect(leadWorkingWithReviewer).toContain("verified `Sidekick provenance` block");
    expect(leadWorkingWithReviewer).toContain(
      "Before treating a review as clean, inspect the Reviewer's appended `Sidekick provenance`",
    );
    expect(roleLead).toContain(
      "plus verified `Sidekick provenance` for Milestone Lead, Implementer, Verifier, and Reviewer",
    );
    expect(roleLead).toContain(
      "a practice loaded in full since the last context compaction counts",
    );
    expect(roleLead).toContain(
      "IF you are commissioning a helper (or current context lacks a full read since the last context compaction), MUST load `../practices-manage-agents/SKILL.md`",
    );
    expect(roleLead).toContain("inspected evidence and verified `Sidekick provenance`");
    expect(roleLead).toContain(
      "an acceptance artifact or milestone handback receipt omitted verified `Sidekick provenance`",
    );
  });

  test("R5: role-reviewer checks own Sidekick lineage on every commission, enforces delivery provenance admission in working-with-lead.md, uses portable paths, and appends own provenance to reports", () => {
    expect(roleReviewer).toContain(
      "MUST load `../practices-manage-agents/SKILL.md` (`Independent review` and `### Sidekick provenance`",
    );
    expect(roleReviewer).toContain("your assigned seat's lineage comparison");
    expect(roleReviewer).toContain(
      "a practice loaded in full since the last context compaction counts",
    );
    expect(roleReviewer).not.toMatch(/load `practices-manage-agents`/);
    expect(roleReviewer).toContain(
      "a full delivery review admitted an acceptance artifact with missing, unresolvable, uninspectable, native-subagent, author-fork, or unwaived same-lineage `Sidekick provenance`",
    );
    expect(reviewerWorkingWithLead).toContain(
      "MUST load `../../practices-manage-agents/SKILL.md` (`### Sidekick provenance`)",
    );
    expect(reviewerWorkingWithLead).toContain(
      "missing, unresolvable, uninspectable (missing inspection access), native-subagent, author-fork, or unwaived same-lineage `Sidekick provenance`",
    );
    expect(reviewerWorkingWithLead).toContain("Append your own canonical `Sidekick provenance` entry");
  });

  test("R6-R7: role-initiative-lead forbids direct delivery-role spawning, preserves governance Operators/surveys, splits Deliverable vs Milestone provenance receipts, and tightens post-compaction Methods", () => {
    expect(roleInitiativeLead).toContain(
      "**Never** commission or spawn `Implementer`, `Verifier`, or delivery `Reviewer` directly (neither as Sidekicks nor as native subagents), and never run a Milestone Lead as a native subagent",
    );
    expect(roleInitiativeLead).toContain("prescribed `exact-steps` Operators (`role-operator`)");
    expect(roleInitiativeLead).toContain(
      '"I\'m not editing product code myself, I\'m just spawning a subagent for one quick milestone deliverable."',
    );
    expect(roleInitiativeLead).toContain(
      "MUST load `../practices-manage-agents/SKILL.md` (`### Sidekick provenance`",
    );
    expect(roleInitiativeLead).toContain(
      "one loaded in full since the last context compaction counts",
    );
    expect(roleInitiativeLead).not.toMatch(/load `practices-manage-agents`/);
    expect(roleInitiativeLead).toContain(
      "inspected `Sidekick provenance` for `Milestone Lead` (owner-opened `main` or commissioned `sidekick`), `Implementer Sidekick`, and `Verifier Sidekick`",
    );
    expect(roleInitiativeLead).toContain(
      "inspected `Reviewer Sidekick` provenance for every review seat confirming panel/seat coverage under `practices-manage-agents` Independent review against the Lead and each deliverable's Implementer",
    );
    expect(roleInitiativeLead).toContain(
      "for the required seats under its receipt check (including `Reviewer Sidekick` provenance at milestone completion or whenever per-deliverable review ran)",
    );
    expect(roleInitiativeLead).toContain(
      "the Initiative Lead directly commissioned or spawned an Implementer, Verifier, delivery Reviewer, or native-subagent Milestone Lead",
    );
  });

  test("no versioned provider model IDs or private machine paths appear in any touched v2 skill file", () => {
    const versionedModelIdPattern = /\b(?:gpt|gemini)-\d|\bclaude-(?:[a-z]+-)?\d/i;
    const privatePathPattern = /\/Users\/|op:\/\//;
    for (const [label, content] of [
      ["practices-manage-agents/SKILL.md", manageAgents],
      ["delegation-examples.md", delegationExamples],
      ["role-lead/SKILL.md", roleLead],
      ["accepting-work.md", acceptingWork],
      ["working-with-reviewer.md", leadWorkingWithReviewer],
      ["role-reviewer/SKILL.md", roleReviewer],
      ["working-with-lead.md", reviewerWorkingWithLead],
      ["role-initiative-lead/SKILL.md", roleInitiativeLead],
    ] as const) {
      expect(content, `${label} versioned model id`).not.toMatch(versionedModelIdPattern);
      expect(content, `${label} private path`).not.toMatch(privatePathPattern);
    }
  });
});
