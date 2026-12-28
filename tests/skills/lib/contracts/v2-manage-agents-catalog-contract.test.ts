import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

function sectionBetween(content: string, startHeading: string, endHeading: string): string {
  const start = content.indexOf(startHeading);
  if (start === -1) {
    throw new Error(`Missing heading: ${startHeading}`);
  }
  const end = content.indexOf(endHeading, start + startHeading.length);
  if (end === -1) {
    throw new Error(`Missing end heading: ${endHeading}`);
  }
  return content.slice(start, end);
}

/** The cells of a section's first table row below its header and divider. */
function firstDataRow(section: string): readonly string[] {
  const row = section.split("\n").filter((line) => line.startsWith("|"))[2] ?? "";
  return row.split("|").slice(1, -1).map((cell) => cell.trim());
}

describe("practices-manage-agents model catalog invariants", () => {
  const manageAgents = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
  );
  const delegationExamples = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
  );
  const workflowV2Agents = readRepoFile("plugins/sunstack-workflow-v2/AGENTS.md");

  test("SKILL.md enforces Astra 6.3+ floor, removes Sol, keeps Terra browser-only, and prevents native-child downgrade", () => {
    const implSection = sectionBetween(manageAgents, "### ⚒️ Implementation", "### 🔬 Verification");
    const verifySection = sectionBetween(
      manageAgents,
      "### 🔬 Verification",
      "### 🔎 Independent review",
    );
    const reviewSection = sectionBetween(
      manageAgents,
      "### 🔎 Independent review",
      "### Ask-first models (owner must name)",
    );
    const askFirstSection = sectionBetween(
      manageAgents,
      "### Ask-first models (owner must name)",
      "## Launch and hand off",
    );
    const nativeSection = sectionBetween(
      manageAgents,
      "### Parent-owned native tasks",
      "## Check the result",
    );

    expect(manageAgents).not.toMatch(/\bSol\b/);
    expect(manageAgents).toMatch(/never use Astra `<6\.3`/);

    expect(implSection).not.toMatch(/\bTerra\b/);
    expect(firstDataRow(implSection).slice(0, 2)).toEqual(["OpenAI Astra", "medium"]);
    expect(implSection).toMatch(/\|\s*Claude Opus\s*\|\s*high\s*\|/);
    expect(implSection).toMatch(/\|\s*Gemini Neon\s*\|\s*high\s*\|/);

    expect(firstDataRow(verifySection).slice(0, 2)).toEqual(["Gemini Neon", "high"]);
    expect(verifySection).toMatch(/\|\s*OpenAI Astra\s*\|\s*medium\s*\|\s*Browser \/ UI verification\s*\|/);
    expect(verifySection).toMatch(/\|\s*OpenAI Terra\s*\|\s*high\s*\|\s*Browser \/ UI verification\s*\|/);

    expect(firstDataRow(reviewSection).slice(0, 2)).toEqual(["Claude Opus", "high"]);
    expect(reviewSection).not.toMatch(/\bTerra\b/);
    expect(reviewSection).toMatch(/\|\s*OpenAI Astra\s*\|\s*high\s*\|/);

    expect(askFirstSection).not.toMatch(/\|\s*OpenAI Astra\s*\|/);

    expect(nativeSection).toMatch(/never downgrade a native child/i);
  });

  test("delegation-examples.md and workflow-v2 AGENTS.md do not duplicate hardcoded model names", () => {
    const catalogModelNames = /\b(?:Astra|Terra|Sol|Opus|Neon|Luna|Hydrogen|Fable|Carbon)\b/;
    expect(delegationExamples).not.toMatch(catalogModelNames);
    expect(workflowV2Agents).not.toMatch(catalogModelNames);
  });
});
