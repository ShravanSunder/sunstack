import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const v2Root = path.join(repoRoot, "plugins/sunstack-workflow-v2");

const walkFiles = (dir: string): string[] => {
  const entries = readdirSync(dir);
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walkFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
};

describe("sunstack-workflow-v2 0.20.0 cruft removal (structural)", () => {
  test("unused practices-manage-agents/schemas/ directory is removed and zero schema or Typed assignment references remain in v2", () => {
    expect(
      existsSync(path.join(v2Root, "skills/practices-manage-agents/schemas")),
    ).toBe(false);

    const v2Files = walkFiles(v2Root);
    for (const file of v2Files) {
      const content = readFileSync(file, "utf8");
      const rel = path.relative(repoRoot, file);
      expect(content, `${rel} references schemas/*.ts`).not.toMatch(/schemas\/[^\s`)]+\.ts/);
      expect(content, `${rel} contains ## Typed assignment`).not.toContain("## Typed assignment");
    }
  });

  test("all six role charters exist with matching YAML frontmatter name", () => {
    const roles = [
      "role-initiative-lead",
      "role-lead",
      "role-builder",
      "role-verifier",
      "role-reviewer",
      "role-operator",
    ];
    for (const role of roles) {
      const charterPath = path.join(v2Root, "skills", role, "SKILL.md");
      expect(existsSync(charterPath), charterPath).toBe(true);
      const content = readFileSync(charterPath, "utf8");
      const frontmatterBlock = content.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      const frontmatterName = frontmatterBlock.match(/^name:\s*(\S+)\s*$/m)?.[1];
      expect(frontmatterName, role).toBe(role);
    }
  });

  test("every skill folder matches its frontmatter name", () => {
    const skillsRoot = path.join(v2Root, "skills");
    for (const folder of readdirSync(skillsRoot)) {
      const content = readFileSync(path.join(skillsRoot, folder, "SKILL.md"), "utf8");
      expect(content.match(/^---\n[\s\S]*?^name:\s*(\S+)\s*$/m)?.[1], folder).toBe(folder);
    }
  });

  test("the Lead's relative load calls resolve", () => {
    const leadRoot = path.join(v2Root, "skills/role-lead");
    const targets = [...readFileSync(path.join(leadRoot, "SKILL.md"), "utf8").matchAll(/load `((?:\.\.\/|references\/)[^`\s]+\.md)`/g)].map((match) => match[1] ?? "");
    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) expect(existsSync(path.resolve(leadRoot, target)), target).toBe(true);
  });

  test("all five delegated role charters resolve recipient-startup.md to an existing file", () => {
    const delegatedRoles = [
      "role-lead",
      "role-builder",
      "role-verifier",
      "role-reviewer",
      "role-operator",
    ];
    for (const role of delegatedRoles) {
      const skillDir = path.join(v2Root, "skills", role);
      const content = readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
      const assignmentSection =
        content.split(/^## /m).find((section) => section.startsWith("Assignment\n")) ?? "";
      const activeLines = assignmentSection
        .split("\n")
        .filter((line) => !line.trimStart().startsWith(">"));
      const match = activeLines
        .join("\n")
        .match(
          /^[^"'“‘]*\bMUST\s+load\s+`(\.\.\/practices-manage-agents\/references\/recipient-startup\.md)`/m,
        );
      const target = match?.[1] ?? "";
      expect(target, `${role} recipient-startup.md load`).toBe(
        "../practices-manage-agents/references/recipient-startup.md",
      );
      const resolved = path.resolve(skillDir, target);
      expect(existsSync(resolved), resolved).toBe(true);
    }
  });

  test("README.md is slimmed to <= 20 lines and all six v2 manifests agree on version", () => {
    const readmeLines = readFileSync(path.join(v2Root, "README.md"), "utf8")
      .trimEnd()
      .split("\n");
    expect(readmeLines.length).toBeLessThanOrEqual(20);

    const pluginVersions = [
      "plugins/sunstack-workflow-v2/.claude-plugin/plugin.json",
      "plugins/sunstack-workflow-v2/.codex-plugin/plugin.json",
      "plugins/sunstack-workflow-v2/.cursor-plugin/plugin.json",
    ].map(
      (rel) =>
        (JSON.parse(readFileSync(path.join(repoRoot, rel), "utf8")) as { version: string })
          .version,
    );

    const claudeMarket = (
      JSON.parse(readFileSync(path.join(repoRoot, ".claude-plugin/marketplace.json"), "utf8")) as {
        plugins: Array<{ name: string; version?: string }>;
      }
    ).plugins.find((p) => p.name === "sunstack-workflow-v2")?.version;

    const cursorMarket = (
      JSON.parse(readFileSync(path.join(repoRoot, ".cursor-plugin/marketplace.json"), "utf8")) as {
        plugins: Array<{ name: string; version?: string }>;
      }
    ).plugins.find((p) => p.name === "sunstack-workflow-v2")?.version;

    const codexMarket = (
      JSON.parse(readFileSync(path.join(repoRoot, ".agents/plugins/marketplace.json"), "utf8")) as {
        plugins: Array<{ name: string; version?: string }>;
      }
    ).plugins.find((p) => p.name === "sunstack-workflow-v2")?.version;

    const allVersions = [...pluginVersions, claudeMarket, cursorMarket, codexMarket];
    expect(allVersions.every((v) => v && v === pluginVersions[0]), JSON.stringify(allVersions)).toBe(
      true,
    );
  });
});
