# Requirements: `practices-decisions`, slim `presentation-html`, and vendored Demistify

- **Class:** `behavior-changing`. Creates one new model-invocable skill (`practices-decisions`), slims `presentation-html` (main path, reference allocation, vendored Demistify guide under `plugins/sunstack-dev/vendor/demistify/`, `scripts/sync-demistify-guide.ts`, and `M001` rule pointers), retires `shared-references/owner-decision-brief.md` via hard cutover, updates `shared-references/design-documents.md` and `shared-references/diagram-rendering-and-fallbacks.md`, and updates 13 other active skills across `sunstack-dev` (6) and `sunstack-workflow-v2` (7).
- **Run kind:** `create` (Run 1: `practices-decisions`) and `update` (Runs 2–15: `presentation-html` plus 13 active skills across `sunstack-dev` and `sunstack-workflow-v2`).
- **Reusable behavior:** These changes help agents frame, escalate, arrange, and settle consequential decisions through one surface-independent practice (`practices-decisions`) while keeping `presentation-html` a thin HTML presentation layer backed by a local vendored Demistify guide.

## Need and success definition

Decision framing and HTML decision arrangement are split across five references inside `presentation-html`, `shared-references/owner-decision-brief.md`, `shared-references/design-documents.md`, and Demistify's external guide. `presentation-html` also carries ~260 lines of component guidance duplicated from Demistify's own `demistify-explainer` skill, misses Demistify's `<template data-record-body>` pattern for typed `decisions.html` items, contains a stale in-page `D5` example, and requires repeated HTTP fetches on every authoring run. Meanwhile, `sunstack-workflow-v2` design and Lead skills author typed decision records without routing them to `decisions.html`, and `presentation-show-worklog` and `practices-show-me-your-work` restate authority rules separately.

Owner's direction, 29 Nov 2026 (typos fixed):
- "We should vendor Demistify into `sunstack-dev` and have `presentation-html` reference it."
- "We should slim `presentation-html` and have it use `practices-*` so that I can just easily say `presentation-html` and have things use it properly. The idea is always that `presentation-*` are just about presentation, while core thinking, explaining, and different explanation artifacts are separate."
- "Make sure `practices-decisions` is there, and `practices-show-me-your-work` and `presentation-show-worklog` also reference it properly."
- "We can delete `sunstack-workflow-v1` in a later stacked PR."

Success:
1. `sunstack-dev:practices-decisions` owns authority and one-way/two-way door sorting, escalation routing, the seven-part decision brief, the HTML decision-page arrangement contract (both typed `decisions.html` with `<template data-record-body>`, `ex-section`, `ex-section-item`, `ex-choice`, option `summary`/`details`, and `<span data-design-status>`, and standalone choice pages — delegating HTML binding, ground-truth checks, CLI checking, and nudges to `presentation-html`), and settling/superseding decisions.
2. `shared-references/owner-decision-brief.md` is retired with no forwarding stub, and every active decision caller in `sunstack-dev` (`presentation-html`, `presentation-webui`, `presentation-tui`, `practices-show-me-your-work`, `presentation-show-worklog`, `domain-code-standards`, `docs-maintain`, `shared-references/design-documents.md`) and `sunstack-workflow-v2` (`design-specification`, `design-program`, `design-verification`, `role-lead`, `role-initiative-lead`) loads `practices-decisions` directly; `design-review` and `plan-implementation` update their Demistify guide paths to the vendored copy.
3. Demistify's authoring guide (`packages/demistify/skill/`, version `1.41.4`, 27 files: `SKILL.md` + 26 `references/*.md`) is vendored verbatim outside `skills/` under `plugins/sunstack-dev/vendor/demistify/` with a `VERSION` stamp and a deterministic sync script (`plugins/sunstack-dev/skills/presentation-html/scripts/sync-demistify-guide.ts`, supporting `--check`, `--dest`, and carrying unit tests).
4. `presentation-html` is slimmed to a pure HTML presentation layer that keeps its reader-question / view-earns-its-place lens, Map/Walkthrough selection, revision-inspection branch, and delivery-only branch; routes domain thinking to `practices-*` (`practices-decisions`, `practices-how`, `practices-why`, `practices-show-me-your-work` / `presentation-show-worklog`); drops the six duplicated wrapper references (`demistify.md`, `related-captures.md`, `identity-timing-row.md`, `response-feedback-handoff.md`, `options-and-decisions.md`, `patterns.md`); fixes the stale `D5` example in `engineering-document-examples.md`; updates step references in `carried-content.md`, `overview-pages.md`, `work-account-forms.md`, and `shared-references/diagram-rendering-and-fallbacks.md`; updates `M001`'s config/finding pointers to `practices-decisions`; and points callers to `plugins/sunstack-dev/vendor/demistify/`.
5. `sunstack-workflow-v2` design and Lead skills (`design-specification`, `design-program`, `design-verification`, `role-lead`, `role-initiative-lead`) explicitly route typed decision records onto `decisions.html`, fix stale wording in `role-lead/SKILL.md:23`, and all seven v2 skills using Demistify (`design-specification`, `design-program`, `design-verification`, `design-review`, `plan-implementation`, `role-lead`, `role-initiative-lead`) point both `typed-design.md` and entry-guide CLI lookups to `sunstack-dev/vendor/demistify/SKILL.md`.
6. New and edited prose passes a `humanizer.md` tell pass, all existing and new tests pass (including `milestone-initiative-lead-contract.test.ts` and `phase-composition-map-contract.test.ts`), `sunstack-dev` (`3.12.0`), `sunstack-workflow-v2` (`0.14.0`), READMEs, and changelog are updated, and an independent Claude Opus high review returns `great`.

## Who reaches the skills and when

- **`practices-decisions`:** Reached unprompted by any agent facing an unsettled one-way door, owner decision brief, alternatives comparison for a choice, or typed `decisions.html` arrangement; reached by explicit call from `presentation-html`, `presentation-webui`, `presentation-tui`, `practices-show-me-your-work`, `presentation-show-worklog`, `domain-code-standards`, `docs-maintain`, `design-specification`, `design-program`, `design-verification`, `role-lead`, and `role-initiative-lead`; or invoked directly by a user.
- **`presentation-html`:** Reached unprompted or by user request for creating or revising standalone HTML explainers, architecture pages, or Demistify artifacts; reached by explicit call from `practices-decisions` (HTML branch), `design-specification`, `design-program`, `design-verification`, `plan-implementation`, `role-initiative-lead`, `presentation-show-worklog`, `practices-verification`, and `shared-references/diagram-rendering-and-fallbacks.md`.
- **Updated callers (Runs 3–15):** Reached on their existing triggers; none changes its trigger or invocation capability.

## Evidence

| Signal | Date | Source |
|---|---|---|
| Audit of `presentation-html` (775 lines across 15 files) vs `demistify-explainer` (`~/dev/sunstack-tools/packages/demistify/skill/`, 192 KB, 27 files: `SKILL.md` + 26 `references/*.md`, v1.41.4): ~260 lines of duplicated component docs, missing `<template data-record-body>`, stale `D5` in-page example in `engineering-document-examples.md:84-135`, and 5-way decision fragmentation | 2026-11-29 | Direct file inspection in this session at base `1e62cbc3` |
| Audit of `sunstack-workflow-v2` design/Lead skills: `design-specification`, `design-program`, `design-verification`, and `role-initiative-lead` omit `decisions.html` placement when writing `D#` records; `role-lead/SKILL.md:23` retains ambiguous in-page wording; `owner-decision-brief.md:9` hardcodes chat/TUI only | 2026-11-29 | Direct file inspection in this session at base `1e62cbc3` |
| Audit of `practices-show-me-your-work` and `presentation-show-worklog`: `stop-treatments.md:78` loads `owner-decision-brief.md`; `read-and-summarize.md:21` and `section-views.md:15-26` interpret decision authority and link to decision pages | 2026-11-29 | Direct file inspection in this session at base `1e62cbc3` |
| Owner architectural direction: create `practices-decisions`, slim `presentation-html`, vendor Demistify, wire `practices-show-me-your-work` / `presentation-show-worklog` / v2, defer `sunstack-workflow-v1` deletion to stacked PR 2 | 2026-11-29 | Owner messages in this Lead session |

## Authoring basis

`user-directed intent`.

## Non-goals

- Deleting `plugins/sunstack-workflow-v1/` or `presentation-html/references/v1-markdown-source.md` (deferred to stacked PR 2 at owner's direction; v1's `presentation-html` base-root anchor stays intact in PR 1).
- Changing Demistify's runtime, CLI, or authoring guide prose inside `sunstack-tools` (vendoring mirrors `packages/demistify/skill/` verbatim at v1.41.4 into `plugins/sunstack-dev/vendor/demistify/`).
- Changing `M001`'s AST-grep matching boundary or the frozen private corpus oracle in `picture-before-control.rules.json` (PR 1 updates only `M001`'s rulebook markdown path, finding reference paths, and `rules/README.md` explanation of `uncertain` exit 5 on `<ex-section-item><ex-choice>`).
- Bundling the separate `devfiles` / `practices-preflight` overnight-gate / `discuss-clarify-mental-models` hot-turn retrospective proposals into PR 1.
