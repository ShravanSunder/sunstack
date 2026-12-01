import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("sunstack-workflow-v2 Lead design ownership, ground-truth reads, and exact-steps / complete-design", () => {
  const manage = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
  );
  const examples = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
  );
  const roleLead = readRepoFile("plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md");
  const leadWithImpl = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-implementer.md",
  );
  const uiAcceptance = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/ui-acceptance.md",
  );
  const acceptingWork = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/accepting-work.md",
  );
  const leadWithOp = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-operator.md",
  );
  const roleImpl = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-implementer/SKILL.md",
  );
  const implWithLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-implementer/references/working-with-lead.md",
  );
  const roleOp = readRepoFile("plugins/sunstack-workflow-v2/skills/role-operator/SKILL.md");
  const v2Agents = readRepoFile("plugins/sunstack-workflow-v2/AGENTS.md");
  const v2Readme = readRepoFile("plugins/sunstack-workflow-v2/README.md");

  test("retires legacy Exact Steps / Designed Outcome labels across all sunstack-workflow-v2 docs", () => {
    for (const [label, text] of [
      ["practices-manage-agents/SKILL.md", manage],
      ["delegation-examples.md", examples],
      ["role-lead/SKILL.md", roleLead],
      ["working-with-implementer.md", leadWithImpl],
      ["working-with-operator.md", leadWithOp],
      ["role-implementer/SKILL.md", roleImpl],
      ["role-operator/SKILL.md", roleOp],
      ["sunstack-workflow-v2/AGENTS.md", v2Agents],
      ["sunstack-workflow-v2/README.md", v2Readme],
    ] as const) {
      expect(text, label).not.toContain("Designed Outcome");
      expect(text, label).not.toContain("Exact Steps");
    }
  });

  test("practices-manage-agents defines exact-steps / complete-design, non-role native subagents for Lead surveys, and forbids delegating design", () => {
    expect(manage).toContain("| `exact-steps`");
    expect(manage).toContain("| `complete-design`");
    expect(manage).toContain("Lead never delegates design");
    expect(manage).toContain("Formal roles are for separate sessions");
    expect(manage).toContain("bounded read-only native subagents for codebase, spec, or PR/branch surveys");
    expect(manage).toContain("sunstack-dev:practices-research");
    expect(manage).toContain("Implementer-issued native tasks inherit");
    expect(manage).toContain("verification apparatus/harness design (distinct from Implementer-owned product tests)");
    expect(manage).not.toContain("chooses implementation steps");
    expect(examples).toContain("Rejected vague brief versus `complete-design`");
  });

  test("role-lead loads principle-read-ground-truth-first, scopes PR/branch checks, forbids delegating design, and keeps greenfield & acceptance gates", () => {
    expect(roleLead).toContain("MUST load `sunstack-dev:principle-read-ground-truth-first`");
    expect(roleLead).toContain("make a repository-state claim, answer a repository-state question");
    expect(roleLead).toContain("whenever claiming something exists or is absent or introducing a new surface");
    expect(roleLead).toContain("You never delegate design decisions");
    expect(roleLead).not.toContain("chooses the detailed changes");

    expect(leadWithImpl).toContain("verified existing owners (`file:line`)");
    expect(leadWithImpl).toContain("greenfield");
    expect(leadWithImpl).toContain('"match styling"');
    expect(leadWithImpl).not.toContain("Leave the detailed changes");

    expect(uiAcceptance).toContain("governing spec or project-required pre-code visual/render-gate requirements");
    expect(uiAcceptance).toContain("open Reviewer UI findings when re-accepting after review");
    expect(uiAcceptance).toContain("Hard-reject UI acceptance");
    expect(uiAcceptance).toContain("during post-review re-acceptance");
    expect(uiAcceptance).toContain('"working checks pass and the visual defect is minor, so I\'ll call it ready"');

    expect(acceptingWork).toContain("zero unapproved parallel views or components");
    expect(acceptingWork).toContain("confirming closure of every reported defect");
  });

  test("role-implementer enforces all-task design-gap refusal with greenfield clause alongside unchanged typed-initiative gate", () => {
    expect(roleImpl).toContain("On every product-changing commission (standalone task or typed initiative)");
    expect(roleImpl).toContain("explicitly states that none exists (`greenfield`)");
    expect(roleImpl).toContain("`complete-design` by default, or `exact-steps` for surgical prescribed edits");
    expect(roleImpl).toContain('"the brief is slightly vague, I\'ll design the missing piece to keep moving"');
    expect(implWithLead).toContain("omits verified existing owners (`file:line`) without stating greenfield (`none exists`)");
  });

  test("all six sunstack-workflow-v2 manifests and READMEs stay synced at 0.16.1", () => {
    const manifestFiles = [
      "plugins/sunstack-workflow-v2/.claude-plugin/plugin.json",
      "plugins/sunstack-workflow-v2/.codex-plugin/plugin.json",
      "plugins/sunstack-workflow-v2/.cursor-plugin/plugin.json",
    ] as const;
    for (const file of manifestFiles) {
      const parsed = JSON.parse(readRepoFile(file)) as { version: string };
      expect(parsed.version, file).toBe("0.16.1");
    }

    for (const file of [
      ".claude-plugin/marketplace.json",
      ".cursor-plugin/marketplace.json",
      ".agents/plugins/marketplace.json",
    ] as const) {
      const parsed = JSON.parse(readRepoFile(file)) as {
        plugins: Array<{ name: string; version?: string }>;
      };
      const entry = parsed.plugins.find((plugin) => plugin.name === "sunstack-workflow-v2");
      expect(entry?.version, file).toBe("0.16.1");
    }

    expect(v2Readme).toContain("Version **0.16.1**");
    expect(readRepoFile("plugins/README.md")).toContain("Editable v2 workflow at 0.16.1:");
  });
});
