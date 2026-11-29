import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const USAGE = `Usage: node sync-demistify-guide.ts [--check] [--dest <target-dir>] <demistify-pkg-dir>

Mirrors @sunstack/demistify's skill/ directory (SKILL.md + references/*.md) and
package.json version into plugins/sunstack-dev/vendor/demistify/ (or --dest).
In --check mode, verifies byte-equality and version stamp without modifying files.
`;

interface ParsedArgs {
  readonly checkMode: boolean;
  readonly destDir: string;
  readonly srcPkg: string;
}

function parseArgs(argv: readonly string[], defaultDest: string): ParsedArgs {
  let checkMode = false;
  let destDir = defaultDest;
  let srcPkg = "";

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") {
      checkMode = true;
    } else if (arg === "--dest") {
      const next = argv[i + 1];
      if (!next) {
        process.stderr.write(USAGE);
        process.exit(2);
      }
      destDir = next;
      i += 1;
    } else if (arg === "-h" || arg === "--help") {
      process.stderr.write(USAGE);
      process.exit(2);
    } else if (arg?.startsWith("-")) {
      process.stderr.write(`error: unknown flag: ${arg}\n${USAGE}`);
      process.exit(2);
    } else if (arg) {
      if (srcPkg) {
        process.stderr.write(`error: unexpected extra argument: ${arg}\n${USAGE}`);
        process.exit(2);
      }
      srcPkg = arg;
    }
  }

  if (!srcPkg) {
    process.stderr.write(USAGE);
    process.exit(2);
  }

  return { checkMode, destDir, srcPkg };
}

function listMarkdownFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

function readPackageVersion(pkgJsonPath: string): string {
  const parsed: unknown = JSON.parse(readFileSync(pkgJsonPath, "utf8"));
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("version" in parsed) ||
    typeof parsed.version !== "string" ||
    !parsed.version.trim()
  ) {
    process.stderr.write(`error: package.json has no valid version string at ${pkgJsonPath}\n`);
    process.exit(1);
  }
  return parsed.version.trim();
}

function filesEqual(pathA: string, pathB: string): boolean {
  return readFileSync(pathA).equals(readFileSync(pathB));
}

function main(): void {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const defaultDest = path.resolve(scriptDir, "../../..", "vendor/demistify");
  const { checkMode, destDir, srcPkg } = parseArgs(process.argv.slice(2), defaultDest);

  if (!existsSync(srcPkg) || !statSync(srcPkg).isDirectory()) {
    process.stderr.write(`error: demistify package directory not found: ${srcPkg}\n`);
    process.exit(1);
  }

  const pkgJson = path.join(srcPkg, "package.json");
  const srcSkill = path.join(srcPkg, "skill/SKILL.md");
  const srcRefsDir = path.join(srcPkg, "skill/references");

  if (!existsSync(pkgJson) || !statSync(pkgJson).isFile()) {
    process.stderr.write(`error: missing package.json at ${pkgJson}\n`);
    process.exit(1);
  }
  if (!existsSync(srcSkill) || !statSync(srcSkill).isFile()) {
    process.stderr.write(`error: missing skill/SKILL.md at ${srcSkill}\n`);
    process.exit(1);
  }
  if (!existsSync(srcRefsDir) || !statSync(srcRefsDir).isDirectory()) {
    process.stderr.write(`error: missing skill/references/ at ${srcRefsDir}\n`);
    process.exit(1);
  }

  const version = readPackageVersion(pkgJson);
  const srcRefNames = listMarkdownFiles(srcRefsDir);
  if (srcRefNames.length === 0) {
    process.stderr.write(`error: no markdown files found under ${srcRefsDir}\n`);
    process.exit(1);
  }

  const destVersionPath = path.join(destDir, "VERSION");
  const destSkillPath = path.join(destDir, "SKILL.md");
  const destRefsDir = path.join(destDir, "references");

  if (checkMode) {
    let drifted = false;

    if (!existsSync(destVersionPath)) {
      process.stderr.write(`drift: missing ${destVersionPath}\n`);
      drifted = true;
    } else {
      const destVersion = readFileSync(destVersionPath, "utf8").trim();
      if (destVersion !== version) {
        process.stderr.write(`drift: VERSION is '${destVersion}', expected '${version}'\n`);
        drifted = true;
      }
    }

    if (!existsSync(destSkillPath)) {
      process.stderr.write(`drift: missing ${destSkillPath}\n`);
      drifted = true;
    } else if (!filesEqual(srcSkill, destSkillPath)) {
      process.stderr.write(`drift: SKILL.md differs from ${srcSkill}\n`);
      drifted = true;
    }

    if (!existsSync(destRefsDir) || !statSync(destRefsDir).isDirectory()) {
      process.stderr.write(`drift: missing ${destRefsDir}\n`);
      drifted = true;
    } else {
      const destRefNames = listMarkdownFiles(destRefsDir);
      const srcSet = new Set(srcRefNames);
      const destSet = new Set(destRefNames);

      for (const extra of destRefNames) {
        if (!srcSet.has(extra)) {
          process.stderr.write(`drift: unexpected extra references/${extra}\n`);
          drifted = true;
        }
      }
      for (const name of srcRefNames) {
        if (!destSet.has(name)) {
          process.stderr.write(`drift: missing references/${name}\n`);
          drifted = true;
        } else if (!filesEqual(path.join(srcRefsDir, name), path.join(destRefsDir, name))) {
          process.stderr.write(`drift: references/${name} differs from source\n`);
          drifted = true;
        }
      }
    }

    if (drifted) {
      process.exit(1);
    }
    process.stdout.write(
      `ok: vendored Demistify ${version} matches source (SKILL.md + ${srcRefNames.length} references)\n`,
    );
    return;
  }

  mkdirSync(destRefsDir, { recursive: true });
  const srcSet = new Set(srcRefNames);
  for (const existing of listMarkdownFiles(destRefsDir)) {
    if (!srcSet.has(existing)) {
      rmSync(path.join(destRefsDir, existing));
    }
  }

  writeFileSync(destSkillPath, readFileSync(srcSkill));
  for (const name of srcRefNames) {
    writeFileSync(path.join(destRefsDir, name), readFileSync(path.join(srcRefsDir, name)));
  }
  writeFileSync(destVersionPath, `${version}\n`);

  process.stdout.write(
    `synced: Demistify ${version} into ${destDir} (SKILL.md + ${srcRefNames.length} references)\n`,
  );
}

main();
