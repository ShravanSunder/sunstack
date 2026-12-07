# Skill Design: One-Skill-Per-Run Allocation (`sunstack-workflow-v2 0.22.0`, `sunstack-dev 3.19.0`, `skill-authoring 0.16.0`)

All behavior-changing runs below target **exactly one named skill** and land together in one coordinated PR (`ShravanSunder/sunstack`, base `8fab0368`). Pure mechanical bare-load path repairs (relative `../<skill>/SKILL.md` path substitutions with zero behavioral change) are listed separately under Mechanical Portability Fixes.

## Behavior-Changing Runs (One Named Skill Per Run)

| Run | Target Skill | Trigger Change | Main Path (`SKILL.md`) | Depth (`references/` / `rules/`) | Status |
| --- | --- | --- | --- | --- | --- |
| Run 1 | `sunstack-workflow-v2:role-lead` | None | Keep unconditional `IF a live call selects role: lead, or if you are operating as a Milestone Lead` trigger loading `references/working-with-initiative-lead.md` (returning startup pointers/gaps, upward routing, and receipt handback); keep `:29` direct-to-owner fallback when no Initiative Lead is seated and `:52` deliverable-row rule; bulletize `## Completion` | Add `references/working-with-initiative-lead.md` (canonical receipt fields stay owned by `role-initiative-lead:25-26`); clean 2 `packet` leftovers in `references/working-with-implementer.md:3,13` | `reviewed` |
| Run 2 | `sunstack-workflow-v2:role-initiative-lead` | None | Bulletize `## Completion` (no bare cross-link added) | None | `reviewed` |
| Run 3 | `sunstack-workflow-v2:practices-manage-agents` | Sharpen description (`<= 225` chars, keeping handback, Sidekick provenance, and native helper models while pointing generic non-v2 handoffs to `practices-delegation`) | None | None | `reviewed` |
| Run 4 | `sunstack-dev:practices-preflight` | None | None | Update `references/unattended-readiness.md:11` so `git commit` / PR creation uses unsigned commits (`git -c commit.gpgsign=false commit`, never `--no-verify`) or a non-interactive agent signing key rather than parking on Touch ID, checks `git remote -v` push transport, and distinguishes merge-only branch-protection signature checks | `reviewed` |
| Run 5 | `sunstack-dev:practices-how` | Widen description (`<= 225` chars) to include as-built package/component structure | Add explicit structural-mode `IF` branch + completion; fix bare/wildcard loads at `:14,:20,:28` | Add `references/as-built-structure.md` (pinned repo/diff base, source-unavailable gap, component tree facts + principle-tagged signals, no verdict) | `reviewed` |
| Run 6 | `sunstack-dev:presentation-show-worklog` | None | Narrow structural-mode `IF` trigger to explicit package/component/architecture structure requests; update step 2 allowed sources + pinned revision; clarify step 3 row-anchor count for trail rows; fix bare load at `:86` | None | `reviewed` |
| Run 7 | `sunstack-dev:practices-show-me-your-work` | None | Replace stale `packet` / `workLog` wording at `:8,:14,:43` while preserving v1 packet compatibility | Replace stale `workLog.writeCommand` in `references/record-entries.md:5,46,149` (preserving v1 compatibility); fix bare load in `references/no-board-trace.md:28` | `reviewed` |
| Run 8 | `skill-authoring:domain-skill-crafting` (`K004`) | None | None | Update BOTH `is_operative_load` (`:87`) and `has_non_portable_target` (`:96`) in `rules/platform.rules.json` to allow `load\s+(?:the\s+)?`; add wildcard-warn, portable-pass, and quoted-example-exclusion tests in `platform-loading-rules.test.ts` | `reviewed` |

## Mechanical Portability Fixes (Same-Plugin Relative Path Substitutions Only)

Zero behavior or trigger changes — each replaces a bare unqualified same-plugin skill name in an operative `load` call with its exact relative path:
- `sunstack-workflow-v2`: `role-implementer/SKILL.md:42`, `role-verifier/SKILL.md:47`, `design-verification/SKILL.md:18`, `plan-implementation/SKILL.md:34` -> `../practices-manage-agents/SKILL.md`.
- `sunstack-dev`: `practices-why/SKILL.md:18,22`, `practices-verification/SKILL.md:14,37`, `practices-verification/references/service-and-library-observation.md:23`, `practices-research/SKILL.md:26`, `debug-investigation/SKILL.md:22`.

## Ship

Bump `sunstack-workflow-v2` `0.21.0 -> 0.22.0`, `sunstack-dev` `3.18.0 -> 3.19.0`, `skill-authoring` `0.15.0 -> 0.16.0` across all manifests + READMEs; add concise changelog + index link.
