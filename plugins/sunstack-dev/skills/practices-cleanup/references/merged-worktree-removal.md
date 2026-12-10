# Merged Worktree Removal

This reference owns removing one merged worktree that your task created.

Expected inputs: the worktree path, the repository's main checkout path, the PR and its GitHub repository, and the caller's merge evidence when it has some.

Return: `removed`, with the branch outcome and where the `tmp/` evidence went; or `held`, with the blocker and what shows it.

Complete when every step below passed and the removal was checked, or the first step that failed is named as the blocker.

Use the owner's tools: the Agent Studio worktree helper, with `git worktree remove` and then `wt` as backups. Learn each tool's syntax from its own help. Act from outside the worktree, such as from the main checkout.

## 1. Confirm the merge and that the work is done

Before acting on a merge, MUST load `../../principle-verify-before-accepting/SKILL.md` and return the PR's state read from GitHub after the merge, with its merged head matched to this worktree's current HEAD. The caller's evidence counts when it was read that way; a receipt from before the merge or a matching branch name describes a different moment or commit, so read it again. A different HEAD is a hold until you account for every commit between the two.

Then confirm the assignment is finished and nothing uses the tree: no build, test, server or debugger started from it, no open pane on it, and no other session's commission names it.

## 2. Inventory before removing

Note the tree's size and the volume's free space. Without fetching, read the helper's own report on the worktree (working changes, `tmp/` evidence, blockers and readiness) and a preview of this exact removal. A blocker in either is a hold until you resolve its cause. A clean preview knows nothing about whether the work is finished or what runs from the tree; step 1 settles those.

Then classify the files:

- A tracked, staged or conflicted change is a hold. It is work the PR doesn't have.
- Each untracked file is disposable (generated output, scratch whose result is recorded) or kept. Move each kept file to its home now.
- Ignored files disappear with the directory, and ignored only means Git skips them. A local env file, a captured binary or a proof receipt can be ignored, so classify every ignored file that isn't build output.
- Commits missing from the remotes are accounted for when HEAD equals the merged head, because the PR holds them even after a squash merge or a deleted remote branch. Otherwise hold.

Most of `tmp/` is disposable. Keep is the exception: only classified receipts and reports (`.md`, `.json`, `.log`, screenshots) that are not already in a durable home. Copy those few files to that home now. Leave build output and scratch in `tmp/` (`target/`, `node_modules/`, `pnpm-home/`, `.pnpm-store/`, WASM and other binaries). Do not copy `tmp/` into the main checkout. `--archive-to-main` copies that tree unfiltered and is not the default; use it or `--archive-to FOLDER` only when the owner explicitly grants that archive for this removal. Dropping `tmp/` while kept evidence is unclassified needs the owner's yes.

## 3. Remove and check

Remove the worktree with the helper. The default is to discard remaining `tmp/` with the tree (`--discard-tmp` when the helper requires an explicit discard), not `--archive-to-main`. Forcing past working changes discards them, so it needs the complete inventory every time: nothing tracked, staged or conflicted, and every untracked file classified disposable. A clean preview or a merged PR doesn't stand in for it. Never force the deletion of a branch that still has contribution; post-merge cleanup never needs it.

Check each effect on its own: the directory is gone, Git no longer lists the worktree, the helper's result names what happened to the branch, each kept receipt is at its durable home, remaining `tmp/` was discarded rather than copied under the main checkout's `tmp/` unless the owner granted an archive, and the free space came back.

## 4. When the helper fails

A refusal names a blocker, such as a dirty tree, unclassified `tmp/` evidence or a Git lock. Resolve that blocker and rerun the helper. IF the helper errors partway through, the state is unknown: before running anything else, MUST load `../../principle-design-for-failure/SKILL.md` and return what it left (whether the directory is there, whether Git still lists it, whether kept receipts reached their durable home) and, from that, whether to rerun or finish by hand.

On 2026-10-06 the helper's `--archive-to-main` copy failed with `archiveFailed (partialCopy)` on a stale named pipe in `tmp/`. The default path no longer archives: kept receipts are copied in step 2, and the removal discards the rest of `tmp/`. Switching to a forced `git worktree remove` before those receipts are copied would still discard the only copy of proof.

A failed or uncertain helper result is never permission to skip preservation with a backup. Use the backups only when the helper is missing or keeps failing after you have checked its state, with steps 1 and 2 passed and the `tmp/` evidence copied to its home yourself, since neither backup archives it. `git worktree remove` removes only a clean worktree. A backup runs in the foreground, keeps the branch, runs no hooks and ends no process. Forcing one past working changes needs the same complete inventory, and overriding a lock needs the owner.
