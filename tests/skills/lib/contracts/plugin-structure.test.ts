import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { z } from "zod";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const readRepoFile = (file: string): string => readFileSync(path.join(repoRoot, file), "utf8");
const isFile = (file: string): boolean =>
  statSync(path.join(repoRoot, file), { throwIfNoEntry: false })?.isFile() === true;

const pluginFiles = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard", "plugins"],
  { cwd: repoRoot, encoding: "utf8" },
)
  .split("\n")
  .filter(isFile);
const skillEntrypoints = pluginFiles.filter((file) =>
  /^plugins\/[^/]+\/skills\/[^/]+\/SKILL\.md$/.test(file),
);
const runtimeDocuments = pluginFiles.filter((file) =>
  /^plugins\/[^/]+\/(?:skills|shared-references)\/.+\.md$/.test(file),
);
/** Skills that a tool installs in the clients it finds. Skills here load them by name, and no plugin carries a copy that could go stale. */
const skillsInstalledByTheirTool: readonly string[] = ["agent-collaboration"];
const frontmatterOf = (file: string): string =>
  /^---\n([\s\S]*?)\n---/.exec(readRepoFile(file))?.[1] ?? "";

/**
 * What a document tells its reader to open in this repository: `load` calls, and the "-> file.md" lines of a decision tree.
 * A call can name a list: load `a` (`## Part`), `b`, and `c`. The words in parentheses say where to read inside a target.
 */
function readTargets(markdown: string): readonly string[] {
  const withoutExamples = markdown.replace(/^\s*```[\s\S]*?^\s*```/gm, "").replace(/"[^"\n]*"|``.+?``/g, "");
  const calledLists = withoutExamples.matchAll(
    /\bload ((?:(?:, and | and |, )?`[^`\n]+`(?: \((?:`[^`\n]*`|[^()`\n])*\))?)+)/g,
  );
  const calledTargets = [...calledLists].flatMap(([, list = ""]) => [
    ...list.replace(/ \((?:`[^`\n]*`|[^()`\n])*\)/g, "").matchAll(/`([^`\s<~]+)`/g),
  ]);
  return [...calledTargets, ...markdown.matchAll(/^\s*-> (\S+\.md)$/gm)].map(([, target = ""]) => target);
}

/** The files a target can mean: another skill, a path from this file or its skill's folder, or a plugin's own path. */
function possibleFiles(caller: string, target: string): readonly string[] {
  const [, plugin, skill, inside = "/SKILL.md"] = /^([\w-]+):([\w-]+)(\/.+)?$/.exec(target) ?? [];
  if (plugin !== undefined) return [`plugins/${plugin}/skills/${skill}${inside}`];
  const skillFolder = caller.split("/").slice(0, 4).join("/");
  return [path.dirname(caller), skillFolder, "plugins"].map((folder) => path.join(folder, target));
}

describe("plugin structure", () => {
  test("every skill is named after its folder", () => {
    const misnamed = skillEntrypoints.filter(
      (file) =>
        /^name:\s*["']?([^"'\s]+)/m.exec(frontmatterOf(file))?.[1] !== path.basename(path.dirname(file)),
    );

    expect(skillEntrypoints).not.toHaveLength(0);
    expect(misnamed).toEqual([]);
  });

  test("a skill hidden from automatic use in one host is hidden in the other", () => {
    const hostsDisagree = skillEntrypoints.filter((file) => {
      const codexSettings = path.join(path.dirname(file), "agents/openai.yaml");
      const hiddenInClaude = /^disable-model-invocation:\s*true\s*$/m.test(frontmatterOf(file));
      const hiddenInCodex =
        isFile(codexSettings) &&
        /^\s*allow_implicit_invocation:\s*false\s*$/m.test(readRepoFile(codexSettings));
      return hiddenInClaude !== hiddenInCodex;
    });

    expect(hostsDisagree).toEqual([]);
  });

  test("every file or skill that a document tells its reader to open exists", () => {
    const calls = runtimeDocuments.flatMap((caller) =>
      readTargets(readRepoFile(caller)).map((target) => ({ caller, target })),
    );

    expect(calls, "a reader that recognizes no calls proves nothing").not.toHaveLength(0);
    const callsInThisRepository = calls.filter(({ target }) => !skillsInstalledByTheirTool.includes(target));
    expect(
      callsInThisRepository.filter(({ caller, target }) => !possibleFiles(caller, target).some(isFile)),
    ).toEqual([]);
  });

  test("no plugin carries a copy of a skill that its tool installs", () => {
    const copies = pluginFiles.filter((file) =>
      skillsInstalledByTheirTool.includes(/^plugins\/[^/]+\/skills\/([^/]+)\//.exec(file)?.[1] ?? ""),
    );

    expect(copies).toEqual([]);
  });

  test("a plugin has the same version in every manifest and marketplace that states one", () => {
    const plugin = z.object({ name: z.string(), version: z.string().optional() });
    const manifests = pluginFiles
      .filter((file) => /^plugins\/[^/]+\/\.(?:claude|codex|cursor)-plugin\/plugin\.json$/.test(file))
      .map((file) => ({ file, ...plugin.required().parse(JSON.parse(readRepoFile(file))) }));
    const listings = [
      ".claude-plugin/marketplace.json",
      ".agents/plugins/marketplace.json",
      ".cursor-plugin/marketplace.json",
    ].flatMap((file) =>
      z
        .object({ plugins: z.array(plugin).nonempty() })
        .parse(JSON.parse(readRepoFile(file)))
        .plugins.map((listed) => ({ file, ...listed })),
    );
    const stated = [...manifests, ...listings].filter(({ version }) => version !== undefined);

    const disagreeing = stated.filter(({ name, version }) =>
      stated.some((other) => other.name === name && other.version !== version),
    );

    expect(manifests).not.toHaveLength(0);
    expect(disagreeing).toEqual([]);
  });
});
