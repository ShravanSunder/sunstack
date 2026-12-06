import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const readRepoFile = (relativePath: string): string =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const sliceSection = (markdown: string, heading: string): string => {
  const start = markdown.indexOf(heading);
  expect(start, `Missing section heading: ${heading}`).toBeGreaterThanOrEqual(0);
  const rest = markdown.slice(start + heading.length);
  const nextHeading = rest.search(/\n##+ /);
  return nextHeading === -1 ? rest : rest.slice(0, nextHeading);
};

const parseTableRows = (sectionText: string): string[][] => {
  const lines = sectionText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && line.endsWith("|"));
  return lines.slice(2).map((line) =>
    line
      .slice(1, -1)
      .split("|")
      .map((cell) => cell.trim()),
  );
};

const listMarkdownFiles = (dir: string): string[] => {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...listMarkdownFiles(fullPath));
    } else if (entry.endsWith(".md")) {
      results.push(fullPath);
    }
  }
  return results;
};

describe("sunstack-workflow-v2 0.18.0 frontier gating, anti-label-laundering, and cross-repo Lead guardrails (R1-R7)", () => {
  const manageAgents = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md",
  );
  const delegationExamples = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/delegation-examples.md",
  );
  const roleInitiativeLead = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md",
  );
  const roleLead = readRepoFile("plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md");
  const acceptingWork = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/accepting-work.md",
  );
  const uiAcceptance = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/role-lead/references/ui-acceptance.md",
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
  const designReview = readRepoFile(
    "plugins/sunstack-workflow-v2/skills/design-review/SKILL.md",
  );

  test("R1-R2: practices-manage-agents gates ask-first and unlisted models across Sidekicks and native tasks, separates model and lineage waiver scopes, and keeps 2-provider fresh-Sol example", () => {
    expect(manageAgents).toContain("Only models in the default role tables below are eligible without asking.");
    expect(manageAgents).toContain(
      "instead of substituting a subagent, same-lineage seat, or unlisted provider model",
    );
    expect(manageAgents).toContain(
      "Frontier is demanding judgment and grants no automatic eligibility to ask-first models.",
    );

    const askFirstSection = sliceSection(manageAgents, "### Ask-first models (owner must name)");
    expect(parseTableRows(askFirstSection)).toEqual([
      ["OpenAI Astra", "high, xhigh", "Owner must authorize by name"],
      ["Claude Fable", "high", "Owner must authorize by name"],
      ["Gemini Carbon", "high", "Owner must authorize by name"],
    ]);
    expect(askFirstSection).toContain(
      "This rule applies to both Sidekicks (cited in `Sidekick provenance`) and native tasks (recorded in the parent's trace).",
    );
    expect(askFirstSection).toContain(
      'A broad instruction like "use an AGY reviewer" or "don\'t use Neon" never authorizes an ask-first or unlisted model.',
    );
    expect(askFirstSection).toContain(
      '"The owner paused Neon and said use an AGY reviewer, so I picked another advertised model on that endpoint."',
    );

    expect(manageAgents).toContain(
      "naming a model never waives lineage, and waiving lineage never authorizes an ask-first or unlisted model",
    );
    expect(manageAgents).toContain(
      "confirming an allowed catalog model (or a cited `owner waiver` naming that model) and the required lineage (or a cited `owner waiver` for lineage)",
    );
    expect(manageAgents).toContain(
      "an ask-first or unlisted model without a cited `owner waiver` naming it, or a lineage mismatch without a cited `owner waiver` for lineage keeps acceptance and receipts open and causes delivery review admission to return `review-not-started`",
    );

    expect(delegationExamples).toContain("If the owner paused Gemini Neon");
    expect(delegationExamples).toContain("separate fresh OpenAI Sol Sidekick for review");
    expect(delegationExamples).toContain(
      "instead of falling back to an ask-first model such as Gemini Carbon or any unlisted model",
    );
  });

  test("R2: zero camelCase ownerWaiver remains anywhere in plugins/sunstack-workflow-v2/ markdown files", () => {
    const v2Root = path.join(repoRoot, "plugins/sunstack-workflow-v2");
    const markdownFiles = listMarkdownFiles(v2Root);
    expect(markdownFiles.length).toBeGreaterThan(10);
    for (const filePath of markdownFiles) {
      const content = readFileSync(filePath, "utf8");
      const rel = path.relative(repoRoot, filePath);
      expect(content, rel).not.toContain("ownerWaiver");
    }
  });

  test("R3: role-reviewer and role-lead ban post-hoc PR narrowing and relabeling during build or review", () => {
    expect(roleReviewer).toContain(
      "A bounded PR completes an approved slice only when the governing plan or an owner decision already named that slice before review.",
    );
    expect(roleReviewer).toContain(
      "Narrowing or relabeling a PR during build or review (such as adding a partial-slice label) is a scope change: it cannot close a missing-outcome finding and returns through the commissioner to the owner.",
    );
    expect(roleReviewer).toContain(
      '"the code is clean for what it does, so relabeling the PR as a partial slice closes the missing-obligation finding"',
    );

    expect(reviewerWorkingWithLead).toContain(
      "Narrowing or relabeling the PR or acceptance doc during a correction round never closes a missing-outcome finding; stop and return that scope change to your commissioner.",
    );
    expect(reviewerWorkingWithLead).toContain(
      "A correction changes meaning, scope (including relabeling or narrowing a PR to defer missing obligations), a contract or an owner decision.",
    );

    expect(leadWorkingWithReviewer).toContain(
      "A bounded PR completes an approved slice only when the governing plan or an owner decision already named that slice before review; continue the approved remainder rather than asking the owner to reapprove ordinary sequencing, and never narrow or relabel a PR during build or review to close missing obligations without an owner decision.",
    );
  });

  test("R4-R5: role-initiative-lead and role-reviewer enforce participating-repo coverage across gate/inputs/Completion, scoped release/enqueue checks, passing UI verdicts, provenance, and aligned unattended preflight", () => {
    // R4: Participating repositories across Initiative Lead + Reviewer body, inputs, and Completion
    expect(roleInitiativeLead).toContain(
      "list every repository and active workstream participating in the initiative and confirm each maps to deliverables in this `initiative.ts`",
    );
    expect(roleInitiativeLead).toContain(
      '"demistify initiative check exited 0 on this repo, so no workstream is orphaned"',
    );
    expect(roleInitiativeLead).toContain(
      "a participating repository or active workstream maps to no deliverable",
    );
    expect(roleReviewer).toContain(
      "that every repository and active workstream participating in the initiative maps to deliverables in `initiative.ts`",
    );
    expect(roleReviewer).toContain(
      "an unmapped participating repository or active workstream, orphan `core` deliverables",
    );
    expect(leadWorkingWithReviewer).toContain(
      "participating-repository coverage (each repository and active workstream mapped to deliverables)",
    );
    expect(reviewerWorkingWithLead).toContain(
      "participating-repository coverage showing each repository and active workstream mapped to deliverables",
    );

    // R5: Scoped assertions on the release-gate bullet itself (catches removal of any of the 4 items)
    const releaseBullet = roleInitiativeLead
      .split("\n")
      .find((line) => line.includes("**Owner-authorized merge, enqueue, deploy, or release check:**"));
    expect(releaseBullet, "Missing Owner-authorized merge, enqueue, deploy, or release check bullet").toBeDefined();
    expect(releaseBullet).toContain("PR merge, enqueue, deploy, or external release/publish");
    expect(releaseBullet).toContain("an explicit owner grant names this exact target and action");
    expect(releaseBullet).toContain(
      "a merge or enqueue grant never implies a deploy, release, or publish",
    );
    expect(releaseBullet).toContain(
      "every deferred item matches a pre-existing approved slice in the governing plan or an owner decision (reject any PR narrowed or relabeled during build or review unless an owner decision authorized that narrowing)",
    );
    expect(releaseBullet).toContain(
      "the Milestone Lead's recorded UI working and quality verdicts both pass for the current commit (or cite an owner decision explicitly authorizing the action with the recorded limit)",
    );
    expect(releaseBullet).toContain(
      "inspected `Sidekick provenance` confirms allowed catalog models (or a cited `owner waiver` naming each model) and valid lineages (or a cited `owner waiver` for lineage)",
    );
    expect(releaseBullet).toContain(
      '"CI is green, review passed, and the owner approved deploying an earlier PR, so I can merge and deploy this one too."',
    );

    // R5: Scoped Methods lines enforce exact owner grant, enqueue prerequisite, and full return clause
    const releaseMethodLine = roleInitiativeLead
      .split("\n")
      .find((line) =>
        line.includes(
          "IF executing or clearing an owner-authorized PR merge, enqueue, deploy, or external release/publish",
        ),
      );
    expect(releaseMethodLine, "Missing release-gate Methods line").toBeDefined();
    expect(releaseMethodLine).toContain("MUST load `sunstack-dev:principle-verify-before-accepting`");
    expect(releaseMethodLine).toContain("the exact owner grant naming this target and action");
    expect(releaseMethodLine).toContain(
      "every deferred item matched to a pre-existing approved slice or owner decision",
    );
    expect(releaseMethodLine).toContain(
      "Milestone Lead's recorded passing UI working and quality verdicts for the current commit on UI PRs (or the owner decision authorizing the recorded limit)",
    );
    expect(releaseMethodLine).toContain(
      "inspected `Sidekick provenance` confirming allowed catalog models (or a cited `owner waiver` naming each model) and valid lineages (or a cited `owner waiver` for lineage)",
    );

    expect(roleInitiativeLead).toContain(
      "IF the action is a PR merge or enqueue and that release check passed, load `sunstack-dev:practices-wrapup`",
    );
    expect(roleInitiativeLead).toContain(
      "an owner-authorized PR merge, enqueue, deploy, or release proceeded without verifying its exact owner grant, approved-slice deferrals, passing Milestone Lead UI verdicts (or owner limit decision) on UI PRs, and inspected `Sidekick provenance`",
    );
    expect(roleInitiativeLead).toContain(
      "IF the owner is stepping away or starting an overnight or AFK run, load `sunstack-dev:practices-preflight` at its unattended gate",
    );
    expect(roleInitiativeLead).toContain(
      "an unattended or overnight run started without `unattended-ready` from `sunstack-dev:practices-preflight` or with an `unattended-gaps` gap neither resolved nor parked under Waiting on owner",
    );
  });

  test("R6: role-lead refreshes references post-compaction, spells out the 4-phase design chain with stop conditions, anchors mechanical edits in Completion, cross-wires ./ui-acceptance.md, and enforces render-edit frame freshness and named visual-reference parity", () => {
    expect(roleLead).toContain(
      "a practice or reference loaded in full since the last context compaction counts",
    );
    expect(roleLead).toContain(
      "IF requirements or owner meaning are unwritten, load `sunstack-dev:discuss-pathfinding` and return the settled meaning before authoring specifications.",
    );
    expect(roleLead).toContain(
      "IF a project needs its design, load `../design-specification/SKILL.md`, `../design-program/SKILL.md`, `../design-verification/SKILL.md`, and `../design-review/SKILL.md` in order",
    );
    expect(roleLead).toContain(
      "advancing to the next phase only when the current phase returns its forward route rather than stopping (such as `deferred` at Specification or a gap returning to an earlier phase)",
    );
    expect(roleLead).toContain(
      "the Lead directly made product code edits or prescribed mechanical edits (file copies, version bumps, or routine PR mechanics) instead of commissioning an Implementer or Operator",
    );

    expect(acceptingWork).toContain(
      "IF the deliverable includes a UI or visual claim, load `./ui-acceptance.md` and return how each deciding frame was judged, every missing cell, and the working and quality verdicts separately.",
    );

    expect(uiAcceptance).toContain(
      "any visual reference named by the governing spec or an owner decision (prototype, demo, mock, wireframe, or reference screenshot)",
    );
    expect(uiAcceptance).toContain(
      "Require frames captured after the last edit that can change what renders; frames taken before an edit that can change what renders are stale, count as missing cells (keeping quality UNKNOWN), and block UI readiness.",
    );
    expect(uiAcceptance).toContain(
      "structural match against any visual reference named by the governing spec or an owner decision",
    );
    expect(uiAcceptance).toContain(
      "frames are stale from before the last edit that can change what renders",
    );
    expect(uiAcceptance).toContain(
      "a readable reskin of legacy UI misses a visual reference named by the governing spec or an owner decision",
    );
    expect(uiAcceptance).toContain(
      '"working tests pass and the dark reskin looks readable, so UI quality passes even though it does not match the approved prototype"',
    );
  });

  test("R7 + Reviewer model check: design-review, role-reviewer, and working-with-reviewer verify both lineage and allowed catalog model (with separate waiver scopes)", () => {
    expect(designReview).toContain(
      "MUST load `../practices-manage-agents/SKILL.md` (`Independent review` and `Ask-first models`) and return the commissioned or resumed persistent 🔎 Reviewer Sidekick session, its lineage check against the design author (or a cited `owner waiver` for lineage), and confirmation that it runs an allowed catalog model (or a cited `owner waiver` naming that model).",
    );
    expect(roleReviewer).toContain(
      "confirm your own Sidekick identity, allowed catalog model (or a cited `owner waiver` naming it), and lineage rule",
    );
    expect(leadWorkingWithReviewer).toContain(
      "confirm both the lineage rule (or a cited `owner waiver` for lineage) and an allowed catalog model (or a cited `owner waiver` naming that model)",
    );
  });

  test("public-safety: zero versioned model IDs or private machine paths in any 0.18.0 touched skill or changelog file", () => {
    const versionedModelIdPattern = /\b(?:gpt|gemini)-\d|\bclaude-(?:[a-z]+-)?\d/i;
    const privatePathPattern = /\/Users\/|op:\/\//;
    for (const [label, content] of [
      ["practices-manage-agents/SKILL.md", manageAgents],
      ["delegation-examples.md", delegationExamples],
      ["role-initiative-lead/SKILL.md", roleInitiativeLead],
      ["role-lead/SKILL.md", roleLead],
      ["accepting-work.md", acceptingWork],
      ["ui-acceptance.md", uiAcceptance],
      ["working-with-reviewer.md", leadWorkingWithReviewer],
      ["role-reviewer/SKILL.md", roleReviewer],
      ["working-with-lead.md", reviewerWorkingWithLead],
      ["design-review/SKILL.md", designReview],
      [
        "changelog",
        readRepoFile("docs/changelog/2026-12-01-v2-frontier-gating-and-lead-guardrails.md"),
      ],
    ] as const) {
      expect(content, `${label} versioned model id`).not.toMatch(versionedModelIdPattern);
      expect(content, `${label} private path`).not.toMatch(privatePathPattern);
    }
  });
});
