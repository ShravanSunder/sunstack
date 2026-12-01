import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = resolve(import.meta.dirname, "../../../..");

function readRepoFile(relativePath: string): string {
  return readFileSync(resolve(repoRoot, relativePath), "utf8");
}

describe("Phase 1 skill-owned moves from global prompt into sunstack-dev skills", () => {
  test("practices-research tool-routing owns DeepWiki read_wiki ban and host-named local OSS checkout check", () => {
    const toolRouting = readRepoFile(
      "plugins/sunstack-dev/skills/practices-research/references/tool-routing.md",
    );

    expect(toolRouting).toContain("read_wiki_structure");
    expect(toolRouting).toContain("read_wiki_contents");
    expect(toolRouting).toContain("local OSS checkout named in your host instructions");
    expect(toolRouting).not.toContain("Prefer a bounded research helper");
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

  test("practices-wrapup owns gh stack publication workflow and honors owner watch cadence overrides", () => {
    const publishPr = readRepoFile(
      "plugins/sunstack-dev/skills/practices-wrapup/references/publish-pr.md",
    );
    const watchGithub = readRepoFile(
      "plugins/sunstack-dev/skills/practices-wrapup/references/watch-github.md",
    );

    expect(publishPr).toContain("## 4. Stacked PRs (`gh stack`)");
    expect(publishPr).toContain("gh stack submit --auto");
    expect(publishPr).toContain("gh pr ready");
    expect(watchGithub).toContain("Honor any explicit host or owner cadence override");
    expect(watchGithub).toContain("--interval 600");
  });
});
