import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const walkFiles = (dir: string): string[] => {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
};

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
    const offeredTests = readRepoFile(
      "plugins/sunstack-dev/skills/practices-testing/references/offered-tests.md",
    );

    // Act: inspect Verifier charter and reference wording.

    // Assert
    expect(skill).toContain("Base dependency: locate `sunstack-dev:presentation-html`");
    expect(skill).toContain("the owner's main conversation remains the Lead (`role-lead` or `role-initiative-lead`)");
    expect(skill).toContain("`role: verifier`");
    // The role composes the offered-test check; the practice's reference carries the test principle.
    expect(skill).toContain("load `sunstack-dev:practices-testing/references/offered-tests.md`");
    expect(offeredTests).toContain("MUST load `../../principle-write-tests-that-can-fail/SKILL.md`");
    expect(skill).toContain("`sunstack-dev:principle-prove-it-works`");
    expect(skill).toContain("`references/working-with-lead.md`");
    expect(skill).toContain("`references/working-with-implementer.md`");
    expect(skill).toContain("Building or updating the skill comes first");
    expect(skill).toContain(
      "no mutation or property strategy, product-suite write grant or general verification framework follows from this role",
    );
    expect(skill).toContain("cannot independently review verification apparatus it authored");
    expect(skill).toContain("verifier-contract.ts");
    expect(yaml).toContain("allow_implicit_invocation: true");
    const shortDesc = yaml.match(/short_description:\s*"([^"]+)"/)?.[1] ?? "";
    expect(shortDesc.length).toBeGreaterThanOrEqual(25);
    expect(shortDesc.length).toBeLessThanOrEqual(64);
    expect(withLead).toContain("implementer-verifier-pairing.md");
    expect(withImpl).toContain("implementer-verifier-pairing.md");
  });

  test("S3: role-reviewer preserves Base dependency, owner & review-lead commissioning, REVIEW.md discovery, and map-batch admission", () => {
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
    expect(skill).toContain(
      "The owner, the Lead, the Initiative Lead, or a review lead whose procedure prescribes stage reviewers commissions a Reviewer through `practices-manage-agents`.",
    );
    expect(skill).toContain("`authorHistory: \"none\"`");
    expect(skill).toContain("`references/working-with-lead.md`");
    expect(skill).toContain("`REVIEW.md` and repo-local review skills");
    expect(skill).toContain("`review-investigation`");
    expect(skill).toContain("reviewer-contract.ts");
    expect(yaml).toContain("allow_implicit_invocation: true");
    const shortDesc = yaml.match(/short_description:\s*"([^"]+)"/)?.[1] ?? "";
    expect(shortDesc.length).toBeGreaterThanOrEqual(25);
    expect(shortDesc.length).toBeLessThanOrEqual(64);
    expect(withLead).toContain(
      "Your commissioner is the owner, the 🦁 Lead, the 🦁 Initiative Lead, or a review lead that started you because its review procedure prescribes stage reviewers.",
    );
  });

  test("S4 & S5: active v2 sources contain zero retired checker references, role-operator recognizes both Lead skills, and base design-documents drops checker duty mapping", () => {
    // Arrange
    const operator = readRepoFile("plugins/sunstack-workflow-v2/skills/role-operator/SKILL.md");
    const designDocs = readRepoFile("plugins/sunstack-dev/shared-references/design-documents.md");
    const codexManifest = readRepoFile("plugins/sunstack-workflow-v2/.codex-plugin/plugin.json");
    const v2SkillFiles = walkFiles(path.join(repoRoot, "plugins/sunstack-workflow-v2/skills"));

    // Act & Assert: recursive scan of active v2 skills for retired checker tokens
    for (const fullPath of v2SkillFiles) {
      const rel = path.relative(repoRoot, fullPath);
      const content = readFileSync(fullPath, "utf8");
      expect(content, rel).not.toContain("role-checker");
      expect(content, rel).not.toContain("pairedChecker");
      expect(content, rel).not.toContain("implementer-checker-pairing");
      expect(content, rel).not.toContain("working-with-checker");
      expect(content, rel).not.toContain("checker-contract");
    }

    expect(operator).toContain(
      "in the owner's conversation you are still the Lead (`role-lead` or `role-initiative-lead`) for that conversation, so keep that Lead role's boundary and run an in-scope procedure yourself, or commission an Operator through `practices-manage-agents`.",
    );
    expect(designDocs).not.toContain("a checker records under");
    expect(codexManifest).toContain('"version": "0.18.0"');
    expect(codexManifest).toContain("Editable six-role design and management workflow");
    expect(codexManifest).toContain("Use role-verifier");
    expect(codexManifest).toContain("Use role-reviewer");
    expect(codexManifest).not.toContain("role-checker");
  });
});
