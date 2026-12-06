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
    expect(manageAgents).toContain(
      "Implementer, Verifier, Reviewer, and commissioned Milestone Leads run as Sidekicks only.",
    );
    expect(manageAgents).toContain("or a fork of the author's conversation");
    expect(manageAgents).toContain(
      '"the Router just restarted / was down so I\'ll stay on native subagents"',
    );
    expect(manageAgents).toContain(
      "**Lineage** means provider family (`OpenAI`, `Claude`, or `Gemini`)",
    );
    expect(manageAgents).toContain(
      "An explicit `owner waiver` relaxes only the lineage check (never the Sidekick rule) or authorizes an ask-first or unlisted model by name for that task.",
    );
    expect(manageAgents).toContain(
      "Require a different lineage from Implementer (`Verifier lineage != Implementer lineage`).",
    );
    expect(manageAgents).toContain(
      "Every delivery review needs a reviewer from a family other than the Implementer's lineage (`Reviewer lineage != Implementer lineage`)",
    );
    expect(manageAgents).not.toContain("name its absence without dropping verification");
    expect(manageAgents).not.toContain("report unavailable coverage instead of claiming it");
    expect(delegationExamples).not.toContain(
      "name that coverage limit rather than omitting verification",
    );
    expect(delegationExamples).toContain(
      "when no eligible different-lineage Verifier Sidekick is available, stop dependent work and return the exact capability gap unless the owner cites an explicit `owner waiver`",
    );
    expect(manageAgents).toContain("### Sidekick provenance");
    expect(manageAgents).toContain("`endpointId`");
    expect(manageAgents).toContain("`sessionId`");
    expect(manageAgents).toContain("`model` and `lineage`");
    expect(manageAgents).toContain("`owner waiver`");
    expect(manageAgents).toContain("Verify Sidekick seats through `agent-collaboration` session inspection");
    expect(manageAgents).toContain(
      "causes delivery review admission to return `review-not-started`",
    );
    expect(manageAgents).toContain(
      "`Operator` keeps its route and handback checks without a provenance seat",
    );
  });

  test("R4: role-lead records and checks Sidekick provenance via explicit MUST load, carries it into review inputs and Milestone Lead receipts, and tightens post-compaction Methods", () => {
    expect(acceptingWork).toContain(
      "MUST load `../../practices-manage-agents/SKILL.md` (`### Sidekick provenance`)",
    );
    expect(acceptingWork).toContain("`Verifier lineage != Implementer lineage`");
    expect(leadWorkingWithReviewer).toContain("verified `Sidekick provenance` block");
    expect(leadWorkingWithReviewer).toContain(
      "Before treating a review as clean, inspect the Reviewer's provenance under `practices-manage-agents`",
    );
    expect(roleLead).toContain(
      "plus verified `Sidekick provenance` per `../practices-manage-agents/SKILL.md`",
    );
    expect(roleLead).toContain(
      "a practice or reference loaded in full since the last context compaction counts",
    );
    expect(roleLead).toContain(
      "IF you are commissioning a helper (or your context was compacted since your last full read), MUST load `../practices-manage-agents/SKILL.md`",
    );
    expect(roleLead).toContain("inspected evidence and verified `Sidekick provenance`");
    expect(roleLead).toContain(
      "an acceptance artifact or milestone receipt omitted verified `Sidekick provenance`",
    );
  });

  test("R5: role-reviewer checks own Sidekick lineage on every commission, enforces delivery provenance admission in working-with-lead.md, uses portable paths, and includes own provenance in reports", () => {
    expect(roleReviewer).toContain(
      "MUST load `../practices-manage-agents/SKILL.md` (`Independent review`, `Ask-first models`, and `### Sidekick provenance`",
    );
    expect(roleReviewer).toContain(
      "different from Implementer on delivery reviews, or different from Lead/author on design, proposal, or map-batch reviews",
    );
    expect(roleReviewer).toContain(
      "a practice loaded in full since the last context compaction counts",
    );
    expect(roleReviewer).not.toMatch(/load `practices-manage-agents`/);
    expect(roleReviewer).toContain(
      "a full delivery review admitted missing or invalid `Sidekick provenance`",
    );
    expect(reviewerWorkingWithLead).toContain(
      "MUST load `../../practices-manage-agents/SKILL.md` (`### Sidekick provenance`)",
    );
    expect(reviewerWorkingWithLead).toContain("missing or invalid `Sidekick provenance`");
    expect(reviewerWorkingWithLead).toContain("Include your own `Sidekick provenance` entry");
  });

  test("R6-R7: role-initiative-lead forbids direct delivery-role spawning, preserves governance Operators/surveys, splits Deliverable vs Milestone provenance receipts, and tightens post-compaction Methods", () => {
    expect(roleInitiativeLead).toContain(
      "Never commission or spawn Implementer, Verifier, or delivery Reviewer directly (as Sidekicks or subagents), and never run a Milestone Lead as a subagent.",
    );
    expect(roleInitiativeLead).toContain("governance Operators (`exact-steps`)");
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
      "inspected `Sidekick provenance` for Milestone Lead, Implementer, and Verifier (`Verifier lineage != Implementer lineage`",
    );
    expect(roleInitiativeLead).toContain(
      "inspected Reviewer provenance (`Reviewer lineage != Implementer lineage`",
    );
    expect(roleInitiativeLead).toContain(
      "the Initiative Lead directly commissioned or spawned an Implementer, Verifier, delivery Reviewer, or subagent Milestone Lead",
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
