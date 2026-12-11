# 2026-12-10 Discard worktree tmp by default; no untitled host default

- **Plugins:** `sunstack-dev` `3.20.0 -> 3.21.0`, `sunstack-workflow-v2` `0.24.0 -> 0.25.0`, `agentstudio` `0.3.0 -> 0.3.1`
- **Skills:** `sunstack-dev:practices-cleanup`, `sunstack-dev:practices-delegation` (native providers included), `sunstack-dev:practices-wrapup`, `agentstudio` worktrees. Frozen `sunstack-workflow-v1` not edited.
- **Change:** Merged-worktree cleanup classifies `tmp/` as usual, moves kept files to their durable home, and discards the rest (`--discard-tmp` when the helper requires it). `--archive-to-main` and `--archive-to FOLDER` are owner-granted only. Without an agent-management practice, do not use the untitled host default; report that no catalog applied. Plugin READMEs state what the plugin is and how to install it; versions stay in manifests and this changelog.
- **Validation:** `pnpm --dir tests/skills typecheck` (0 errors), wrapup and v2-cruft contract tests pass, `claude plugin validate .` (passed), `sunstack lint --check` with CLI 0.25.0 (exit 0), `git diff --check` (clean).
- **Platform / refresh:** Refresh Claude Code, Codex, and Cursor plugin caches after merge.
