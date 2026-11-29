import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const extractDescription = (markdown: string): string => {
  const match = markdown.match(/^description:\s*(?:"([^"]+)"|'([^']+)'|([^\n]+))$/m);
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
};

describe("sunstack-workflow-v2 design, planning, role and management audit invariants", () => {
  test("D1, D2, D13: design and planning skills keep descriptions <= 200 chars, top-level ## 1. headings where unchunked, and one design-rules-run.md home", () => {
    const designSkills = [
      "plugins/sunstack-workflow-v2/skills/design-specification/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/design-program/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/design-verification/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/design-review/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/plan-implementation/SKILL.md",
    ];

    for (const rel of designSkills) {
      const text = readRepoFile(rel);
      const desc = extractDescription(text);
      expect(desc.length, `${rel} description length (${desc.length})`).toBeGreaterThan(20);
      expect(desc.length, `${rel} description length (${desc.length})`).toBeLessThanOrEqual(200);
      expect(text, rel).toContain("Base dependency: locate `sunstack-dev:presentation-html`");
    }

    const rulesRunPath = "plugins/sunstack-workflow-v2/skills/design-review/references/design-rules-run.md";
    expect(existsSync(path.join(repoRoot, rulesRunPath))).toBe(true);
    const rulesRun = readRepoFile(rulesRunPath);
    expect(rulesRun).toContain("design-documents.config.json");
    expect(rulesRun).toContain("Reviewers pass `<the project folder>`");
    expect(rulesRun).toContain("record placement");
    expect(rulesRun).toContain(
      "whenever the scan includes a Specification page and a registered Program Design page exists (across `design-program`, `design-verification`, post-Program `design-specification`, and `design-review` modes)",
    );
    expect(rulesRun).toContain("`design-review` step 8");

    const spec = readRepoFile("plugins/sunstack-workflow-v2/skills/design-specification/SKILL.md");
    const prog = readRepoFile("plugins/sunstack-workflow-v2/skills/design-program/SKILL.md");
    const verif = readRepoFile("plugins/sunstack-workflow-v2/skills/design-verification/SKILL.md");
    const rev = readRepoFile("plugins/sunstack-workflow-v2/skills/design-review/SKILL.md");

    // Top-level ## 1. headings avoid complete_caller_context chunk cuts
    expect(spec).not.toMatch(/^## Workflow$/m);
    expect(spec).toMatch(/^## 1\. /m);
    expect(prog).not.toMatch(/^## Workflow$/m);
    expect(prog).toMatch(/^## 1\. /m);
    // Needs-only hold reaches Requirements-only return procedure
    expect(spec).toContain("or step 1 holds the project needs-only");

    // All four design skills route design-rule execution to design-rules-run.md
    expect(spec).toContain("../design-review/references/design-rules-run.md");
    expect(prog).toContain("../design-review/references/design-rules-run.md");
    expect(verif).toContain("../design-review/references/design-rules-run.md");
    expect(rev).toContain("references/design-rules-run.md");

    // Required Views tables and load-bearing rows stay intact
    expect(spec).toContain("## Required Why/What Views");
    expect(spec).toContain("| capability map |");
    expect(spec).toContain("| journey map |");
    expect(spec).toContain("| context diagram |");
    expect(spec).toContain("| entity map |");
    expect(prog).toContain("## Required Views");
    expect(prog).toContain("| component tree |");
    expect(prog).toContain("| call graph/sequence |");
    expect(prog).toContain("| proof call graph |");
    expect(prog).toContain("| state machine/table |");
    expect(prog).toContain("| data/event flow |");
    expect(prog).toContain("| failure/recovery flow |");
    expect(prog).toContain("| trust-boundary view |");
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

  test("R1, R4, R5, R8: role charters and references preserve clean delegation, mode-specific completion, and zero stale v1/renamed pointers", () => {
    const leadSkill = readRepoFile("plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md");
    const leadWithImpl = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-implementer.md",
    );
    const leadWithOp = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-operator.md",
    );
    const implWithLead = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-implementer/references/working-with-lead.md",
    );
    const verifierSkill = readRepoFile("plugins/sunstack-workflow-v2/skills/role-verifier/SKILL.md");
    const verifierWithImpl = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-verifier/references/working-with-implementer.md",
    );
    const reviewerSkill = readRepoFile("plugins/sunstack-workflow-v2/skills/role-reviewer/SKILL.md");
    const reviewerCases = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-reviewer/references/review-cases.md",
    );
    const reviewerWithLead = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-reviewer/references/working-with-lead.md",
    );
    const manageAgents = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
    );
    const assignmentFields = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/assignment-fields.ts",
    );

    // No dead commented TS import in role-lead
    expect(leadSkill).not.toContain("// import type { LeadPacket }");
    // No unconditional accepting-work.md load in working-with-implementer.md; brief freshness and initiative-only alias preserved
    expect(leadWithImpl).not.toContain("MUST load `accepting-work.md`");
    expect(leadWithImpl).toContain("generated with `brief` at commission time");
    expect(leadWithImpl).toContain("in an initiative, name the deliverable's builder");
    // Stale names fixed across role docs and shared schema
    expect(implWithLead).not.toContain("implement-plan");
    expect(assignmentFields).not.toContain("implement-plan");
    expect(leadWithOp).not.toContain("Direction table");
    // Verifier mode-specific completion and pair collaboration load
    expect(verifierSkill).toContain("`delivery-observation`:");
    expect(verifierSkill).toContain("`feasibility-challenge`:");
    expect(verifierSkill).toContain("`verification-skill` or `verification-scripts`:");
    expect(verifierSkill).toContain("message your paired Implementer");
    expect(verifierWithImpl).toContain("For `delivery-observation`, observe nothing until a target is declared.");
    // Reviewer second-person voice, extracted calibration cases, and tighter target-move check
    expect(reviewerSkill).not.toContain("Keep the Reviewer outside the implementation loop.");
    expect(reviewerSkill).toContain("references/review-cases.md");
    expect(reviewerCases).toContain("## Code case");
    expect(reviewerCases).toContain("## Design or spec case");
    expect(reviewerCases).toContain("## Skill case");
    expect(reviewerWithLead).toContain("unchanged deciding inputs or dependencies");
    // Manage agents explicit delegation load + handback shortcut
    expect(manageAgents).toContain("MUST load `sunstack-dev:practices-delegation`");
    expect(manageAgents).toContain("IF assessing an existing handback");
  });
});
