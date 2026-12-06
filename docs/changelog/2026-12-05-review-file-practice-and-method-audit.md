# 2026-12-06 Add `practices-review-maintenance` and `audit-verification-and-review`

- **Plugin:** `sunstack-dev` `3.15.0` -> `3.16.0` (51 skills). `sunstack-workflow-v2` stays at `0.18.0`.
- **Added:** `practices-review-maintenance` writes a repository's first review file from its adopted sources and real past misses, and keeps one true; it returns the file as a draft until someone else has applied it to a real change. `audit-verification-and-review` reads a repository's review rubric and verification skills at one pinned commit and reports stale claims and broken properties; it edits and executes nothing.
- **Changed:** `practices-verification-maintenance/references/project-skill-layout.md` gains a section on checking a finished skill by reading. Held: the Reviewer role reading its rules from a commit a change cannot alter, which waits on owner decisions.
- **Validated (static):** `sunstack lint` on the three changed skill folders (0 errors, 0 warnings; 4 unsure pieces, read and kept), `pnpm --dir tests/skills test` and `typecheck`, `claude plugin validate .`.
- **Not evaluated:** agent behavior with the new wording. Installed caches were not refreshed.
- **Detail:** [references/2026-12-06-review-file-practice-and-method-audit.md](references/2026-12-06-review-file-practice-and-method-audit.md).
