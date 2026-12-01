import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const skillDir = path.join(repoRoot, "plugins/sunstack-dev/skills/practices-wrapup");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const skillFiles = [
  "plugins/sunstack-dev/skills/practices-wrapup/SKILL.md",
  "plugins/sunstack-dev/skills/practices-wrapup/references/publish-pr.md",
  "plugins/sunstack-dev/skills/practices-wrapup/references/watch-github.md",
  "plugins/sunstack-dev/skills/practices-wrapup/references/merge-and-verify.md",
] as const;

describe("practices-wrapup contract", () => {
  test("frontmatter description starts with Use when, fits K002 bound, and names Actions + review boundary", () => {
    // Arrange
    const skillMd = readRepoFile(skillFiles[0]);
    const match = skillMd.match(/^description:\s*"([^"]+)"/m);

    // Act & Assert
    expect(match).not.toBeNull();
    const description = match?.[1] ?? "";
    expect(description.startsWith("Use when ")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(225);
    expect(description).toContain("Actions run");
    expect(description).toContain("Not for independent diff review.");
  });

  test("stays workflow-independent (R9) with no v1/v2 or host model catalog dependencies", () => {
    // Arrange & Act
    const combined = skillFiles.map((file) => readRepoFile(file)).join("\n");

    // Assert
    expect(combined).not.toContain("sunstack-workflow-v1");
    expect(combined).not.toContain("sunstack-workflow-v2");
    expect(combined).not.toContain("implementation-pr-wrapup");
    expect(combined).not.toContain("OpenAI Luna");
    expect(combined).not.toContain("Gemini Hydrogen");
    expect(combined).not.toContain("exact-steps");
  });

  test("every backticked relative load target resolves cleanly on disk inside sunstack-dev", () => {
    // Arrange
    const skillMd = readRepoFile(skillFiles[0]);
    const loadMatches = [...skillMd.matchAll(/load\s+`([^`]+)`/g)]
      .map((m) => m[1])
      .filter((target): target is string => target !== undefined);

    // Act & Assert
    expect(loadMatches.length).toBeGreaterThanOrEqual(9);
    for (const target of loadMatches) {
      expect(target).not.toMatch(/^\.\.\/\.\.\//);
      expect(target).not.toMatch(/~|\$HOME|\/Users\//);
      const resolved = path.resolve(skillDir, target);
      expect(existsSync(resolved), `Missing load target: ${target}`).toBe(true);
    }
  });

  test("carries inline public-safe rule, universal outcome table, feedback source IDs, quiet-tick watch, and head-guarded merge", () => {
    // Arrange
    const skillMd = readRepoFile(skillFiles[0]);
    const watchMd = readRepoFile(skillFiles[2]);
    const mergeMd = readRepoFile(skillFiles[3]);

    // Act & Assert
    expect(skillMd).toContain("Public-safe writes and untrusted data");
    expect(skillMd).toContain("PullRequestReviewThread");
    expect(skillMd).toContain("resolveReviewThread");
    expect(skillMd).toContain("Pushed commits alone never close a thread");
    expect(skillMd).toContain("`published`");
    expect(skillMd).toContain("`status reported`");
    expect(skillMd).toContain("`feedback handled`");
    expect(skillMd).toContain("`watch complete`");
    expect(skillMd).toContain("`ready and unmerged`");
    expect(skillMd).toContain("`queued`");
    expect(skillMd).toContain("`merged`");
    expect(watchMd).toContain("--interval 300");
    expect(watchMd).toContain("zero model turns");
    expect(watchMd).toContain("Current agent");
    expect(watchMd).toContain("Sidekick");
    expect(watchMd).toContain("Native Subagent");
    expect(mergeMd).toContain("enqueuePullRequest");
    expect(mergeMd).toContain("expectedHeadOid");
  });

  test("cuts over active routing and keeps sunstack-dev version and skill count synchronized across manifests and inventories", () => {
    // Arrange
    const agents = readRepoFile("AGENTS.md");
    const rootReadme = readRepoFile("README.md");
    const baseReadme = readRepoFile("plugins/sunstack-dev/README.md");
    const pluginsReadme = readRepoFile("plugins/README.md");
    const skillSystem = readRepoFile("docs/architecture/skill-system.md");
    const actualSkillCount = readdirSync(path.join(repoRoot, "plugins/sunstack-dev/skills"), {
      withFileTypes: true,
    }).filter((entry) => entry.isDirectory()).length;

    const claudePlugin = JSON.parse(
      readRepoFile("plugins/sunstack-dev/.claude-plugin/plugin.json"),
    ) as { version: string };
    const codexPlugin = JSON.parse(
      readRepoFile("plugins/sunstack-dev/.codex-plugin/plugin.json"),
    ) as { version: string };
    const cursorPlugin = JSON.parse(
      readRepoFile("plugins/sunstack-dev/.cursor-plugin/plugin.json"),
    ) as { version: string };
    const claudeMarket = JSON.parse(readRepoFile(".claude-plugin/marketplace.json")) as {
      plugins: Array<{ name: string; version: string }>;
    };
    const codexMarket = JSON.parse(readRepoFile(".agents/plugins/marketplace.json")) as {
      plugins: Array<{ name: string; version: string }>;
    };
    const cursorMarket = JSON.parse(readRepoFile(".cursor-plugin/marketplace.json")) as {
      plugins: Array<{ name: string; version: string }>;
    };
    const expectedVersion = claudePlugin.version;

    // Act & Assert
    expect(agents).toContain("sunstack-dev:practices-wrapup");
    expect(agents).not.toContain("sunstack-workflow-v1:implementation-pr-wrapup");
    expect(rootReadme).toContain(`${actualSkillCount} maintained engineering practices`);
    expect(rootReadme).toContain("practices-wrapup");
    expect(baseReadme).toContain(
      `\`sunstack-dev\` ${expectedVersion} contains ${actualSkillCount} maintained engineering skills`,
    );
    expect(baseReadme).toContain("skills/practices-wrapup/SKILL.md");
    expect(pluginsReadme).toContain(
      `The maintained engineering base at ${expectedVersion}: ${actualSkillCount} skills`,
    );
    expect(skillSystem).toContain(`maintained \`sunstack-dev\` base (${actualSkillCount} skills)`);

    expect(codexPlugin.version).toBe(expectedVersion);
    expect(cursorPlugin.version).toBe(expectedVersion);
    expect(claudeMarket.plugins.find((p) => p.name === "sunstack-dev")?.version).toBe(
      expectedVersion,
    );
    expect(codexMarket.plugins.find((p) => p.name === "sunstack-dev")?.version).toBe(
      expectedVersion,
    );
    expect(cursorMarket.plugins.find((p) => p.name === "sunstack-dev")?.version).toBe(
      expectedVersion,
    );
  });
});
