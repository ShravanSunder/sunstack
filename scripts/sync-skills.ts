#!/usr/bin/env node
/** Explicit vendoring of named pinned skills from plugin-sources.json; never installs skills. */

import { execFileSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCES_FILE = "plugin-sources.json";
const COMMIT_PATTERN = /^[0-9a-f]{40}$/;
const REF_PATTERN = /^(?:HEAD|[A-Za-z][A-Za-z0-9._/-]*)$/;

interface CurrentSkill {
  readonly status: "current";
  readonly commit: string;
  readonly sourcePath: string;
  readonly destinationPath: string;
  readonly repository?: string;
  readonly preservePaths?: readonly string[];
}

interface DeprecatedSkill {
  readonly status: "deprecated";
  readonly destinationPath: string;
}

type SkillEntry = CurrentSkill | DeprecatedSkill;

interface PluginSources {
  readonly skills: Readonly<Record<string, SkillEntry>>;
}

interface ParsedArgs {
  readonly skillName: string;
  readonly sourceRepo: string | null;
  readonly checkOnly: boolean;
  readonly fetch: boolean;
}

const USAGE = `Usage: node scripts/sync-skills.ts --skill <name> [--source-repo <path>] [--check] [--fetch]

Explicitly vendors or verifies a named skill pinned in plugin-sources.json.
Set PLUGIN_SOURCES_ROOT to override the repository root (used by tests).
Never installs skills or mutates host caches.
`;

function resolveRepoRoot(): string {
  const override = process.env.PLUGIN_SOURCES_ROOT;
  if (override && override.trim()) {
    return path.resolve(override);
  }
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(scriptDir, "..");
}

function assertSafePosixRelative(value: unknown, fieldName: string): string {
  if (typeof value !== "string" || !value || value.endsWith("/") || value.startsWith("/")) {
    throw new Error(`${fieldName} must be a non-empty relative path without trailing slash`);
  }
  const parts = value.split("/");
  if (parts.some((part) => !part || part === "." || part === "..")) {
    throw new Error(`${fieldName} must not contain empty, '.', or '..' segments`);
  }
  return value;
}

function assertPluginDestination(value: unknown): string {
  const rel = assertSafePosixRelative(value, "destinationPath");
  if (!rel.startsWith("plugins/")) {
    throw new Error("destinationPath must stay under plugins/");
  }
  return rel;
}

function assertSourcePin(value: unknown): string {
  if (typeof value !== "string" || (!COMMIT_PATTERN.test(value) && !REF_PATTERN.test(value))) {
    throw new Error("source pin must be a complete lowercase Git SHA or a git ref");
  }
  return value;
}

function assertPreservePaths(value: unknown): readonly string[] | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (!Array.isArray(value)) {
    throw new Error("preservePaths must be an array of relative paths");
  }
  return value.map((item) => assertSafePosixRelative(item, "preservePaths entry"));
}

function loadSkillMap(repoRoot: string): PluginSources {
  const raw: unknown = JSON.parse(readFileSync(path.join(repoRoot, SOURCES_FILE), "utf8"));
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new Error(`${SOURCES_FILE} must be a JSON object`);
  }
  const topKeys = Object.keys(raw);
  if (topKeys.length !== 1 || topKeys[0] !== "skills") {
    throw new Error(`${SOURCES_FILE} must contain only the 'skills' key`);
  }
  const skillsRaw = (raw as { skills: unknown }).skills;
  if (typeof skillsRaw !== "object" || skillsRaw === null || Array.isArray(skillsRaw)) {
    throw new Error("skills must be a non-empty object");
  }
  const entries = Object.entries(skillsRaw);
  if (entries.length === 0) {
    throw new Error("skills must contain at least one entry");
  }

  const skills: Record<string, SkillEntry> = {};
  const currentDest = new Map<string, string>();
  const deprecatedDest = new Map<string, string>();

  for (const [name, entryRaw] of entries) {
    if (typeof entryRaw !== "object" || entryRaw === null || Array.isArray(entryRaw)) {
      throw new Error(`skill '${name}' must be an object`);
    }
    const obj = entryRaw as Record<string, unknown>;
    const status = obj.status;
    if (status === "current") {
      const allowed = new Set([
        "status",
        "commit",
        "sourcePath",
        "destinationPath",
        "repository",
        "preservePaths",
      ]);
      for (const key of Object.keys(obj)) {
        if (!allowed.has(key)) {
          throw new Error(`unexpected key '${key}' in skill '${name}'`);
        }
      }
      const commit = assertSourcePin(obj.commit);
      const sourcePath = assertSafePosixRelative(obj.sourcePath, "sourcePath");
      const destinationPath = assertPluginDestination(obj.destinationPath);
      const repository =
        obj.repository === undefined
          ? undefined
          : typeof obj.repository === "string"
            ? obj.repository
            : (() => {
                throw new Error(`repository in skill '${name}' must be a string`);
              })();
      const preservePaths = assertPreservePaths(obj.preservePaths);
      if (currentDest.has(destinationPath)) {
        throw new Error(
          `duplicate destinationPath between ${currentDest.get(destinationPath)} and ${name}`,
        );
      }
      currentDest.set(destinationPath, name);
      skills[name] = {
        status: "current",
        commit,
        sourcePath,
        destinationPath,
        ...(repository !== undefined ? { repository } : {}),
        ...(preservePaths !== undefined ? { preservePaths } : {}),
      };
    } else if (status === "deprecated") {
      const allowed = new Set(["status", "destinationPath"]);
      for (const key of Object.keys(obj)) {
        if (!allowed.has(key)) {
          throw new Error(`unexpected key '${key}' in deprecated skill '${name}'`);
        }
      }
      const destinationPath = assertPluginDestination(obj.destinationPath);
      if (deprecatedDest.has(destinationPath)) {
        throw new Error(
          `duplicate destinationPath between ${deprecatedDest.get(destinationPath)} and ${name}`,
        );
      }
      deprecatedDest.set(destinationPath, name);
      skills[name] = { status: "deprecated", destinationPath };
    } else {
      throw new Error(`skill '${name}' has invalid status '${String(status)}'`);
    }
  }

  for (const dest of currentDest.keys()) {
    if (deprecatedDest.has(dest)) {
      throw new Error("deprecated destinationPath collides with a current skill");
    }
  }

  return { skills };
}

function readGit(repository: string, args: readonly string[]): Buffer {
  return execFileSync("git", ["-C", repository, ...args], {
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    maxBuffer: 64 * 1024 * 1024,
  });
}

function remoteAndRef(pin: string, remotes: readonly string[]): readonly [string, string] | null {
  const matches: Array<readonly [string, string]> = [];
  for (const remote of remotes) {
    const prefix = `${remote}/`;
    if (pin.startsWith(prefix)) {
      const rest = pin.slice(prefix.length);
      if (rest) {
        matches.push([remote, rest]);
      }
    }
  }
  if (matches.length === 0) {
    return null;
  }
  matches.sort((a, b) => b[0].length - a[0].length);
  return matches[0] ?? null;
}

function fetchPin(repository: string, pin: string): void {
  const remotes = readGit(repository, ["remote"])
    .toString("utf8")
    .split(/\r?\n/)
    .filter(Boolean);
  if (remotes.length === 0) {
    throw new Error("--fetch requires a remote in --source-repo");
  }
  const tracked = remoteAndRef(pin, remotes);
  if (tracked) {
    const [remote, ref] = tracked;
    readGit(repository, [
      "fetch",
      "--quiet",
      remote,
      `+refs/heads/${ref}:refs/remotes/${remote}/${ref}`,
    ]);
    return;
  }
  readGit(repository, ["fetch", "--all", "--quiet"]);
}

function assertDestinationSafe(repoRoot: string, destination: string): void {
  let cursor = destination;
  while (true) {
    if (existsSync(cursor) && lstatSync(cursor).isSymbolicLink()) {
      throw new Error("destination and its ancestors must not be symlinks");
    }
    if (cursor === repoRoot) {
      break;
    }
    const parent = path.dirname(cursor);
    if (parent === cursor) {
      break;
    }
    cursor = parent;
  }
}

function walkDestination(
  destination: string,
  baseDir: string,
  preserveSet: ReadonlySet<string>,
  out: Map<string, Buffer>,
): void {
  const entries = readdirSync(baseDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(baseDir, entry.name);
    const stat = lstatSync(fullPath);
    if (stat.isSymbolicLink()) {
      throw new Error("vendored skill must not contain symlinks");
    }
    if (stat.isDirectory()) {
      walkDestination(destination, fullPath, preserveSet, out);
      continue;
    }
    if (!stat.isFile()) {
      throw new Error("vendored entries must be regular files or directories");
    }
    if (stat.nlink !== 1) {
      throw new Error("vendored files must not be hard linked");
    }
    if ((stat.mode & 0o111) !== 0) {
      throw new Error("vendored skill files must not be executable");
    }
    const relPosix = path.relative(destination, fullPath).split(path.sep).join("/");
    if (preserveSet.has(relPosix)) {
      continue;
    }
    out.set(relPosix, readFileSync(fullPath));
  }
}

function collectExisting(
  destination: string,
  preserveSet: ReadonlySet<string>,
): Map<string, Buffer> {
  const existing = new Map<string, Buffer>();
  if (!existsSync(destination)) {
    return existing;
  }
  const rootStat = lstatSync(destination);
  if (!rootStat.isDirectory()) {
    throw new Error("destination must be a directory");
  }
  walkDestination(destination, destination, preserveSet, existing);
  return existing;
}

function assertWriteTargets(
  repoRoot: string,
  destination: string,
  expected: ReadonlyMap<string, Buffer>,
): void {
  for (const relPosix of expected.keys()) {
    const target = path.join(destination, ...relPosix.split("/"));
    if (existsSync(target) && !lstatSync(target).isFile()) {
      throw new Error("expected file conflicts with existing directory");
    }
    let cursor = path.dirname(target);
    while (cursor !== repoRoot) {
      if (existsSync(cursor) && !lstatSync(cursor).isDirectory()) {
        throw new Error("expected directory conflicts with existing file");
      }
      const parent = path.dirname(cursor);
      if (parent === cursor) {
        break;
      }
      cursor = parent;
    }
  }
}

function readExpectedFiles(
  repository: string,
  skillName: string,
  skill: CurrentSkill,
): Map<string, Buffer> {
  const resolved = readGit(repository, ["rev-parse", "--verify", `${skill.commit}^{commit}`])
    .toString("utf8")
    .trim();
  if (COMMIT_PATTERN.test(skill.commit) && resolved !== skill.commit) {
    throw new Error("source commit did not resolve exactly");
  }

  const rawEntries = readGit(repository, ["ls-tree", "-r", "-z", resolved, "--", skill.sourcePath]);
  const expected = new Map<string, Buffer>();
  const sourcePrefix = `${skill.sourcePath}/`;

  for (const entry of rawEntries.toString("utf8").split("\0")) {
    if (!entry) {
      continue;
    }
    const tabIdx = entry.indexOf("\t");
    if (tabIdx === -1) {
      throw new Error(`unexpected ls-tree output: ${entry}`);
    }
    const metadata = entry.slice(0, tabIdx);
    const rawPath = entry.slice(tabIdx + 1);
    const [mode, objectType, objectId] = metadata.split(" ");
    if (mode !== "100644" || objectType !== "blob" || !objectId) {
      throw new Error("only regular non-executable skill files may be vendored");
    }
    if (!rawPath.startsWith(sourcePrefix)) {
      throw new Error(`unexpected path outside sourcePath: ${rawPath}`);
    }
    const relPosix = rawPath.slice(sourcePrefix.length);
    if (!relPosix || relPosix.split("/").some((part) => part === "..")) {
      throw new Error("unsafe source path");
    }
    expected.set(relPosix, readGit(repository, ["cat-file", "blob", objectId]));
  }

  if (!expected.has("SKILL.md")) {
    throw new Error(`pinned commit does not contain ${skillName}/SKILL.md`);
  }
  return expected;
}

function mapsEqual(a: ReadonlyMap<string, Buffer>, b: ReadonlyMap<string, Buffer>): boolean {
  if (a.size !== b.size) {
    return false;
  }
  for (const [key, bufA] of a.entries()) {
    const bufB = b.get(key);
    if (!bufB || !bufA.equals(bufB)) {
      return false;
    }
  }
  return true;
}

function pruneEmptyDirs(rootDir: string, dir: string): void {
  if (dir === rootDir || !existsSync(dir)) {
    return;
  }
  if (readdirSync(dir).length === 0) {
    rmdirSync(dir);
    pruneEmptyDirs(rootDir, path.dirname(dir));
  }
}

function writeCurrent(
  destination: string,
  expected: ReadonlyMap<string, Buffer>,
  existing: ReadonlyMap<string, Buffer>,
): void {
  mkdirSync(destination, { recursive: true });
  for (const [relPosix, content] of expected.entries()) {
    const target = path.join(destination, ...relPosix.split("/"));
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
  for (const relPosix of existing.keys()) {
    if (!expected.has(relPosix)) {
      const stale = path.join(destination, ...relPosix.split("/"));
      unlinkSync(stale);
      pruneEmptyDirs(destination, path.dirname(stale));
    }
  }
}

function removeDestination(destination: string): void {
  if (!existsSync(destination)) {
    return;
  }
  const walkAndDelete = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      const stat = lstatSync(fullPath);
      if (stat.isDirectory() && !stat.isSymbolicLink()) {
        walkAndDelete(fullPath);
        rmdirSync(fullPath);
      } else {
        unlinkSync(fullPath);
      }
    }
  };
  walkAndDelete(destination);
  rmdirSync(destination);
}

function syncSkills(
  repoRoot: string,
  skillName: string,
  checkOnly: boolean,
  repository: string | null,
  fetch: boolean,
): void {
  const { skills } = loadSkillMap(repoRoot);
  const named = skills[skillName];
  if (!named) {
    throw new Error(`unknown skill: ${skillName}`);
  }

  let expected: Map<string, Buffer> | null = null;
  let existing: Map<string, Buffer> | null = null;
  let destination: string | null = null;

  if (named.status === "current") {
    if (!repository) {
      throw new Error("--source-repo is required to sync a current skill");
    }
    if (fetch) {
      fetchPin(repository, named.commit);
    }
    expected = readExpectedFiles(repository, skillName, named);
    destination = path.join(repoRoot, ...named.destinationPath.split("/"));
    assertDestinationSafe(repoRoot, destination);
    const preserveSet = new Set(named.preservePaths ?? []);
    for (const preserved of preserveSet) {
      if (expected.has(preserved)) {
        throw new Error(
          `preservePaths entry '${preserved}' collides with an upstream file in pinned commit`,
        );
      }
    }
    existing = collectExisting(destination, preserveSet);
    assertWriteTargets(repoRoot, destination, expected);
  }

  const deprecatedPresent: Array<readonly [string, string]> = [];
  for (const [name, entry] of Object.entries(skills)) {
    if (entry.status !== "deprecated") {
      continue;
    }
    const deprecatedDestination = path.join(repoRoot, ...entry.destinationPath.split("/"));
    assertDestinationSafe(repoRoot, deprecatedDestination);
    if (existsSync(deprecatedDestination)) {
      collectExisting(deprecatedDestination, new Set());
      deprecatedPresent.push([name, deprecatedDestination]);
    }
  }

  if (checkOnly) {
    if (named.status === "current" && expected && existing) {
      if (!mapsEqual(existing, expected)) {
        throw new Error("vendored skill differs from pinned commit; run explicit sync");
      }
      process.stdout.write(
        `Pinned skill verified: ${skillName} ${named.commit} (${expected.size} files)\n`,
      );
    }
    if (deprecatedPresent.length > 0) {
      const names = deprecatedPresent.map(([name]) => name).join(", ");
      throw new Error(`deprecated skill still present (${names}); run explicit sync`);
    }
    if (named.status === "deprecated") {
      process.stdout.write(`Deprecated skill verified absent: ${skillName}\n`);
    }
    return;
  }

  if (named.status === "current" && destination && expected && existing) {
    writeCurrent(destination, expected, existing);
    process.stdout.write(
      `Vendored skill ${skillName}: ${named.commit} (${expected.size} files)\n`,
    );
  }
  for (const [name, deprecatedDestination] of deprecatedPresent) {
    removeDestination(deprecatedDestination);
    const rel = path.relative(repoRoot, deprecatedDestination).split(path.sep).join("/");
    process.stdout.write(`Removed deprecated skill ${name}: ${rel}\n`);
  }
}

function parseArgs(argv: readonly string[]): ParsedArgs {
  let skillName = "";
  let sourceRepo: string | null = null;
  let checkOnly = false;
  let fetch = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--skill") {
      const next = argv[i + 1];
      if (!next) {
        process.stderr.write(USAGE);
        process.exit(2);
      }
      skillName = next;
      i += 1;
    } else if (arg === "--source-repo") {
      const next = argv[i + 1];
      if (!next) {
        process.stderr.write(USAGE);
        process.exit(2);
      }
      sourceRepo = path.resolve(next);
      i += 1;
    } else if (arg === "--check") {
      checkOnly = true;
    } else if (arg === "--fetch") {
      fetch = true;
    } else if (arg === "-h" || arg === "--help") {
      process.stderr.write(USAGE);
      process.exit(0);
    } else {
      process.stderr.write(`error: unexpected argument: ${arg}\n${USAGE}`);
      process.exit(2);
    }
  }

  if (!skillName) {
    process.stderr.write(`error: --skill is required\n${USAGE}`);
    process.exit(2);
  }

  return { skillName, sourceRepo, checkOnly, fetch };
}

function main(): void {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = resolveRepoRoot();
  try {
    syncSkills(repoRoot, args.skillName, args.checkOnly, args.sourceRepo, args.fetch);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Skill sync failed: ${message}\n`);
    process.exit(1);
  }
}

main();
