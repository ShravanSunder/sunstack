# Detail: `practices-review-maintenance` and `audit-verification-and-review` (6 December 2026)

Longer record for [the changelog entry](../2026-12-05-review-file-practice-and-method-audit.md).

- **Plugin:** `sunstack-dev` `3.15.0` -> `3.16.0` (51 maintained skills). `sunstack-workflow-v2` is unchanged at `0.18.0`; the base floor it states stays 3.15.0.
- **Added:** `plugins/sunstack-dev/skills/practices-review-maintenance/` (`SKILL.md`, `references/review-file-shape.md`, `references/past-misses.md`, `references/review-file-upkeep.md`, `agents/openai.yaml`); `plugins/sunstack-dev/skills/audit-verification-and-review/` (`SKILL.md`, `references/stale-claims.md`, `agents/openai.yaml`); `tests/skills/lib/contracts/audit-standard-sections-contract.test.ts`.
- **Updated:** `practices-verification-maintenance/references/project-skill-layout.md` (one new section, "Checking a finished skill by reading"), plugin READMEs, `docs/architecture/skill-system.md`, and the Claude, Codex and Cursor plugin and marketplace manifests for `sunstack-dev`.
- **Behavior change:**
  - `practices-review-maintenance` writes a repository's first review file from its adopted sources and real past misses, and keeps one true. It sets misses aside before drafting, replays the draft against them and says which the writer had already seen, admits a rule from history only on two misses from different changes that one rule would have caught, and returns the file as a draft until someone else has applied it to a real change.
  - It supplies no rule for which commit a repository's review rules are read at: the file states the repository's own adopted rule or names the gap. It creates no host link to a review skill.
  - `audit-verification-and-review` reads a repository's review rubric and verification skills at one pinned commit, checks each against the standard its own practice keeps and against the code, and reports stale claims, broken properties, candidates and what only a run could show. It edits nothing and executes nothing the repository owns.
  - The verification layout reference says, for a reader who is not writing, which of its sections describe a finished skill and how the Claude path's four states show in a Git tree.
- **Held, not in this release:** the Reviewer role reading its rules from a commit a change cannot alter. It waits on two owner decisions; see `docs/wip/skills-authoring/2026-12-05-reviewer-trusted-rubric/held-proposal.md`.
- **Validation (static):** `sunstack lint` on the three changed skill folders (0 errors, 0 warnings, 4 unsure pieces, read and kept; two are in unchanged lines); `pnpm --dir tests/skills test` (45/45 files, 418 passed | 2 skipped) and `typecheck`; `claude plugin validate .` (passed).
- **Proof posture:** drafted from user intent; behavior not yet evaluated. The planned agent tasks and trigger trials have not been run.
- **Platform & refresh status:** installed caches were not refreshed. A refresh is a separate release step that needs its own authorization and is not evidence for this change.
