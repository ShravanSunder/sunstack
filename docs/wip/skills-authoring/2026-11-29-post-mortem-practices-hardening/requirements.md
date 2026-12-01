# Requirements: Post-Mortem Practices & Lead Hardening (Track B)

## The Change

- **Classification & claim:** Multi-run update spanning 8 existing skills across `sunstack-dev` (7 skills) and `sunstack-workflow-v2` (1 skill):
  - **Five `behavior-changing` runs:**
    - Run 1 (`practices-preflight`): alters frontmatter trigger/description, main path (`IF` unattended branch, `## Return`, `## Completion`), and adds `references/unattended-readiness.md`.
    - Run 2 (`discuss-clarify-mental-models`): alters frontmatter trigger/description, Drift Signals, main path (Turn-1 Hot-Turn Candid Reset + map-point exemptions), Route Targets, and Completion Blockers.
    - Run 3 (`practices-show-me-your-work`): alters both `SKILL.md` (local compaction diary rule + typo-fixed quote guidance) and `references/stop-treatments.md` (lines 26, 44, 60, 70).
    - Run 6 (`practices-cleanup`): alters frontmatter trigger/description, mental model, Allow List, Never-without-asking, Main Path, and Completion for session-owned wakes and ephemeral preview processes.
    - Run 8 (`role-lead`): alters main path (`## Boundary`, `## Methods`, `## Completion`) by adding Operator/helper mechanical-work delegation and an `IF` unattended `practices-preflight` call site.
  - **Three `scoped` runs** (each touches wording inside exactly one owned home and leaves trigger, call sites, branch conditions, check selection, schemas, label sets, security surfaces, and ownership boundaries untouched):
    - Run 4 (`practices-delegation`): one home — unconditional paragraph in `SKILL.md:39` (*Brief the helper*).
    - Run 5 (`practices-collaboration`): one home — `references/waiting-and-listening.md` (wake expiry/retirement & prompt-stall note).
    - Run 7 (`practices-retrospective`): one home — `SKILL.md` (`## Boundaries` + Move 5 return slot).
- **Action:** `update` (0 new skills created in this design set).
- **Reusable behavior:** These updates help agents prepare reliably for unattended runs without stalling on prompts or priority collisions, de-escalate and reset honestly under owner frustration or reversals, keep runtime references and helper handbacks clean, and retire sessions without leaving orphaned wakes or ephemeral local servers.

## The Need & Owner Success Definition

Derived from the owner's review (`Review ID: 89c00b49-66ac-4e1c-8dc3-18eea0d720ae`, 2026-11-29) and follow-up instructions:

- **Overnight / AFK readiness (`in-preflight` selected):** Before an owner steps away or starts an unattended/overnight run, `practices-preflight` verifies exact work order, morning "done" bar, forced pushback on colliding priorities, zero prompt-risk commands outside allowed roots, bounded wake expiry, and helper finish-message instructions.
- **Frustration & reversal reconvergence (`discuss-clarify-mental-models`):** Trigger on owner frustration/sharp pushback and agent reversals/defensiveness, open Turn 1 with a read-only **Hot-Turn Candid Reset** fast path (pause edits and return 3 plain bullets before drawing: what was actually read, what has not been read yet, where the two pictures split — drawing the divergence/re-anchor map only if a structural split remains), and route a 3rd recurrence of the same split in a long/compacted session back to the caller/owning role to checkpoint to files and rotate to a fresh session (keeping `discuss-clarify-mental-models` strictly read-only).
- **Operational hygiene across practices & `role-lead`:** Scrub raw profane and typo-riddled owner quotes from `practices-show-me-your-work/references/stop-treatments.md` (lines 26, 44, 60, and 70 — Cases E01, E02, E03, and E09) and keep durable work state in the work trail rather than a growing local compaction diary; tighten unconditional helper brief expectations (`practices-delegation`), wake expiry/prompt-stall awareness (`practices-collaboration`), bounded session-owned wake/preview-server cleanup at session retirement (`practices-cleanup`), self-reported retrospective attribution (`practices-retrospective`), and prescribed mechanical-work delegation + overnight preflight (`role-lead`).

## Who Reaches These Skills & When

- **Model-invocable + user-invocable (all 8 skills):** Reached unprompted by agents when the matching workflow moment occurs, by peer skills that call them, and directly by the owner.

## Evidence & Signals

1. **Blameless retrospective & handoff (2026-11-28):** `~/dev/memory-logs/memories/2026/2026-11-28-working-with-agent-leads-takeaways-for-the-owner-lead-2352c15e.md` and `~/dev/memory-logs/work-trails/codex-router/2026-11-20-mac-lane/HANDOFF-2026-11-28.md` — documented an 8-day compacted session (`2352c15e`), a 6,501-line local `LEAD-SPACE.md`, 275 correction notes, 4 reversed answers in one hour under pressure, a 22:28 mistranslated overnight priority order, a 7-hour stall (01:15–07:52 EST) on an out-of-directory command awaiting an interactive prompt, subagent report truncation (~4,000 chars) and silent helper finishes, Frontier Lead turns spent on mechanical edits, and orphaned 30-min Router wake + 3 local HTTP servers + headless Chrome left running at retirement.
2. **Full-fleet memory hygiene audit (2026-11-26 to 2026-11-28):** `@sunstack/sdk` + `jev-latest` sweep over 1,223 live memory files and inspection of `plugins/sunstack-dev/skills/practices-show-me-your-work/references/stop-treatments.md` (lines 26, 44, 60, and 70 containing raw profane/typo-riddled owner quotes).
3. **Owner review & direction (2026-11-29):** Selected Option A (`in-preflight`), confirmed the 3 `discuss-clarify-mental-models` improvements, approved bounded cleanup of session-owned wakes/preview processes, authorized skipping pressure testing for `ai-tools` (*"You don't need pressure testing for AI tools, okay"*), and deferred optional user-only commands (`afk-check`, `rotate-session`, `check-claim`) for later review.

## Authoring Basis

- **Basis:** `user-directed intent` informed by retrospective and audit signals.
- **Proof posture:** `drafted from approved intent; static validation, skill-rules lint, fresh-session two-prompt trigger trials for changed descriptions (Runs 1, 2, 6), and independent skill-review run; behavioral pressure testing skipped per explicit owner direction (2026-11-29)`.

## Non-Goals

- Do NOT create new user-only commands (`afk-check`, `rotate-session`, `check-claim`) in this PR — deferred for owner review.
- Do NOT touch Track A's scope (`practices-decisions`, `presentation-html`, Demistify vendoring, `owner-decision-brief.md` cutover, or `sunstack-workflow-v1`).
- Do NOT touch design-phase skills (`design-specification`, `design-program`, `design-verification`, `design-review`, `design-documents.md`).
- Do NOT edit `~/dev/devfiles` from this design set (already opened in its own separate `devfiles` PR #28).
