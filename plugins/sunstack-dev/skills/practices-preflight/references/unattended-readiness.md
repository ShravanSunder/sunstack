# Unattended Readiness Gate

This reference owns the five-step unattended and overnight departure check before autonomous work starts.

Expected inputs: the planned unattended work queue (including any in-flight PRs), the paths and commands it will run, scheduled wakes, and assigned helper briefs.

## Five checks

1. **Read back the order and morning done-bar.** State in five lines or fewer the exact work order, what done looks like when the owner returns, and which actions stay out of scope (such as merges, production/external deploys, or cache refreshes; non-production staging deploys and staging verification remain in scope unless blocked by access or a one-way door).
2. **Push back on colliding instructions.** Check the queue for contradictory priorities, overlapping write scopes, or unresolved one-way doors. Name any collision plainly before starting; resolve it now or park the colliding lane.
3. **Audit every planned command for prompt risk.** Verify every target path sits inside allowed roots and no command can block on an interactive prompt (biometric prompts, interactive passphrases, confirmation dialogs, or out-of-directory copies). Park any genuinely prompt-risk lane under Waiting on owner rather than running it unattended.
   - **Use declared non-interactive routes before parking:** before parking a commit, push, or PR step, check host or repo instructions and `git remote -v` for a non-interactive path (such as unsigned commits, a configured non-interactive signing key, or HTTPS/non-interactive push transport). Park under Waiting on owner only steps that genuinely have no non-interactive path.
   - Excuse to catch: *"the recurring wake will unstick it if a command prompts."* A scheduled wake cannot interrupt a tool call waiting on an interactive prompt.
4. **Verify bounded wakes and helper finish notices.** Confirm every recurring wake carries an explicit expiry or iteration limit, and verify every helper brief instructs the helper to send an explicit completion message as its final step (and place bulky logs or diffs in a linked file).
5. **Verify the `Merge -> Next-Lane` Trigger Table.** For every in-flight PR (or queued merge) in the unattended work queue, record an explicit post-merge disposition row `<In-Flight PR> -> <Shared-Surface Lock Release + Next Unblocked Lane & Responsible Executor/Lead, or No Downstream Work / Remaining Prerequisites>` (naming a Milestone Lead in milestone-based initiatives, or the responsible executor/Lead in standalone or non-milestone work). When no PRs are in flight, explicitly record `in-flight PRs: none`. Missing or ambiguous post-merge routing — or leaving an authorized, unblocked downstream lane unassigned — is an `unattended-gaps` item that must be resolved before starting the unattended run.

## Return

`unattended-ready` (carrying the read-back, collision check, prompt-risk audit, wake expiry, helper finish-message check, and merge-trigger table) or `unattended-gaps` (naming each unresolved gap and each parked lane under Waiting on owner).

## Complete when

All five checks have an observed result, zero prompt-risk commands remain in the active unattended queue, every in-flight PR carries a resolved post-merge disposition (or `in-flight PRs: none`), and `unattended-ready` or `unattended-gaps` is returned to `practices-preflight`.
