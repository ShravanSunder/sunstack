---
name: practices-cleanup
description: "Use when a slice, milestone, PR, investigation or session ends, a merged worktree remains, or disk runs low, to clear task residue, wakes or preview servers. Not for archiving docs or PR state."
---

# Practices: Cleanup

Remove only what your own task created, once nothing needs it, with its evidence kept. The target is bulk (build output, large logs, task temp folders, finished worktrees) plus session-owned obsolete wakes and ephemeral preview servers or headless browsers when a session retires. Small Markdown, plans and specs stay.

Size, age, a folder name such as `tmp`, and a merged PR each tell you where to look. None of them makes a deletion safe. A path is safe to remove when all four checks hold:

1. Exact and yours: one canonical absolute path that the trace, the commission or your own command shows this task created. Never a glob, a root folder, a symlink, a shared cache or another agent's checkout.
2. Rebuildable or finished with: a command recreates it, or the work it served is done.
3. Unused: no running build, test, server, debugger, executable or other session uses it.
4. Evidence kept: any failure excerpt, receipt or proof inside it is already copied where the work keeps evidence.

An unknown on any check means hold the path and report it: holding costs disk, while a wrong deletion can cost the only copy of proof or someone's running build.

Before stopping a session-owned ephemeral preview server or headless browser, or cancelling a wake, all four checks must hold:

1. Exact and yours: the exact PID, port, and command, or exact wake ID, traces to this session's own commands or trace.
2. Unused: confirmed unused by any other active session.
3. Evidence kept: any screenshots, logs, or receipts needed for proof are already saved.
4. Bounded scope: never run as part of a worktree removal, and never cancel an owner-requested standing reminder.

## When to run

- At slice and PR boundaries, inspect with `du -sh` and `df -h`. Size is a trigger, never permission.
- At milestone end, at PR-ready, or when free disk is low, clean your bulky build output.
- At investigation close, remove large logs once the proving excerpt is kept.
- When your own worktree's PR has merged, remove the worktree.
- When retiring a session or closing a lane, cancel session-owned obsolete wakes and stop ephemeral local preview servers or headless browsers this session started.

Don't clean after every proof. Cleaning `target/` after each proof once forced a full rebuild every time, at a machine load near 300.

## Prefer the project's own clean task

Look for a cleanup policy in the repository's AGENTS.md and task runner first; a project task knows its own locks and what to keep. When it refuses, for example because a build holds a lock, honor the refusal, and never swap the task for a blanket delete of what it guards.

## The allow list

These run without asking once the applicable four checks hold (path rows: the path checks; process and wake rows: the process/wake checks). Each path variable is an exact absolute path you inspected.

| Command | Also needs |
|---|---|
| `du -sh "$owned_target" "$owned_build" "$owned_task_temp"` and `df -h "$repo"` | Nothing; read-only. |
| `cargo clean --manifest-path "$repo/Cargo.toml" --workspace --profile dev --target-dir "$owned_target" --dry-run`, then the same command without `--dry-run` | No open executable from that target, and a preview that removes only what you meant. |
| `rm -f -- "$owned_log"` | Its writer closed; no credentials inside. |
| `rm -rf -- "$owned_task_temp"` | A folder this agent created under `/private/tmp` or `$TMPDIR`, with every file in it this task's. |
| `rm -rf -- "$owned_output"` | A generated `node_modules`, `dist`, test-results or experiment build folder that its command and lockfile recreate. |
| merged worktree removal | `references/merged-worktree-removal.md`. |
| `kill <session_owned_pid>` | Ephemeral local preview server or headless browser started by this session; all four process/wake ownership checks hold (exact PID/port traced to this session, unused by other sessions, evidence kept, never during worktree removal). |
| collaboration tool wake-cancel call for `<session_owned_wake_id>` | Obsolete wake scheduled by this session; all four process/wake ownership checks hold, and never an owner-requested standing reminder. |

## Never without asking

Ask the owner first unless they gave an equally explicit grant for that exact action:

- `rm -rf /private/tmp`, `rm -rf "$TMPDIR"`, or deleting by age (`find ... -mtime ...`);
- shared caches: `rm -rf "$HOME/.cargo"`, broad `DerivedData` deletion, `pnpm store prune`;
- repository-wide sweeps: pruning every worktree, `git clean -fdx`, blanket force removal, force-deleting a branch that still has contribution;
- removing a worktree while its `tmp/` still holds unclassified kept evidence (receipts, reports, screenshots) that has not been copied to its durable home;
- `--archive-to-main`, or copying a worktree's `tmp/` into the main checkout, unless the owner explicitly granted that archive for this removal;
- killing unrelated builds or shared services, ending processes as part of a worktree removal, cancelling owner-requested standing reminders, or deleting a stale lock to force progress;
- runtime databases, accounts, credentials, source experiments, unmerged or unpushed work, another agent's checkout, or the only copy of proof.

## Main path

1. List each candidate your task created, from the trace, the commission and your own commands, with its `du -sh` size, and take `df -h`. Completion: each candidate has a path, a size and the step that created it.
2. Before removing a candidate, MUST load `../principle-read-ground-truth-first/SKILL.md` and return what it holds, any process or session using it, and the project's policy for it, because a name like `target` or `tmp` only says what the folder was meant for. Copy evidence out. Completion: each candidate is marked remove, with its command, or hold, with the check that failed.
3. Remove with the project's clean task, or else the allow-list command exactly as written. IF a candidate is a worktree whose PR has merged, load `references/merged-worktree-removal.md` and return the worktree removed, with its branch outcome and where its `tmp/` evidence went, or held, with its blocker. Ask the owner about anything outside the allow list, naming the path, its size and what would make it safe. Completion: each candidate marked remove is gone through the project's clean task, an allow-list command exactly as written, or an action the owner granted explicitly for that exact path, or is held with the clean task's refusal, the allow-list condition it failed, or the observed failure or denial of the command it ran and what of the path remains; each merged worktree is removed with its branch outcome and where its `tmp/` evidence went, or held with its blocker; each candidate outside the allow list without that grant was asked about and is still in place; each candidate marked hold is untouched.
4. Confirm each removed path is gone and take `df -h` again. Report the change in free space from `df`; a sum of `du` sizes overstates it, because nested folders overlap and APFS clones share blocks. Completion: each path step 3 removed is confirmed absent, a path still present is reported as not removed, and the free-space change comes from the two `df -h` readings.
5. IF retiring a session or closing a lane, list session-owned wakes and ephemeral preview servers or headless browsers from the trace and your own commands, verify all four process/wake ownership checks, stop each verified process with `kill <session_owned_pid>` and cancel each verified wake with the collaboration tool's wake-cancel call for that exact ID, confirm each is gone, and hold and report any shared or unverified process or wake. Completion: each verified session-owned wake or ephemeral preview process is confirmed cancelled or stopped, or held with the check it failed; when not retiring a session or lane, skipped.

## Return

Each candidate removed, with its command (for a worktree, the branch outcome and where `tmp/` went) and the free space after; when retiring a session or closing a lane, each session-owned wake cancelled or ephemeral preview process stopped; any path, wake, or process held, with the check that failed; and any question for the owner.

## Worked example: 54 GiB in a merged worktree

On 2026-09-26 an agent found the Mac down to 14 GiB free, mostly from 54 GiB of Rust build output in `target/` inside one of its own worktrees whose PR had already merged. `cargo clean` brought free space back to 72 GiB.

Under this practice the merge is the trigger and the checks still run: fresh merge evidence, the worktree is this task's, nothing runs from `target/`, evidence is out of `tmp/`. Then the reference removes the whole worktree, `target/` with it. The consumer check can change the answer: on 2026-10-05, in another merged tree, two executables built from its `target/` were still running, so a full clean would have broken them; a package-scoped clean freed 31.9 GiB instead.

## Completion

Not done while a candidate has no remove-or-hold decision, a removal skipped a check, a command outside the allow list ran without the owner's yes, the reported free space comes from `du`, or a verified session-owned wake or ephemeral preview process was left running at session or lane retirement.
