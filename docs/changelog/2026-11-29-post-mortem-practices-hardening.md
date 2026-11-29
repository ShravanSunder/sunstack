# 2026-11-29 Post-mortem practices and Lead hardening

- **Plugins:** `sunstack-dev` `3.12.0 -> 3.13.0`; `sunstack-workflow-v2` `0.14.0 -> 0.15.0`
- **Affected:** `practices-preflight` (+ `references/unattended-readiness.md`), `discuss-clarify-mental-models`, `practices-show-me-your-work` (+ `references/stop-treatments.md`), `practices-delegation`, `practices-collaboration/references/waiting-and-listening.md`, `practices-cleanup`, `practices-retrospective`, `role-lead`, manifests, marketplace manifests, and plugin READMEs.
- **Behavior:**
  - `practices-preflight` adds Step 5 and `references/unattended-readiness.md` (read-back, collision pushback, prompt-risk audit, bounded wake expiry, helper finish-notice check); `role-lead` calls it before overnight or AFK runs and delegates routine mechanical work to an Operator or bounded helper.
  - `discuss-clarify-mental-models` adds owner-frustration and agent-reversal drift signals, a Turn-1 Hot-Turn Candid Reset fast path (3 plain bullets before drawing), and a read-only 3rd-recurrence session-rotation route.
  - `practices-show-me-your-work` separates durable trails from local compaction diaries and scrubs raw profane/typo-heavy owner quotes in `stop-treatments.md`.
  - `practices-delegation` requires explicit helper completion messages and linked files for bulky logs; `practices-collaboration` requires explicit wake expiry and notes wakes cannot interrupt stalled prompts; `practices-cleanup` adds bounded session-owned wake and ephemeral preview-server cleanup; `practices-retrospective` labels self-reported accounts non-independent.
- **Validation:** `sunstack lint` (0 errors, 0 warnings; 0 uncertain on changed lines), `claude plugin validate .` (exit 0), fresh-session 2-prompt trigger trials for Runs 1/2/6 (6/6 pass), and independent implementation review including Claude Opus 5.5 high (Round 2 `PASS` / `great` / `PR-ready candidate`, 0 open findings); behavioral pressure testing waived by owner.
- **Refresh/reinstall:** Pending post-merge plugin cache refresh (not run before PR merge).
