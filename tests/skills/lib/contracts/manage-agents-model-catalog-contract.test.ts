import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const sliceSection = (markdown: string, heading: string): string => {
  const start = markdown.indexOf(heading);
  expect(start, `Missing section heading: ${heading}`).toBeGreaterThanOrEqual(0);
  const rest = markdown.slice(start + heading.length);
  const nextHeading = rest.search(/\n##+ /);
  return nextHeading === -1 ? rest : rest.slice(0, nextHeading);
};

const parseTableRows = (sectionText: string): string[][] => {
  const lines = sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && line.endsWith("|"));
  // Drop header row and separator row
  return lines.slice(2).map((line) =>
    line
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim()),
  );
};

describe("practices-manage-agents Neon and Hydrogen model catalog contract", () => {
  test("Model catalog sections match exact approved rows per role, preserve lineage rules, and keep versioned ids out of public skills", () => {
    const manage = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
    );
    const examples = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
    );
    const operatorSkill = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-operator/SKILL.md",
    );
    const leadReviewerRef = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-reviewer.md",
    );

    // Lead defaults
    const leadSection = sliceSection(manage, "### 🦁 Lead");
    expect(parseTableRows(leadSection)).toEqual([
      ["Claude Opus", "high"],
      ["Gemini Neon", "high"],
    ]);
    expect(leadSection).toContain("The owner may also pick OpenAI Sol.");

    // Operator: Luna high and Hydrogen high only
    const operatorSection = sliceSection(manage, "### 🔧 Operator");
    expect(parseTableRows(operatorSection)).toEqual([
      ["OpenAI Luna", "high"],
      ["Gemini Hydrogen", "high"],
    ]);
    expect(manage).toContain("Luna and Hydrogen remain Operator-only.");
    expect(manage).not.toContain("Luna remains Operator-only.");
    // Operator charter owns exact-steps behavior, not model selection
    expect(operatorSkill).toContain("Run `exact-steps`:");
    expect(operatorSkill).not.toMatch(/\b(?:Luna|Hydrogen|Terra|Sol|Opus|Neon)\b/);

    // Implementation: exact section-scoped rows (Terra Local, Sol high Cross-domain, Opus and Neon medium/high with matching spans)
    const implSection = sliceSection(manage, "### 🐒 Implementation");
    expect(parseTableRows(implSection)).toEqual([
      ["OpenAI Terra", "high", "Local"],
      ["OpenAI Sol", "high", "Cross-domain"],
      ["Claude Opus", "medium", "Cross-domain"],
      ["Claude Opus", "high", "Cross-domain, Cross-system"],
      ["Gemini Neon", "medium", "Cross-domain"],
      ["Gemini Neon", "high", "Cross-domain, Cross-system"],
    ]);

    // Verification: exact section-scoped rows (Terra high UI/browser, Sol high, Neon medium/high; no Opus)
    const verifySection = sliceSection(manage, "### 🔬 Verification");
    expect(parseTableRows(verifySection)).toEqual([
      ["OpenAI Terra", "high", "Local, Cross-domain"],
      ["OpenAI Sol", "high", "Cross-domain, Cross-system"],
      ["Gemini Neon", "medium", "Local, Cross-domain"],
      ["Gemini Neon", "high", "Cross-system"],
    ]);
    expect(verifySection).toContain("no Opus verification row");
    expect(verifySection).toContain("Terra high is particularly useful for UI/browser verification.");

    // Independent review: exact rows + both lineage rules (delivery non-Implementer + all reviews different from Lead/author)
    const reviewSection = sliceSection(manage, "### 🔎 Independent review");
    expect(parseTableRows(reviewSection)).toEqual([
      ["OpenAI Sol", "high"],
      ["Claude Opus", "high"],
      ["Gemini Neon", "high"],
    ]);
    expect(reviewSection).toContain(
      "Every delivery review needs a reviewer from a family other than the Implementer's lineage (`Reviewer lineage != Implementer lineage`)",
    );
    expect(reviewSection).toContain(
      "and every design, proposal, or map-batch review needs at least one different-lineage reviewer from Lead/author",
    );

    // Role-lead reviewer reference points to the canonical catalog rule without stale partial paraphrase
    expect(leadReviewerRef).toContain(
      "Follow the lineage rules in `practices-manage-agents` Independent review.",
    );
    expect(leadReviewerRef).not.toContain(
      "at least one reviewer per review comes from a different lineage than the author or you",
    );

    // Examples stay in sync with catalog (no stale Sol medium, full lineage rule referenced)
    expect(examples).not.toContain("Sol medium");
    expect(examples).toContain("Hydrogen high");
    expect(examples).toContain("Neon medium");
    expect(examples).toContain(
      "from a different lineage than Implementer under the catalog's Independent review rules",
    );

    // Public skills keep unversioned family names only — never versioned provider model IDs
    const versionedModelIdPattern = /\b(?:gpt|gemini)-\d|\bclaude-(?:[a-z]+-)?\d/i;
    expect("claude-example-9-9").toMatch(versionedModelIdPattern);
    expect("gpt-9-example").toMatch(versionedModelIdPattern);
    expect("gemini-9-example").toMatch(versionedModelIdPattern);
    for (const [label, text] of [
      ["practices-manage-agents/SKILL.md", manage],
      ["delegation-examples.md", examples],
      ["role-operator/SKILL.md", operatorSkill],
      ["working-with-reviewer.md", leadReviewerRef],
    ] as const) {
      expect(text, label).not.toMatch(versionedModelIdPattern);
    }
  });
});
