# Unattended Readiness Gate

This reference owns the four-step unattended and overnight departure check before autonomous work starts.

Expected inputs: the planned unattended work queue, the paths and commands it will run, scheduled wakes, and assigned helper briefs.

## Four checks

1. **Read back the order and morning done-bar.** State in five lines or fewer the exact work order, what done looks like when the owner returns, and which actions stay out of scope (such as merges, deploys, or cache refreshes).
2. **Push back on colliding instructions.** Check the queue for contradictory priorities and unresolved one-way doors. Name any collision plainly before starting; resolve it now or park the colliding lane. Two pieces that change the same part are no collision: agree before the owner leaves who changes that part, and let both go on.
3. **Audit every planned command for prompt risk.** Verify every target path sits inside allowed roots and no command can block on an interactive prompt (biometric prompts, interactive passphrases, confirmation dialogs, or out-of-directory copies). Park any genuinely prompt-risk lane under Waiting on owner rather than running it unattended.
   - **Use declared non-interactive routes before parking:** before parking a commit, push, or PR step, check host or repo instructions and `git remote -v` for a non-interactive path (such as unsigned commits, a configured non-interactive signing key, or HTTPS/non-interactive push transport). Park under Waiting on owner only steps that genuinely have no non-interactive path.
   - Excuse to catch: *"the recurring wake will unstick it if a command prompts."* A scheduled wake cannot interrupt a tool call waiting on an interactive prompt.
4. **Verify bounded wakes and helper finish notices.** Confirm every recurring wake carries an explicit expiry or iteration limit, and verify every helper brief instructs the helper to send an explicit completion message as its final step (and place bulky logs or diffs in a linked file).

## Return

`unattended-ready` (carrying the read-back, collision check, prompt-risk audit, wake expiry, and helper finish-message check) or `unattended-gaps` (naming each unresolved gap and each parked lane under Waiting on owner).

## Complete when

All four checks have an observed result, zero prompt-risk commands remain in the active unattended queue, and `unattended-ready` or `unattended-gaps` is returned to `practices-preflight`.
