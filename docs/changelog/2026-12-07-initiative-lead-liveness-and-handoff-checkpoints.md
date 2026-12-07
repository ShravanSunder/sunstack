# 2026-12-07 Initiative Lead Liveness Check and Handoff Admission Checkpoints

- **Plugins:** `sunstack-workflow-v2` `0.22.0 -> 0.23.0`
- **Change:** Added a 4-field active-lane liveness and unblock check (last effective action, outstanding Router operation to catch `routerQueued` stalls, next authorized step, exact blocker; release cleared work and cancel empty polling wakes) to `role-initiative-lead`, and added onboarding/handback Router admission verification plus a named on-disk checkpoint file path pairing to `role-initiative-lead` and `role-lead/references/working-with-initiative-lead.md`.
- **Validation:** `pnpm --dir tests/skills typecheck` (0 errors), `claude plugin validate .` (passed), `sunstack lint --check` (exit 0), and `git diff --check` (clean).
- **Platform / refresh:** Stacked on PR `#273` (`feat/skill-audit-fixes`); refresh Claude Code, Codex, and Antigravity caches after merge.
