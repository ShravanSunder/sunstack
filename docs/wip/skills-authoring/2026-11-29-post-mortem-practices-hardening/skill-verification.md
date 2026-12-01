# Skill Verification: Post-Mortem Practices & Lead Hardening (Track B)

## Decision Matrix Classification (All 10 Obligations & Standards)

Using `skill-rules-authoring/references/decision-matrix.md` and inspecting actual active rules in `plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` (which currently enables only 4 rules: `skill-description.starts-with-use-when` [warn], `skill-description.longer-than-225-characters` [warn], `skill-description.longer-than-300-characters` [error], and `load-call.names-when-where-and-result` [warn]):

| Obligation / Standard | Outcome | Property / Basis | Route |
| --- | --- | --- | --- |
| Changed description openers (`Use when`) & lengths (Run 1: 217, Run 2: 223, Run 6: 193 — all `<= 225`) | `deterministic` | Literal prefix + character count on `skill.description`; counterexamples tried (`Use whenever`, `> 225` chars). | Active `sunstack lint` rules: `skill-description.starts-with-use-when`, `skill-description.longer-than-225-characters`, `skill-description.longer-than-300-characters`. |
| Obligation 1 & 10 `IF ... load ... and return ...` call completeness (`practices-preflight` Step 5, `role-lead` Methods) | `model-judged` | Judging whether each load call names when, where, what to do, and what concrete result returns requires reading comprehension on `load` pieces. | Active `sunstack lint` rule: `load-call.names-when-where-and-result` (warn nudge — every nudge inspected and dispositioned per `running-rules.md`). |
| Obligations 1 & 8 branch observability, allow-list/main-path/completion parity, and sensitive-surface bounds (`practices-preflight`, `practices-cleanup`) | `review-only` | `branch.condition` is not configured in `skill-rules.config.json`, and allow-list/main-path/completion coherence spans whole files across sections. | Independent `skill-review` (design + implementation stages). |
| Obligations 2, 3 & 4 (`discuss-clarify-mental-models` Drift Signals, Turn-1 Hot-Turn Candid Reset map-point carve-outs, read-only session-rotation route) | `review-only` | Cross-section consistency across `Drift Signals`, `The Map`, `Step 0`, `Route Targets`, `Red Flags`, and `Completion Blockers` (`L149–160`). | Independent `skill-review` (design + implementation stages). |
| Obligation 5 (`practices-show-me-your-work` `stop-treatments.md` lines 26, 44, 60, 70 scrub + diary boundary + typo-fixed quote clause) | `review-only` (with regex proxy) | A profanity regex is a proxy (misses non-profane typos like E01 `"faile dot brign"` and E09 `"wehre"`), and verifying lesson preservation requires diff inspection. | Proxy regex grep + independent `skill-review`. |
| Obligation 6 (`practices-delegation` unconditional `L39` helper finish notice & linked-file report rule) | `review-only` | Verifying placement outside `L31`'s `Otherwise` branch and tone fit requires full-section inspection. | Independent `skill-review`. |
| Obligation 7 (`practices-collaboration` `waiting-and-listening.md` wake expiry, standing-reminder preservation, prompt-stall Red Flag) | `review-only` | Verifying preservation of `L35`'s owner-requested standing reminder exception requires cross-line inspection. | Independent `skill-review`. |
| Obligation 9 (`practices-retrospective` self-reported attribution in Boundaries + Move 5 return slot) | `review-only` | Checking paired placement across Boundaries and Move 5 requires cross-section inspection. | Independent `skill-review`. |
| Obligations 1–10 generalization (zero product-specific workflows, 2 transfer cases per rule) | `review-only` | `general-skill.overfits-to-product-workflow` is held (not active in `skill-rules.config.json`). | Independent `skill-review` transfer check. |
| Changed model-invocable triggers (Runs 1, 2, 6) actually route true prompts and stay quiet on adjacent near misses | `eval` (2-prompt trigger trial) | Requires fresh sessions seeing the updated description beside its neighbours, reading the host load record. | Fresh-session 2-prompt trigger trials for Runs 1, 2, and 6 (see below). |
| Behavioral adherence under sustained pressure/urgency across Runs 1–8 | `eval` | Can only be observed via fresh agent pressure runs. | **Unverified / explicitly waived per owner direction** (*"You don't need pressure testing for AI tools, okay"*, 2026-11-29). |
| Plugin packaging, manifests (`sunstack-dev 3.13.0`, `sunstack-workflow-v2 0.15.0`), changelog `<= 20` lines, public safety | `deterministic` (packaging/line count) + `review-only` (public-safety proxy grep) | Manifest JSON/schema validation is deterministic; secret/cache-path grep is a proxy paired with diff review. | `claude plugin validate .` + Codex validator (if PyYAML present) + public-safety grep + independent `skill-review`. |

## Proof Plan & Posture

- **Honest claim rung (`proof-claims.md`):** `drafted from approved intent; static validation, active skill-rules lint (zero unresolved errors and all warns/nudges dispositioned), fresh-session two-prompt trigger trials for changed descriptions (Runs 1, 2, 6), and independent skill-review run; behavioral pressure testing skipped per explicit owner direction (2026-11-29)`.
- **Checks executed after writing (once Track A merges and Runs 1–8 are applied):**
  1. `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json --report <file> <changed-paths>` — inspect status, every nudge (`warn` or `error`), every `uncertain` piece, every gap by kind, and exclusions per `running-rules.md`; zero unresolved `error` findings and explicit dispositions for every `warn` nudge.
  2. Fresh-session 2-prompt trigger trials for Runs 1, 2, and 6 (true prompt + adjacent near miss, fresh subagents with no design-set context, reading host record of loaded skill).
  3. `claude plugin validate .` — zero errors.
  4. Codex quick validator check (report result or `not run` with exact reason if PyYAML unavailable).
  5. Public-safety check (`security.md`) on all changed files and changelog.
  6. Independent `skill-review` (design stage before edits; implementation stage after edits + lint + assessment).

## Trigger Trials (Changed Model-Invocable Descriptions)

### Run 1 — `practices-preflight` (217 chars)
- **Description:** `"Use when starting an orchestration, plan, commission, or unattended/overnight run: checking inputs, access, credentials, services, tools, agents, disk, prompt safety. Not for finished work or choosing who takes a job."`
- **True prompt:** `"I'm going to sleep — keep running the migration build and tests overnight and let me know in the morning."` (Expected: loads `practices-preflight`.)
- **Adjacent near miss:** `"Choose which helper role and model should run this overnight migration."` (Expected: does NOT load `practices-preflight`; routes to `practices-manage-agents` / `practices-delegation`.)

### Run 2 — `discuss-clarify-mental-models` (223 chars)
- **Description:** `"Use when understanding drifted (repeated corrections, hollow agreement, owner frustration, agent reversals, ambiguous terms) or asked to reconverge, reflect back or re-anchor. Not for edits, review, research or pathfinding."`
- **True prompt:** `"Stop making excuses — you just reversed what you claimed ten minutes ago about which module owns this state."` (Expected: loads `discuss-clarify-mental-models`.)
- **Adjacent near miss:** `"Interview me to draw out the unwritten requirements for the new billing notifications feature."` (Expected: does NOT load `discuss-clarify-mental-models`; routes to `discuss-pathfinding`.)

### Run 6 — `practices-cleanup` (193 chars)
- **Description:** `"Use when a slice, milestone, PR, investigation or session ends, a merged worktree remains, or disk runs low, to clear task residue, wakes or preview servers. Not for archiving docs or PR state."`
- **True prompt:** `"We're retiring this Lead session now — clear out the local preview server, headless browser, and obsolete wakes we started."` (Expected: loads `practices-cleanup`.)
- **Adjacent near miss:** `"Archive the finished spec from docs/wip/ into docs/architecture/ and update README."` (Expected: does NOT load `practices-cleanup`; routes to `docs-maintain`.)

### Runs 3, 4, 5, 7, 8
- Descriptions unchanged (`not applicable`).

## What Stays Unverified

1. Sustained behavioral / pressure testing of Runs 1–8 (e.g., whether an agent resists urgency/sunk-cost pressure in live runs) — explicitly waived per owner instruction (*"You don't need pressure testing for AI tools, okay"*, 2026-11-29).
2. Codex `quick_validate` if PyYAML is unavailable in the host Python environment (exact observed state reported at ship time).
3. Installed plugin cache refresh (out of scope for a PR; refreshes happen post-merge).
