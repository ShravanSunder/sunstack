# Skill design

## Run

| Run | Skill | Surface | Status |
| --- | --- | --- | --- |
| 1 | `practices-manage-agents` | main path: `Model catalog`, and one mention in `Parent-owned native tasks`; depth: four phrases in `references/delegation-examples.md` | implemented, before its design review |

Companion edits, each because the change would leave it untrue: the section names that `role-reviewer` and `design-review` point to, and one sentence in the plugin's `AGENTS.md`.

- **Trigger, call targets, completion:** unchanged.
- **Lens and route:** "the first row is the default" becomes "the first choice is the default, and one rule opens the next".
- **Sensitive surfaces:** two read-only shell commands are named, `codex-router quota` and `agy usage`. Allowed: both only print, and the skill runs nothing with their output. Recorded with the text, not before it.
- **Topics applied:** `change-classes`; `generalization` (the next-choice rule); `steering` (each sentence changes a choice; the one excuse is named in a Lead's words); `main-path`; `calls-and-placement` (one home for each fact, and the two pointers); `proof-claims`; `platform` (version and changelog).

## The text

The table and the three bullets that change. "When nothing fits" and "Owner waiver" stay word for word.

This line-up is the owner's, of 1 January 2027. It follows their subscriptions and measurements of that day and changes with them; it is no lasting ranking of the models. Use it for Sidekicks and native tasks.

| Role | Work | First choice | Next choice |
| --- | --- | --- | --- |
| 🦁 Lead | any, unless the owner picks another model | Gemini Neon `high` | Claude Opus 5.6 `high` |
| 🔧 Operator | `exact-steps` only | OpenAI Luna `high` | Gemini Helium `high` |
| ⚒️ Builder | `complete-design` that is Cross-domain or Cross-system, unless it is only website, tests or documents | OpenAI Astra `medium` | Claude Opus 5.6 `high` |
| ⚒️ Builder | everything else: `exact-steps`, Local, and website, tests or documents at any span | Gemini Neon `high` | Claude Opus 5.6 `high` |
| 🔬 Verifier | any span, browser checks included | Claude Opus 5.6 `medium` | Gemini Neon `high`; after it, for browser checks only, OpenAI Terra `high` |
| 🔎 Reviewer | any | Claude Opus 5.6 `high` | Gemini Neon `high` |

- **Next choice:** take it only when lineage rules out the first, or when the first one's provider has no usable account left: the weekly limit or the owner's weekly floor is reached, or the sign-in is broken. "It will probably run short" is not a reason. `codex-router quota` names the next usable OpenAI and Claude account, or `none`, and shows each account's weekly limit, floor and sign-in; `agy usage` shows Google's weekly limit.
- **Lineage:** the provider family, `OpenAI`, `Claude` or `Gemini`. Verifier and Reviewer come from another one than the Builder, so when Opus builds, Neon checks.
- **Allowed without asking:** only the models in this table. A Sidekick that is already assigned keeps its model and effort, and still counts as an allowed catalog model.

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
| D9 | One table with a first and a next choice. Replaces D1 | The model was spread over five tables, and the rule for the next one stood nowhere. |
| D10 | Lineage is a second reason for the next choice, beside an empty account | Without it "only when the account is empty" would forbid Neon to check what Opus built. |
| D11 | "Claude Opus 5.6" in every Opus row. Replaces D2 | The owner and the measurements name 5.6, and one host still offers 5.5 as its newest Opus. |
| D12 | Operators: Luna, then Helium, both high. Replaces D3 | The owner's own table. Haiku 5.5 stays out; its test result goes to the owner, who may still add it. |
| D13 | Terra stays, as the last choice for browser checks. Replaces D8 | When Neon builds a website and Claude is empty, Terra is the only model that may check it. The owner has not spoken about Terra. |
| D14 | An assigned Sidekick "still counts as an allowed catalog model" | Acceptance refuses a model outside the catalog. Opus 5.5 and Astra seats at work today would fail it. |
| D15 | "Only website, tests or documents" | A product change that brings its own tests is still product work. |
| D16 | The pause goes | The owner names Astra as Builder again. |
| D17 | The Builder is chosen by task guidance and span, in two rows: one for Astra, one for everything else | The owner asked for both dimensions. Two rows that cover all work read faster than a grid of four cells, three of which are equal. |
| D18 | `exact-steps` goes to Neon at any span | A judgment of the commissioner: the thinking is already done. Too few cases were measured. |
| D19 | Lead: Opus 5.6 is the next choice | The owner's own table. They gave no effort; `high` is a default taken here. |

Kept from the earlier version of this set; D5, D6 and D7 still hold:

| # | Default taken | Why |
| --- | --- | --- |
| D1 | Mark the row and explain the mark once. The rows stay in their tables; where another model becomes the default, Astra's row moves down | `design-review` and `role-reviewer` send their reader to the review section alone, where only a mark on the row is seen. Removing the rows would say Astra is gone, and a finished Astra session would fail the check that its model is in the catalog. |
| D2 | The Verifier row says "Claude Opus 5.5"; the other Opus rows keep "Claude Opus" | The owner gave the version for the Verifier only. Without it, the exact-id rule takes the newest Opus on a host that has no model map. |
| D3 | Helium replaces Hydrogen and goes first; Luna moves from first to second | "Helium, not Hydrogen." The owner said it about the Operator in the line-up, and nothing about removing Luna. |
| D4 | The browser paragraph points to the rows and no longer names Astra | It then stays true when a row is paused or released. Terra keeps its preference. **Superseded by D8.** |
| D5 | The two mentions of Operator models point to the table | They repeated the table and would go stale again. |
| D6 | The Claude line in the plugin's `AGENTS.md` goes | It tells whoever works on this plugin not to start the Verifier and Reviewer the owner just chose. |
| D7 | `sunstack-dev` stays untouched | It names no model for a role. |
| D8 | 31 December 2026, replaces D4: the preference for browser rows goes, and the Opus row covers browser checks | The owner named one Verifier and no exception. With the preference, a Lead with a web page to check would take Terra. |

## Coordination

- **Base:** `main` at `2ffb13ac`, already in the branch. One older open pull request (#280) carries earlier versions of the same manifests.
- **Release:** `sunstack-workflow-v2` 0.28.2, not released yet, in its three manifests and the three marketplace files, with one changelog entry. Refresh the plugin in every client after merge.
- **Tests:** none asserts the line-up, so none changes and none is added.
- **Outside this repository:** the owner's global instructions still say that the catalog picks a tier "(Workhorse, Daily driver, Frontier)". That file is the owner's, and this change does not touch it.

## Review record

The reviews of 31 December 2026 covered the earlier line-up and do not carry over. The text was written before this set's design review, because the commission asks for one separate reviewer for both. Both reviews are open.
