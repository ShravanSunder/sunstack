# Unattended Readiness Gate

This reference owns the four-step unattended and overnight departure check before autonomous work starts.

Expected inputs: the planned unattended work queue, the paths and commands it will run, scheduled wakes, and assigned helper briefs.

## Four checks

1. **Read back the order and morning done-bar.** State in five lines or fewer the exact work order, what done looks like when the owner returns, and which actions stay out of scope (such as merges, deploys, or cache refreshes).
2. **Push back on colliding instructions.** Check the queue for contradictory priorities, overlapping write scopes, or unresolved one-way doors. Name any collision plainly before starting; resolve it now or park the colliding lane.
3. **Audit every planned command for prompt risk.** Verify every target path sits inside allowed roots and no command can block on an interactive prompt (for example, OS biometric prompts such as macOS Touch ID, interactive SSH passphrases, interactive confirmation dialogs, or out-of-directory copies). Park any genuinely prompt-risk lane under Waiting on owner rather than running it unattended.
   - **Commits and PR creation are never parked on commit signing:** when unattended/AFK or when Touch ID / `op-ssh-sign` fails, commit unsigned with `git -c commit.gpgsign=false commit` (`--no-gpg-sign`, never `--no-verify`) and open PRs normally. When the owner explicitly states a repo forbids unsigned commits, sign with the configured non-interactive agent signing key if available, and park only that repo's commit step when no non-interactive signing key is configured (branch-protection required signatures block **merge**, not PR creation).
   - **Check push transport (`git remote -v`):** confirm `git push` uses a non-interactive route (such as HTTPS via `gh` credential helper or a non-interactive agent SSH key) rather than an interactive 1Password Touch ID SSH prompt; if the remote is interactive-only and cannot be pushed non-interactively, park only the push/PR-open step under Waiting on owner.
   - Excuse to catch: *"the recurring wake will unstick it if a command prompts."* A scheduled wake cannot interrupt a tool call waiting on an interactive prompt.
4. **Verify bounded wakes and helper finish notices.** Confirm every recurring wake carries an explicit expiry or iteration limit, and verify every helper brief instructs the helper to send an explicit completion message as its final step (and place bulky logs or diffs in a linked file).

## Return

`unattended-ready` (carrying the read-back, collision check, prompt-risk audit, wake expiry, and helper finish-message check) or `unattended-gaps` (naming each unresolved gap and each parked lane under Waiting on owner).

## Complete when

All four checks have an observed result, zero prompt-risk commands remain in the active unattended queue, and `unattended-ready` or `unattended-gaps` is returned to `practices-preflight`.
