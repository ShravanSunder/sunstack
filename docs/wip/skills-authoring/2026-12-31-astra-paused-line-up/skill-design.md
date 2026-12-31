# Skill design

## Run

| Run | Skill | Surface | Status |
| --- | --- | --- | --- |
| 1 | `practices-manage-agents` | main path: `Model catalog`, and two mentions in `Parent-owned native tasks` | proposed |

One companion edit outside the skill: the plugin's `AGENTS.md`.

- **Trigger, references, calls, completion:** unchanged. The skill stays reachable by an agent unprompted and by other skills.
- **Lens and route:** unchanged. The catalog remains "the first row is the default"; the new line adds the one reason to skip a row.
- **Sensitive surfaces:** none.
- **Topics applied:** `change-classes`; `generalization` (the pause rule); `steering` (`paused` is a word readers already know, and each new sentence changes what a Lead does); `main-path` (a rule every run needs stays beside its decision); `calls-and-placement` (one home for what paused means); `proof-claims`; `platform` (version and changelog).

## The text

In the catalog's list, after "Allowed without asking":

> - **Paused:** a row marked `paused` takes no new work until the owner lifts the pause. OpenAI Astra is paused because its tokens are short.

The tables, in their new order:

| Table | Rows |
| --- | --- |
| Lead | Gemini Neon high (unchanged) |
| Operator | Gemini Helium high; OpenAI Luna high |
| Implementation | Gemini Neon high; Claude Opus high; OpenAI Astra (paused) medium |
| Verification | Claude Opus 5.5 medium; Gemini Neon high; OpenAI Astra (paused) high; OpenAI Astra (paused) medium, browser; OpenAI Terra high, browser |
| Independent review | Claude Opus high; OpenAI Astra (paused) high; Gemini Neon high |

Spans stay as they are. The new Opus row gets all three system spans, like the first row it replaces.

| Place | Now | Then |
| --- | --- | --- |
| Verification, end of the family paragraph | "The owner currently selects no Opus verification row." | removed |
| Verification, browser paragraph | "OpenAI Astra `medium` or OpenAI Terra `high` is preferred for browser and UI verification work when the listed scope, effort and actual tools fit (use Astra `high` or Neon `high` for non-browser verification; Terra is browser/UI verification only, never implementation)." | "A `Browser / UI verification` row is preferred for browser and UI verification work when the listed scope, effort and actual tools fit. OpenAI Terra is for that work only, never implementation or other verification." |
| Native tasks, inheriting a model | "an `exact-steps` Operator (Luna/Hydrogen)" | "an `exact-steps` Operator" |
| Native tasks, host limits | "Luna and Hydrogen remain Operator-only" | "the models in the Operator table remain Operator-only" |
| Plugin `AGENTS.md`, line 7, last sentence | "Do not wake Claude agents while the owner's token restriction remains in force." | removed |

**To end the pause:** delete "(paused)" from the four rows and the sentence about Astra. Who goes first is then a separate choice.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | Mark the row and explain the mark once. Rows are neither removed nor moved | `design-review` and `role-reviewer` send their reader to the review section alone, where only a mark on the row is seen. Removing the rows would say Astra is gone, and a finished Astra session would fail the check that its model is in the catalog. |
| D2 | The Verifier row says "Claude Opus 5.5"; the other Opus rows keep "Claude Opus" | The owner gave the version for the Verifier only. Without it, the exact-id rule takes the newest Opus on a host that has no model map. |
| D3 | Helium replaces Hydrogen and goes first; Luna stays second | "Helium, not Hydrogen." The owner said nothing about Luna. |
| D4 | The browser paragraph points to the rows and no longer names Astra | It then stays true when a row is paused or released. Terra keeps its preference, which leads to question 1. |
| D5 | The two mentions of Operator models point to the table | They repeated the table and would go stale again. |
| D6 | The Claude line in the plugin's `AGENTS.md` goes | It tells whoever works on this plugin not to start the Verifier and Reviewer the owner just chose. |
| D7 | `sunstack-dev` stays untouched | It names no model for a role. |

## Open, for the owner

1. **Browser checks.** With Astra paused, the preference leads to OpenAI Terra, not to the Claude Verifier. Keep that, or should Claude take browser checks too? The same question decides whether Terra and Luna draw on the tokens that are short.
2. **Reviewer version.** "Opus high": 5.5 as for the Verifier, or the newest Opus? This design leaves it to the host's model map.
3. **Helpers of a running Astra session.** They inherit its model today. Does the pause cover them?

None of these blocks the change; each default can be struck later.

## Coordination

- **Base:** `main` at `2ffb13ac`. No open pull request edits the same lines on that base; one older open pull request (#280) carries earlier versions of the same manifests.
- **Release:** `sunstack-workflow-v2` 0.28.2 in its three manifests and the three marketplace files, and one changelog entry. Refresh the plugin in every client after merge.
- **Tests:** none asserts the line-up, so none changes and none is added.

## Review record

Waiting for the independent design review.
