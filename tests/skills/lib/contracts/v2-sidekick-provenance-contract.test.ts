import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");
const skillsRoot = "plugins/sunstack-workflow-v2/skills";
const manageAgentsPath = path.join(skillsRoot, "practices-manage-agents/SKILL.md");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

describe("v2 Sidekick provenance and Initiative Lead guardrails contract", () => {
  const manageAgents = readRepoFile(manageAgentsPath);
  const delegationExamples = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
  );
  const roleLead = readRepoFile("plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md");
  const acceptingWork = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/accepting-work.md",
  );
  const leadWorkingWithReviewer = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-reviewer.md",
  );
  const roleReviewer = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-reviewer/SKILL.md",
  );
  const reviewerWorkingWithLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-reviewer/references/working-with-lead.md",
  );
  const roleInitiativeLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  );

  test("resolves Sidekick provenance and lineage calls to unique management headings", () => {
    // Arrange
    const callSources = [
      "design-review/SKILL.md",
      "role-lead/references/accepting-work.md",
      "role-reviewer/SKILL.md",
      "role-reviewer/references/working-with-lead.md",
      "role-initiative-lead/SKILL.md",
    ] as const;
    const headings = manageAgents.split(/\r?\n/).flatMap((line) => {
      const [, marks, title] = /^ {0,3}(#{1,6})[ \t]+(.+?)\s*#*\s*$/.exec(line) ?? [];
      return marks && title
        ? [
            {
              level: marks.length,
              title: title.replace(/^\p{Extended_Pictographic}\uFE0F?[ \t]+/u, ""),
            },
          ]
        : [];
    });

    for (const source of callSources) {
      const caller = path.join(skillsRoot, source);

      // Act
      const calls = [
        ...readRepoFile(caller).matchAll(
          /\bload[ \t]+`([^`\r\n]+)`[ \t]+\(((?:`[^`\r\n]*`|[^`)\r\n])+)\)/gi,
        ),
      ].filter(([, target]) => target?.endsWith("practices-manage-agents/SKILL.md"));

      // Assert
      expect(calls, source).not.toHaveLength(0);
      for (const [, target = "", sectionList = ""] of calls) {
        expect(path.resolve(repoRoot, path.dirname(caller), target), source).toBe(
          path.join(repoRoot, manageAgentsPath),
        );
        const sectionRefs = [...sectionList.matchAll(/`([^`]+)`/g)].map(([, heading]) => heading);
        expect(sectionRefs, source).not.toHaveLength(0);
        for (const sectionRef of sectionRefs) {
          const [, marks, title] = /^(?:(#{1,6})[ \t]+)?(.+)$/.exec(sectionRef ?? "") ?? [];
          const matches = headings.filter(
            (heading) =>
              title !== undefined &&
              (!marks || heading.level === marks.length) &&
              (heading.title === title || heading.title.startsWith(`${title} (`)),
          );
          expect(matches, `${source}: ${sectionRef}`).toHaveLength(1);
        }
      }
    }
  });

  test("no versioned provider model IDs or private machine paths appear in any touched v2 skill file", () => {
    // Arrange
    const operatorPath = path.join(skillsRoot, "role-operator/SKILL.md");
    const operatorSkill = readRepoFile(operatorPath);
    const additionalPublicPaths = [
      path.join(skillsRoot, "role-lead/references/ui-acceptance.md"),
      path.join(skillsRoot, "design-review/SKILL.md"),
      "docs/changelog/2026-12-01-v2-frontier-gating-and-lead-guardrails.md",
    ];

    // Act & Assert
    const versionedModelIdPattern = /\b(?:gpt|gemini)-\d|\bclaude-(?:[a-z]+-)?\d/i;
    const privatePathPattern = /\/Users\/|op:\/\//;
    for (const [label, content] of [
      ["practices-manage-agents/SKILL.md", manageAgents],
      ["delegation-examples.md", delegationExamples],
      ["role-lead/SKILL.md", roleLead],
      ["accepting-work.md", acceptingWork],
      ["working-with-reviewer.md", leadWorkingWithReviewer],
      ["role-reviewer/SKILL.md", roleReviewer],
      ["working-with-lead.md", reviewerWorkingWithLead],
      ["role-initiative-lead/SKILL.md", roleInitiativeLead],
      ...additionalPublicPaths.map((file) => [file, readRepoFile(file)] as const),
    ] as const) {
      expect(content, `${label} versioned model id`).not.toMatch(versionedModelIdPattern);
      expect(content, `${label} private path`).not.toMatch(privatePathPattern);
    }
    expect(operatorSkill, `${operatorPath} versioned model id`).not.toMatch(
      versionedModelIdPattern,
    );
  });
});
