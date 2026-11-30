# 2026-11-29 Post-mortem practices and Lead hardening

- **Plugins:** `sunstack-dev` `3.12.0 -> 3.13.0`; `sunstack-workflow-v2` `0.15.0 -> 0.16.0`
- **Affected:** `practices-preflight` (+ `references/unattended-readiness.md`), `discuss-clarify-mental-models`, `practices-show-me-your-work` (+ `references/stop-treatments.md`), `practices-delegation`, `practices-collaboration/references/waiting-and-listening.md`, `practices-cleanup`, `practices-retrospective`, `role-lead`, manifests, marketplace manifests, and plugin READMEs.
- **Behavior:**
  - `practices-preflight` adds Step 5 and `references/unattended-readiness.md` (read-back, collision pushback, prompt-risk audit, bounded wake expiry, helper finish-notice check); `role-lead` calls it before overnight or AFK runs and delegates routine mechanical work to an Operator or bounded helper.
  - `discuss-clarify-mental-models` adds frustration/reversal drift signals, Turn-1 `Step 0 (Hot-turn candid reset)` (3 plain bullets before drawing, clean close when no structural split remains), and a read-only 3rd-recurrence session-rotation route.
  - `practices-show-me-your-work` separates durable trails from local compaction diaries and scrubs raw profane/typo-heavy quotes in `stop-treatments.md`; `practices-delegation` requires explicit helper finish messages and linked files for bulky logs; `practices-collaboration` requires explicit wake expiry and notes wakes cannot interrupt stalled prompts; `practices-cleanup` adds bounded session-owned wake and ephemeral preview-server cleanup; `practices-retrospective` labels self-reported accounts non-independent.
  - Converts all 19 bare same-plugin sibling calls across the 8 touched files to portable `../<skill>/SKILL.md` / `../../<skill>/SKILL.md` loads per `skill-authoring 0.14.0`.
- **Validation:** `sunstack lint` (including `K001`-`K003` platform rules), `claude plugin validate .`, Vitest contract/integration suite, fresh-session 2-prompt trigger trials for Runs 1/2/6 (6/6 pass), and independent review; behavioral pressure testing waived by owner.
- **Refresh/reinstall:** Pending post-merge plugin cache refresh (not run before PR merge).
