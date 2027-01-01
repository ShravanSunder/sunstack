# Skill design

## Run

| Run | Skill | Surface | Status |
| --- | --- | --- | --- |
| 1 | `practices-manage-agents` | main path: `Model catalog`, and one mention in `Parent-owned native tasks`; depth: five phrases in `references/delegation-examples.md` | implemented, before its design review |

Companion edits, each because the change would leave it untrue: the section names that `role-reviewer` and `design-review` point to, and one sentence in the plugin's `AGENTS.md`.

- **Trigger, call targets, completion:** unchanged.
- **Lens and route:** "the first row is the default" becomes "the first choice is the default, and one rule opens the next".
- **Sensitive surfaces:** two read-only shell commands are named, `codex-router quota --format plain` and `agy usage`. Allowed: on a terminal both print and end. Without `--format plain` the first one opens a screen that stays open and offers resets. Its output holds account names, so it is never pasted into public text. This decision was recorded with the text, not before it.
- **Topics applied:** `change-classes`; `generalization` (the next-choice rule); `steering` (each sentence changes a choice; the one excuse is named in a Lead's words); `main-path`; `calls-and-placement` (one home for each fact, and the two pointers); `proof-claims`; `platform` (version and changelog).

## The text

The table and the three bullets that change. "When nothing fits" and "Owner waiver" stay word for word.

This line-up is the owner's, of 1 January 2027. It follows their subscriptions and measurements of that day and changes with them; it is no lasting ranking of the models. Use it for Sidekicks and native tasks.

| Role | Work | First choice | Next choice |
| --- | --- | --- | --- |
| 🦁 Lead | any, unless the owner picks another model | Gemini Neon `high` | Claude Opus 5.6 `high` |
| 🔧 Operator | `exact-steps` only | OpenAI Luna `high` | Gemini Helium `high` |
| ⚒️ Builder | `complete-design` that is Cross-domain or Cross-system, unless it is only website, tests or documents | OpenAI Astra `medium` | Claude Opus 5.6 `high` |
| ⚒️ Builder | everything else | Gemini Neon `high` | Claude Opus 5.6 `high` |
| 🔬 Verifier | any span, browser checks included | Claude Opus 5.6 `medium` | Gemini Neon `high`; after it, for browser checks only, OpenAI Terra `high` |
| 🔎 Reviewer | any | Claude Opus 5.6 `high` | Gemini Neon `high` |

- **Next choice:** take it only when lineage rules out the first, or when the first one's provider has no usable account left: the weekly limit or the owner's weekly floor is reached, or the sign-in is broken. "It will probably run short" is not a reason. `codex-router quota --format plain` names the next usable OpenAI and Claude account, or `none`, and shows each account's weekly limit, floor and sign-in; for Google, `agy usage` shows the weekly limit under `Gemini Models`.
- **Lineage:** the provider family, `OpenAI`, `Claude` or `Gemini`. Verifier and Reviewer come from another one than the Builder, so when Opus builds, Neon checks.
- **Allowed without asking:** only the models in the role's own rows. A Sidekick assigned under an earlier line-up keeps its model and effort, and still counts as an allowed catalog model.

| Place | Change |
| --- | --- |
| Five subsections with their own tables (Lead, Operator, Implementation, Verification, Independent review) | One table. Only the `Independent review` heading stays, for what gets reviewed and the lineage rule of each kind of review |
| "Workhorse means …; Daily driver means …; Frontier is …" | removed: nothing in the skill uses the words |
| "Paused" | removed |
| "Every row takes a `complete-design` by default …", "A child uses its own task's span …", "Route by system span, without task-guidance classification" | removed: `Task guidance` and `Span` already say it |
| The two "stop and report the capability gap" sentences for Verifier and Reviewer | removed: "When nothing fits" and "Owner waiver" already say it |
| `role-reviewer`, `design-review` | they point to `## Model catalog` instead of two of its subsections |
| Plugin `AGENTS.md` | "Do not wake Claude agents while the owner's token restriction remains in force" removed |

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D5 | The two mentions of Operator models point to the table | They repeated the table and would go stale again. |
| D6 | The Claude line in the plugin's `AGENTS.md` goes | It tells whoever works on this plugin not to start the Verifier and Reviewer the owner just chose. |
| D7 | `sunstack-dev` stays untouched | It names no model for a role. |
| D9 | One table with a first and a next choice | The model was spread over five tables, and the rule for the next one stood nowhere. |
| D10 | Lineage is a second reason for the next choice, beside an empty account | Without it "only when the account is empty" would forbid Neon to check what Opus built. |
| D11 | "Claude Opus 5.6" in every Opus row | The owner and the measurements name 5.6, and one host still offers 5.5 as its newest Opus. |
| D12 | Operators: Luna, then Helium, both high | The owner's own table. Haiku 5.5 stays out; its test result goes to the owner, who may still add it. |
| D13 | Terra stays, as the last choice for browser checks | When Neon builds a website and Claude is empty, Terra is the only model that may check it. The owner has not spoken about Terra. |
| D14 | An assigned Sidekick "still counts as an allowed catalog model" | Acceptance refuses a model outside the catalog. Opus 5.5 and Astra seats at work today would fail it. |
| D15 | "Only website, tests or documents" | A product change that brings its own tests is still product work. |
| D16 | The pause goes | The owner names Astra as Builder again. |
| D17 | The Builder is chosen by task guidance and span, in two rows: one for Astra, one for everything else | The owner asked for both dimensions. Two rows that cover all work read faster than a grid of four cells, three of which are equal. |
| D18 | `exact-steps` goes to Neon at any span | A judgment of the commissioner: the thinking is already done. Too few cases were measured. |
| D19 | Lead: Opus 5.6 is the next choice | The owner's own table. They gave no effort; `high` is a default taken here. |

## Coordination

- **Base:** `main` at `2ffb13ac`, already in the branch. One older open pull request (#280) carries earlier versions of the same manifests.
- **Release:** `sunstack-workflow-v2` 0.28.2, not released yet, in its three manifests and the three marketplace files, with one changelog entry. Refresh the plugin in every client after merge.
- **Tests:** none asserts the line-up, so none changes and none is added.
- **Outside this repository:** the owner's global instructions still say that the catalog picks a tier "(Workhorse, Daily driver, Frontier)". That file is the owner's, and this change does not touch it.

## Review record

The reviews of 31 December 2026 covered the earlier line-up and do not carry over. The text was written before this set's design review, because the commission asks for one separate reviewer for both.

**Design and text review, 1 January 2027,** of `331519c6`, by one Gemini Neon reviewer with no part in writing it. Verdict: `targeted-revision`. All four findings are accepted and corrected; the corrections have not been reviewed again.

| Finding | Result |
| --- | --- |
| `codex-router quota` alone opens an interactive screen on a terminal and never ends | Seen again on a terminal; the text names `--format plain` |
| The second Builder row repeats the exception of the first, without "only" | The row says "everything else" |
| "Only the models in this table" ties no model to its role | "only the models in the role's own rows", and "assigned under an earlier line-up" |
| Small points | `agy usage` is named with its `Gemini Models` rows; "parent rows" in the examples is corrected; the lineage rule for deliveries stands once; decisions that no longer hold are gone from this set |
