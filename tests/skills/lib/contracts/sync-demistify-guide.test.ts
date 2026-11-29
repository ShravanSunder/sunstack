import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const scriptPath = path.join(
  repoRoot,
  "plugins/sunstack-dev/skills/presentation-html/scripts/sync-demistify-guide.ts",
);
const vendoredDir = path.join(repoRoot, "plugins/sunstack-dev/vendor/demistify");
const baseSkillsDir = path.join(repoRoot, "plugins/sunstack-dev/skills");

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function createFakeDemistifyPkg(
  version: string,
  skillContent: string,
  refs: Readonly<Record<string, string>>,
): string {
  const pkgDir = makeTempDir("demistify-pkg-");
  mkdirSync(path.join(pkgDir, "skill/references"), { recursive: true });
  writeFileSync(path.join(pkgDir, "package.json"), JSON.stringify({ name: "@sunstack/demistify", version }));
  writeFileSync(path.join(pkgDir, "skill/SKILL.md"), skillContent);
  for (const [name, body] of Object.entries(refs)) {
    writeFileSync(path.join(pkgDir, "skill/references", name), body);
  }
  return pkgDir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("sync-demistify-guide.ts and vendored Demistify placement", () => {
  test("syncs into --dest, passes --check when equal, removes stale files, and fails --check on drift", () => {
    // Arrange
    const destDir = makeTempDir("demistify-dest-");
    mkdirSync(path.join(destDir, "references"), { recursive: true });
    writeFileSync(path.join(destDir, "references/stale.md"), "old");
    const pkgDir = createFakeDemistifyPkg("9.9.9", "# Guide\n", {
      "typed-design.md": "# Typed\n",
      "small-parts.md": "# Small\n",
    });

    // Act: sync
    const syncRun = spawnSync("node", [scriptPath, "--dest", destDir, pkgDir], { encoding: "utf8" });

    // Assert: sync succeeded, stale removed, VERSION written
    expect(syncRun.status, syncRun.stderr).toBe(0);
    expect(readFileSync(path.join(destDir, "VERSION"), "utf8").trim()).toBe("9.9.9");
    expect(readFileSync(path.join(destDir, "SKILL.md"), "utf8")).toBe("# Guide\n");
    expect(existsSync(path.join(destDir, "references/stale.md"))).toBe(false);
    expect(readFileSync(path.join(destDir, "references/typed-design.md"), "utf8")).toBe("# Typed\n");

    // Act: --check passes when identical
    const checkPass = spawnSync("node", [scriptPath, "--check", "--dest", destDir, pkgDir], {
      encoding: "utf8",
    });
    expect(checkPass.status, checkPass.stderr).toBe(0);
    expect(checkPass.stdout).toContain("ok: vendored Demistify 9.9.9 matches source");

    // Act: introduce file drift and re-run --check (read-only)
    writeFileSync(path.join(destDir, "references/typed-design.md"), "# Drifted\n");
    const checkFileDrift = spawnSync("node", [scriptPath, "--check", "--dest", destDir, pkgDir], {
      encoding: "utf8",
    });
    expect(checkFileDrift.status).toBe(1);
    expect(checkFileDrift.stderr).toContain("drift: references/typed-design.md differs");
    expect(readFileSync(path.join(destDir, "references/typed-design.md"), "utf8")).toBe(
      "# Drifted\n",
    );

    // Act: restore file and introduce version drift
    writeFileSync(path.join(destDir, "references/typed-design.md"), "# Typed\n");
    writeFileSync(path.join(destDir, "VERSION"), "9.9.8\n");
    const checkVersionDrift = spawnSync("node", [scriptPath, "--check", "--dest", destDir, pkgDir], {
      encoding: "utf8",
    });
    expect(checkVersionDrift.status).toBe(1);
    expect(checkVersionDrift.stderr).toContain("drift: VERSION is '9.9.8', expected '9.9.9'");
  });

  test("fails cleanly on missing or invalid source directories and contains no personal home paths", () => {
    // Arrange
    const missingDir = path.join(os.tmpdir(), "definitely-missing-demistify-dir-xyz");
    const invalidCases: readonly { readonly label: string; readonly removeRel: string; readonly expectedErr: string }[] = [
      { label: "missing package.json", removeRel: "package.json", expectedErr: "missing package.json" },
      { label: "missing skill/SKILL.md", removeRel: "skill/SKILL.md", expectedErr: "missing skill/SKILL.md" },
      { label: "missing skill/references/", removeRel: "skill/references", expectedErr: "missing skill/references/" },
    ];
    const scriptBody = readFileSync(scriptPath, "utf8");

    // Act & Assert: missing root directory
    const missingRun = spawnSync("node", [scriptPath, "--check", missingDir], { encoding: "utf8" });
    expect(missingRun.status).toBe(1);
    expect(missingRun.stderr).toContain("not found");

    // Act & Assert: invalid source layouts
    for (const invalidCase of invalidCases) {
      const brokenPkg = createFakeDemistifyPkg("9.9.9", "# Guide\n", { "typed-design.md": "# Typed\n" });
      rmSync(path.join(brokenPkg, invalidCase.removeRel), { recursive: true, force: true });
      const run = spawnSync("node", [scriptPath, "--check", brokenPkg], { encoding: "utf8" });
      expect(run.status, invalidCase.label).toBe(1);
      expect(run.stderr, invalidCase.label).toContain(invalidCase.expectedErr);
    }

    // Assert: public-safe script
    expect(scriptBody).not.toMatch(/\/Users\/|\/home\//);
  });

  test("vendored Demistify lives outside skills/ with zero colliding SKILL.md entrypoints discovered under skills/", () => {
    // Arrange
    const discoveredSkillFiles = readdirSync(baseSkillsDir, {
      recursive: true,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile() && entry.name === "SKILL.md")
      .map((entry) => path.join(entry.parentPath, entry.name));

    // Assert: vendored guide exists outside skills/ at 1.41.4
    expect(existsSync(path.join(vendoredDir, "VERSION"))).toBe(true);
    expect(existsSync(path.join(vendoredDir, "SKILL.md"))).toBe(true);
    expect(existsSync(path.join(vendoredDir, "references/typed-design.md"))).toBe(true);
    expect(readFileSync(path.join(vendoredDir, "VERSION"), "utf8").trim()).toBe("1.41.4");

    // Assert: recursive scan of plugins/sunstack-dev/skills/ finds zero demistify-explainer or references/**/SKILL.md
    expect(discoveredSkillFiles.length).toBeGreaterThan(0);
    for (const skillFile of discoveredSkillFiles) {
      const rel = path.relative(baseSkillsDir, skillFile);
      expect(rel, rel).not.toContain(`${path.sep}references${path.sep}`);
      expect(readFileSync(skillFile, "utf8"), rel).not.toMatch(/^name:\s*demistify-explainer\b/m);
    }
  });
});
