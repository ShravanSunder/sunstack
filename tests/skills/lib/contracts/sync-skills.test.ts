import { execFileSync, spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const scriptPath = path.join(repoRoot, "scripts", "sync-skills.ts");

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function runGit(cwd: string, args: readonly string[]): string {
  return execFileSync("git", ["-C", cwd, ...args], {
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "Test Author",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "Test Author",
      GIT_COMMITTER_EMAIL: "test@example.com",
      GIT_TERMINAL_PROMPT: "0",
    },
    encoding: "utf8",
  }).trim();
}

function initSourceRepo(files: Record<string, { content: string; executable?: boolean }>): {
  dir: string;
  commit: string;
} {
  const dir = makeTempDir("sync-skills-src-");
  runGit(dir, ["init", "-q"]);
  for (const [relPath, spec] of Object.entries(files)) {
    const target = path.join(dir, ...relPath.split("/"));
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, spec.content, "utf8");
    if (spec.executable) {
      chmodSync(target, 0o755);
    }
  }
  runGit(dir, ["add", "-A"]);
  runGit(dir, ["commit", "-q", "-m", "initial"]);
  const commit = runGit(dir, ["rev-parse", "HEAD"]);
  return { dir, commit };
}

function initTargetRepo(manifest: unknown): string {
  const dir = makeTempDir("sync-skills-target-");
  writeFileSync(path.join(dir, "plugin-sources.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  return dir;
}

function runSync(
  targetRoot: string,
  args: readonly string[],
): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(process.execPath, [scriptPath, ...args], {
    env: { ...process.env, PLUGIN_SOURCES_ROOT: targetRoot },
    encoding: "utf8",
  });
  return {
    status: result.status,
    stdout: result.stdout,
    stderr: result.stderr,
  };
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe("scripts/sync-skills.ts", () => {
  test("syncs exact pinned git commit, ignores dirty working tree, preserves preservePaths, and prunes stale files", () => {
    const { dir: srcRepo, commit } = initSourceRepo({
      "skills/sample/SKILL.md": { content: "---\nname: sample\n---\n# Pinned\n" },
      "skills/sample/references/guide.md": { content: "# Guide\n" },
    });
    // Dirty working-tree change that must NOT be copied when syncing pinned commit.
    writeFileSync(path.join(srcRepo, "skills/sample/SKILL.md"), "# DIRTY UNCOMMITTED\n");

    const targetRepo = initTargetRepo({
      skills: {
        sample: {
          status: "current",
          commit,
          sourcePath: "skills/sample",
          destinationPath: "plugins/demo/skills/sample",
          preservePaths: ["agents/openai.yaml"],
        },
      },
    });
    const destDir = path.join(targetRepo, "plugins/demo/skills/sample");
    mkdirSync(path.join(destDir, "agents"), { recursive: true });
    mkdirSync(path.join(destDir, "old-dir"), { recursive: true });
    writeFileSync(path.join(destDir, "agents/openai.yaml"), "interface:\n  display_name: Sample\n");
    writeFileSync(path.join(destDir, "old-dir/stale.md"), "stale\n");

    const syncRes = runSync(targetRepo, ["--skill", "sample", "--source-repo", srcRepo]);
    expect(syncRes.status, syncRes.stderr).toBe(0);
    expect(syncRes.stdout).toContain(`Vendored skill sample: ${commit} (2 files)`);

    expect(readFileSync(path.join(destDir, "SKILL.md"), "utf8")).toBe(
      "---\nname: sample\n---\n# Pinned\n",
    );
    expect(readFileSync(path.join(destDir, "references/guide.md"), "utf8")).toBe("# Guide\n");
    expect(readFileSync(path.join(destDir, "agents/openai.yaml"), "utf8")).toBe(
      "interface:\n  display_name: Sample\n",
    );
    expect(existsSync(path.join(destDir, "old-dir"))).toBe(false);

    const checkRes = runSync(targetRepo, [
      "--skill",
      "sample",
      "--source-repo",
      srcRepo,
      "--check",
    ]);
    expect(checkRes.status, checkRes.stderr).toBe(0);
    expect(checkRes.stdout).toContain(`Pinned skill verified: sample ${commit} (2 files)`);
  });

  test("--check fails on content drift or extra unpreserved files", () => {
    const { dir: srcRepo, commit } = initSourceRepo({
      "skills/sample/SKILL.md": { content: "# Clean\n" },
    });
    const targetRepo = initTargetRepo({
      skills: {
        sample: {
          status: "current",
          commit,
          sourcePath: "skills/sample",
          destinationPath: "plugins/demo/skills/sample",
        },
      },
    });
    expect(runSync(targetRepo, ["--skill", "sample", "--source-repo", srcRepo]).status).toBe(0);

    const destDir = path.join(targetRepo, "plugins/demo/skills/sample");
    writeFileSync(path.join(destDir, "SKILL.md"), "# Drifted\n");
    const driftRes = runSync(targetRepo, [
      "--skill",
      "sample",
      "--source-repo",
      srcRepo,
      "--check",
    ]);
    expect(driftRes.status).toBe(1);
    expect(driftRes.stderr).toContain("differs from pinned commit");

    // Restore SKILL.md, add an extra file.
    writeFileSync(path.join(destDir, "SKILL.md"), "# Clean\n");
    writeFileSync(path.join(destDir, "extra.md"), "unexpected\n");
    const extraRes = runSync(targetRepo, [
      "--skill",
      "sample",
      "--source-repo",
      srcRepo,
      "--check",
    ]);
    expect(extraRes.status).toBe(1);
    expect(extraRes.stderr).toContain("differs from pinned commit");
  });

  test("rejects preservePaths collision when upstream commit includes that file", () => {
    const { dir: srcRepo, commit } = initSourceRepo({
      "skills/sample/SKILL.md": { content: "# Clean\n" },
      "skills/sample/agents/openai.yaml": { content: "upstream: true\n" },
    });
    const targetRepo = initTargetRepo({
      skills: {
        sample: {
          status: "current",
          commit,
          sourcePath: "skills/sample",
          destinationPath: "plugins/demo/skills/sample",
          preservePaths: ["agents/openai.yaml"],
        },
      },
    });
    const res = runSync(targetRepo, ["--skill", "sample", "--source-repo", srcRepo]);
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("collides with an upstream file");
  });

  test("handles deprecated skills: fails --check while present, removes on sync, then verifies absent", () => {
    const targetRepo = initTargetRepo({
      skills: {
        legacy: {
          status: "deprecated",
          destinationPath: "plugins/old/skills/legacy",
        },
      },
    });
    const legacyDir = path.join(targetRepo, "plugins/old/skills/legacy");
    mkdirSync(legacyDir, { recursive: true });
    writeFileSync(path.join(legacyDir, "SKILL.md"), "# Legacy\n");

    const checkBefore = runSync(targetRepo, ["--skill", "legacy", "--check"]);
    expect(checkBefore.status).toBe(1);
    expect(checkBefore.stderr).toContain("deprecated skill still present (legacy)");

    const syncRes = runSync(targetRepo, ["--skill", "legacy"]);
    expect(syncRes.status, syncRes.stderr).toBe(0);
    expect(syncRes.stdout).toContain("Removed deprecated skill legacy");
    expect(existsSync(legacyDir)).toBe(false);

    const checkAfter = runSync(targetRepo, ["--skill", "legacy", "--check"]);
    expect(checkAfter.status, checkAfter.stderr).toBe(0);
    expect(checkAfter.stdout).toContain("Deprecated skill verified absent: legacy");
  });

  test("rejects unsafe destinations, missing SKILL.md, executable blobs, and destination symlinks", () => {
    const { dir: srcRepo, commit } = initSourceRepo({
      "skills/no-entry/readme.md": { content: "# No SKILL.md\n" },
    });
    const targetMissingSkill = initTargetRepo({
      skills: {
        broken: {
          status: "current",
          commit,
          sourcePath: "skills/no-entry",
          destinationPath: "plugins/demo/skills/broken",
        },
      },
    });
    const missingRes = runSync(targetMissingSkill, [
      "--skill",
      "broken",
      "--source-repo",
      srcRepo,
    ]);
    expect(missingRes.status).toBe(1);
    expect(missingRes.stderr).toContain("does not contain broken/SKILL.md");

    const targetTraversal = initTargetRepo({
      skills: {
        bad: {
          status: "current",
          commit,
          sourcePath: "skills/no-entry",
          destinationPath: "plugins/../escape",
        },
      },
    });
    const traversalRes = runSync(targetTraversal, ["--skill", "bad", "--source-repo", srcRepo]);
    expect(traversalRes.status).toBe(1);
    expect(traversalRes.stderr).toContain("must not contain empty, '.', or '..'");

    const { dir: execRepo, commit: execCommit } = initSourceRepo({
      "skills/exec/SKILL.md": { content: "# Exec\n", executable: true },
    });
    const targetExec = initTargetRepo({
      skills: {
        exec: {
          status: "current",
          commit: execCommit,
          sourcePath: "skills/exec",
          destinationPath: "plugins/demo/skills/exec",
        },
      },
    });
    const execRes = runSync(targetExec, ["--skill", "exec", "--source-repo", execRepo]);
    expect(execRes.status).toBe(1);
    expect(execRes.stderr).toContain("only regular non-executable skill files may be vendored");

    const { dir: cleanRepo, commit: cleanCommit } = initSourceRepo({
      "skills/sym/SKILL.md": { content: "# Clean\n" },
    });
    const targetSymlink = initTargetRepo({
      skills: {
        sym: {
          status: "current",
          commit: cleanCommit,
          sourcePath: "skills/sym",
          destinationPath: "plugins/demo/skills/sym",
        },
      },
    });
    const destDir = path.join(targetSymlink, "plugins/demo/skills/sym");
    mkdirSync(destDir, { recursive: true });
    writeFileSync(path.join(destDir, "SKILL.md"), "# Clean\n");
    symlinkSync(path.join(destDir, "SKILL.md"), path.join(destDir, "link.md"));
    const symRes = runSync(targetSymlink, [
      "--skill",
      "sym",
      "--source-repo",
      cleanRepo,
      "--check",
    ]);
    expect(symRes.status).toBe(1);
    expect(symRes.stderr).toContain("must not contain symlinks");
  });

  test("contains no personal machine paths or secret references", () => {
    const scriptText = readFileSync(scriptPath, "utf8");
    const manifestText = readFileSync(path.join(repoRoot, "plugin-sources.json"), "utf8");
    for (const text of [scriptText, manifestText]) {
      expect(text).not.toMatch(/\/Users\/|\/home\/|op:\/\//);
    }
  });

  test("real repo plugin-sources.json entries exist with matching SKILL.md names and retired paths are gone", () => {
    const manifest = JSON.parse(
      readFileSync(path.join(repoRoot, "plugin-sources.json"), "utf8"),
    ) as {
      skills: Record<
        string,
        {
          status: string;
          destinationPath: string;
          preservePaths?: string[];
        }
      >;
    };

    expect(Object.keys(manifest.skills).sort()).toEqual([
      "agent-collaboration",
      "agentstudio",
      "demistify-explainer",
      "hegel",
      "hegel-review",
    ]);
    expect(manifest.skills["demistify-explainer"]?.destinationPath).toBe(
      "plugins/sunstack-dev/skills/demistify-explainer",
    );
    expect(manifest.skills["hegel"]?.destinationPath).toBe(
      "plugins/sunstack-dev/vendored-skills/hegel",
    );
    expect(manifest.skills["hegel-review"]?.destinationPath).toBe(
      "plugins/sunstack-dev/vendored-skills/hegel-review",
    );
    expect(manifest.skills["agent-collaboration"]?.destinationPath).toBe(
      "plugins/sunstack-workflow-v2/skills/agent-collaboration",
    );

    for (const [skillName, entry] of Object.entries(manifest.skills)) {
      if (entry.status !== "current") {
        continue;
      }
      const skillDir = path.join(repoRoot, ...entry.destinationPath.split("/"));
      const skillMd = path.join(skillDir, "SKILL.md");
      expect(existsSync(skillMd), `${skillMd} must exist`).toBe(true);
      const body = readFileSync(skillMd, "utf8");
      expect(body).toMatch(new RegExp(`^name:\\s*${skillName}\\s*$`, "m"));
      for (const preserved of entry.preservePaths ?? []) {
        expect(existsSync(path.join(skillDir, ...preserved.split("/")))).toBe(true);
      }
    }

    expect(existsSync(path.join(repoRoot, "plugins/agent-router"))).toBe(false);
    expect(existsSync(path.join(repoRoot, "plugins/sunstack-dev/vendor"))).toBe(false);
    expect(
      existsSync(
        path.join(repoRoot, "plugins/sunstack-dev/skills/presentation-html/scripts/sync-demistify-guide.ts"),
      ),
    ).toBe(false);
  });
});
