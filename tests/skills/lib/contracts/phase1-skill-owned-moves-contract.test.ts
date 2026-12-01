import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = resolve(import.meta.dirname, "../../../..");

function readRepoFile(relativePath: string): string {
  return readFileSync(resolve(repoRoot, relativePath), "utf8");
}

describe("Phase 1 skill-owned moves from global prompt into active skills", () => {
  test("practices-research tool-routing owns DeepWiki read_wiki ban, ~/code/opensource/ check, and helper preference", () => {
    const toolRouting = readRepoFile(
      "plugins/sunstack-dev/skills/practices-research/references/tool-routing.md",
    );

    expect(toolRouting).toContain("read_wiki_structure");
    expect(toolRouting).toContain("read_wiki_contents");
    expect(toolRouting).toContain("~/code/opensource/");
    expect(toolRouting).toContain("research helper");
  });

  test("domain-code-standards owns operating from the monorepo root without cd subfolder &&", () => {
    const codeStandards = readRepoFile(
      "plugins/sunstack-dev/skills/domain-code-standards/SKILL.md",
    );

    expect(codeStandards).toContain("Operate from the monorepo root directory");
    expect(codeStandards).toContain("uv run pytest subfolder");
    expect(codeStandards).toContain("pnpm run test packages/frontend");
    expect(codeStandards).toContain("never `cd subfolder && ...`");
  });

  test("role-lead owns all eight v2 phase return-token dispatch rows", () => {
    const roleLead = readRepoFile(
      "plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md",
    );

    const expectedTokens = [
      "`requirements-gap`",
      "`specification-gap`",
      "`program-design-gap`",
      "`verification-design-gap`",
      "`ready-for-planning`",
      "`plan-defect`",
      "`ready-for-implementation`",
      "`ready-for-review`",
    ] as const;

    expect(roleLead).toContain("### Phase return tokens");
    for (const token of expectedTokens) {
      expect(roleLead, token).toContain(token);
    }
    expect(roleLead).toContain("`sunstack-dev:discuss-pathfinding`");
  });
});
