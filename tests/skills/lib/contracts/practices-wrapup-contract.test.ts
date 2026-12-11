import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { z } from "zod";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const skillDir = path.join(repoRoot, "plugins/sunstack-dev/skills/practices-wrapup");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("practices-wrapup contract", () => {
  test("every backticked relative load target resolves cleanly on disk inside sunstack-dev", () => {
    // Arrange
    const skillMd = readRepoFile("plugins/sunstack-dev/skills/practices-wrapup/SKILL.md");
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

  test("cuts over active routing and keeps sunstack-dev version synchronized across manifests", () => {
    // Arrange
    const agents = readRepoFile("AGENTS.md");
    const rootReadme = readRepoFile("README.md");
    const baseReadme = readRepoFile("plugins/sunstack-dev/README.md");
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
    expect(baseReadme).toContain("`sunstack-dev`");
    expect(baseReadme).toMatch(/## Install/);
    expect(baseReadme).not.toMatch(/`\d+\.\d+\.\d+`/);
    expect(baseReadme).not.toMatch(/\d+ skills/);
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

  test("publishes the same sunstack-workflow-v2 version in all six metadata records", () => {
    // Arrange
    const pluginName = "sunstack-workflow-v2";
    const manifestPaths = ["claude", "codex", "cursor"].map(
      (host) => `plugins/${pluginName}/.${host}-plugin/plugin.json`,
    );
    const marketplacePaths = [
      ".claude-plugin/marketplace.json",
      ".agents/plugins/marketplace.json",
      ".cursor-plugin/marketplace.json",
    ];
    const namedVersion = z.object({ name: z.string(), version: z.unknown().optional() });
    const marketplace = z.object({ plugins: z.array(namedVersion) });
    const nonemptyVersion = z.string().refine((version) => version.trim().length > 0);

    // Act
    const versions = [
      ...manifestPaths.map((file) => ({
        file,
        entries: [namedVersion.parse(JSON.parse(readRepoFile(file)))],
      })),
      ...marketplacePaths.map((file) => ({
        file,
        entries: marketplace.parse(JSON.parse(readRepoFile(file))).plugins,
      })),
    ].map(({ file, entries }) => ({
      file,
      versions: entries.filter(({ name }) => name === pluginName).map(({ version }) => version),
    }));

    // Assert
    const expectedVersion = nonemptyVersion.parse(versions[0]?.versions[0]);
    for (const { file, versions: listedVersions } of versions) {
      expect(listedVersions, file).toEqual([expectedVersion]);
    }
  });
});
