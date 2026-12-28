# Specification

## What must be true afterwards

- **O1.** `plugins/sunstack-workflow-v1/` and its three marketplace entries are gone. Git keeps the history; there is no archive folder.
- **O2.** No live skill, reference, test, manifest or instruction names v1 or a skill that only v1 had.
- **O3.** An older design set written in Markdown still keeps its Markdown as the source. Upkeep doesn't migrate it.
- **O4.** The base keeps its rule for calls from other plugins: `sunstack-dev:presentation-html` stays the entry, because v2 uses it too.
- **O5.** The architecture page describes the workflow that ships.

No new rule is taught, so there are no transfer cases.

## What goes with it

| What | Why it has no use left |
| --- | --- |
| `presentation-html/references/v1-markdown-source.md` and its two calls | It teaches the page for a v1 design. |
| The "or a v1 packet" exceptions in `practices-show-me-your-work`, the v1 sentences in `discuss-pathfinding`, `docs-maintain`, `design-documents.md` and `views.md` | Nothing sends such a packet or record any more. |
| Two of three planners, the `originating planner` field and the second kind of plan basis in `canonical-implementation-plan.md` | Only v1 had several planners. With one, the field says nothing. |
| The homes for plans without a project, in the same reference | The planner admits only a reviewed project, so its plan always lives with that project. The field for dependencies also gets the name the typed guide uses, `blockedBy`. |
| Three tokens in `phase-return-tokens.md` (`ready-for-planning`, `ready-for-implementation`, `ready-for-review`) and the orchestrator's row | No live skill returns or reads them. |
| `docs/phase-composition` (page, source, Markdown), its generator and its test | It maps v1's orchestrators and phases and never covered v2. |
| `docs/diagram-vocabulary.md` | It lists which v1 skill owns which view. No skill reads it. |
| `agent-job-packet.test.ts` and two lines of `tsconfig.json` | They test v1's schemas. |
| `fixtures/minimal-planning-delivery`, `spec-program-review-reader-understanding`, `visual-design-review` and `retired-skill-discovery` | The first three are opened by no test. The fourth proves a search inside v1. |

## What stays, reworded

- **`AGENTS.md`:** the section on the frozen archive becomes one sentence about the base's entry skill. The v1 design paragraph and the list of "new minimal implementations" go.
- **`docs/architecture/skill-system.md`:** the parts on roles, design and delivery described v1. They now describe v2 in 400 fewer words, and point to `practices-manage-agents` for the table of roles.
- **`README.md`:** the v1 row and the old phase drawing go.
- **`discuss-pathfinding`:** two examples named the v1 skill `program-design`. They now say Program Design.

The exact old and new text of each edit goes to the owner with this design.
