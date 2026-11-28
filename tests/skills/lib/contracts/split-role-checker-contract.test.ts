import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("split role-checker into role-verifier and role-reviewer (S1-S5)", () => {
  test("S1 & S4: role-checker and checker-contract are removed and replaced by standalone Verifier and Reviewer files", () => {
    // Arrange
    const removedPaths = [
      "plugins/sunstack-workflow-v2/skills/role-checker/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/role-contracts/checker-contract.ts",
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/implementer-checker-pairing.md",
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-checker-verification.md",
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-checker-review.md",
      "plugins/sunstack-workflow-v2/skills/role-implementer/references/working-with-checker-verification.md",
    ];
    const createdPaths = [
      "plugins/sunstack-workflow-v2/skills/role-verifier/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/role-verifier/agents/openai.yaml",
      "plugins/sunstack-workflow-v2/skills/role-verifier/references/working-with-lead.md",
      "plugins/sunstack-workflow-v2/skills/role-verifier/references/working-with-implementer.md",
      "plugins/sunstack-workflow-v2/skills/role-reviewer/SKILL.md",
      "plugins/sunstack-workflow-v2/skills/role-reviewer/agents/openai.yaml",
      "plugins/sunstack-workflow-v2/skills/role-reviewer/references/working-with-lead.md",
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/role-contracts/verifier-contract.ts",
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/role-contracts/reviewer-contract.ts",
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/implementer-verifier-pairing.md",
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-verifier.md",
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-reviewer.md",
      "plugins/sunstack-workflow-v2/skills/role-implementer/references/working-with-verifier.md",
    ];

    // Act & Assert
    for (const rel of removedPaths) {
      expect(existsSync(path.join(repoRoot, rel)), rel).toBe(false);
    }
    for (const rel of createdPaths) {
      expect(existsSync(path.join(repoRoot, rel)), rel).toBe(true);
    }
  });

  test("S2: role-verifier preserves Base dependency, verification invariants, rewritten reference loads, and self-authored apparatus boundary", () => {
    // Arrange
    const skill = readRepoFile("plugins/sunstack-workflow-v2/skills/role-verifier/SKILL.md");
    const yaml = readRepoFile("plugins/sunstack-workflow-v2/skills/role-verifier/agents/openai.yaml");
    const withLead = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-verifier/references/working-with-lead.md",
    );
    const withImpl = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-verifier/references/working-with-implementer.md",
    );

    // Act: inspect Verifier charter and reference wording.

    // Assert
    expect(skill).toContain("Base dependency: locate `sunstack-dev:presentation-html`");
    expect(skill).toContain("`role: verifier`");
    expect(skill).toContain("`sunstack-dev:principle-write-tests-that-can-fail`");
    expect(skill).toContain("`sunstack-dev:principle-prove-it-works`");
    expect(skill).toContain("`references/working-with-lead.md`");
    expect(skill).toContain("`references/working-with-implementer.md`");
    expect(skill).toContain("Building or updating the skill comes first");
    expect(skill).toContain("cannot independently review verification apparatus it authored");
    expect(skill).toContain("verifier-contract.ts");
    expect(yaml).toContain("allow_implicit_invocation: true");
    expect(withLead).toContain("implementer-verifier-pairing.md");
    expect(withImpl).toContain("implementer-verifier-pairing.md");
  });

  test("S3: role-reviewer preserves Base dependency, review-lead stage-reviewer commissioning, REVIEW.md discovery, and map-batch admission", () => {
    // Arrange
    const skill = readRepoFile("plugins/sunstack-workflow-v2/skills/role-reviewer/SKILL.md");
    const yaml = readRepoFile("plugins/sunstack-workflow-v2/skills/role-reviewer/agents/openai.yaml");
    const withLead = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-reviewer/references/working-with-lead.md",
    );

    // Act: inspect Reviewer charter and reference wording.

    // Assert
    expect(skill).toContain("Base dependency: locate `sunstack-dev:presentation-html`");
    expect(skill).toContain("`role: reviewer`");
    expect(skill).toContain("a review lead whose procedure prescribes stage reviewers");
    expect(skill).toContain("`authorHistory: \"none\"`");
    expect(skill).toContain("`references/working-with-lead.md`");
    expect(skill).toContain("`REVIEW.md` and repo-local review skills");
    expect(skill).toContain("`review-investigation`");
    expect(skill).toContain("reviewer-contract.ts");
    expect(yaml).toContain("allow_implicit_invocation: true");
    expect(withLead).toContain(
      "Your commissioner is the 🦁 Lead, the 🦁 Initiative Lead, or a review lead that started you because its review procedure prescribes stage reviewers.",
    );
  });

  test("S4 & S5: role-operator recognizes both Lead skills without duplicating Initiative Lead rules, and base design-documents drops checker duty mapping", () => {
    // Arrange
    const operator = readRepoFile("plugins/sunstack-workflow-v2/skills/role-operator/SKILL.md");
    const designDocs = readRepoFile("plugins/sunstack-dev/shared-references/design-documents.md");
    const codexManifest = readRepoFile("plugins/sunstack-workflow-v2/.codex-plugin/plugin.json");

    // Act: inspect updated callers and manifest.

    // Assert
    expect(operator).toContain(
      "in the owner's conversation you are still the Lead (`role-lead` or `role-initiative-lead`) for that conversation, so keep that Lead role's boundary and run an in-scope procedure yourself, or commission an Operator through `practices-manage-agents`.",
    );
    expect(designDocs).not.toContain("a checker records under");
    expect(codexManifest).toContain('"version": "0.11.0"');
    expect(codexManifest).toContain("Editable six-role design and management workflow");
    expect(codexManifest).toContain("Use role-verifier");
    expect(codexManifest).toContain("Use role-reviewer");
    expect(codexManifest).not.toContain("role-checker");
  });
});
