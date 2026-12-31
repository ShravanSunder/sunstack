# Skill design

## Run

| Run | Skill | Surface | Status |
| --- | --- | --- | --- |
| 1 | `practices-manage-agents` | main path: `Model catalog`, and two mentions in `Parent-owned native tasks`; depth: one sentence in `references/delegation-examples.md` | implemented |

One companion edit outside the skill: the plugin's `AGENTS.md`.

- **Trigger, calls, completion:** unchanged. The skill stays reachable by an agent unprompted and by other skills.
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

Spans stay as they are. The new Opus row gets all three system spans and `Browser / UI verification`, because the skill tells its reader to take spans literally.

| Place | Now | Then |
| --- | --- | --- |
| Verification, end of the family paragraph | "The owner currently selects no Opus verification row." | removed |
| Verification, browser paragraph | "OpenAI Astra `medium` or OpenAI Terra `high` is preferred for browser and UI verification work when the listed scope, effort and actual tools fit (use Astra `high` or Neon `high` for non-browser verification; Terra is browser/UI verification only, never implementation)." | "OpenAI Terra is for browser and UI verification only, never implementation or other verification." |
| The same paragraph, last sentence | "This routing preference grants no browser, desktop or write access." | "Choosing a row grants no browser, desktop or write access." |
| `delegation-examples.md`, browser case | "Use a browser/UI verification catalog row from `SKILL.md` when the browser/computer tools and grant exist." | "Use a Verification catalog row from `SKILL.md` whose span includes browser/UI verification when the browser/computer tools and grant exist." |
| Native tasks, inheriting a model | "an `exact-steps` Operator (Luna/Hydrogen)" | "an `exact-steps` Operator" |
| Native tasks, host limits | "Luna and Hydrogen remain Operator-only" | "the models in the Operator table remain Operator-only" |
| Plugin `AGENTS.md`, line 7, last sentence | "Do not wake Claude agents while the owner's token restriction remains in force." | removed |

**To end the pause:** delete "(paused)" from the four rows and the sentence about Astra. Who goes first, and whether browser checks prefer Astra or Terra again, is then a separate choice.

## Decisions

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

## Settled before the review

- **Browser checks:** the same Verifier as everything else (D8).
- **Reviewer version:** the owner named none, so the row stays "Claude Opus" (D2).
- **Helpers of an Astra session that already runs:** no rule is added.

## Coordination

- **Base:** `main` at `2ffb13ac`. No open pull request edits the same lines on that base; one older open pull request (#280) carries earlier versions of the same manifests.
- **Release:** `sunstack-workflow-v2` 0.28.2 in its three manifests and the three marketplace files, and one changelog entry, which names the line removed from the plugin's `AGENTS.md`. Refresh the plugin in every client after merge.
- **Tests:** none asserts the line-up, so none changes and none is added.

## Review record

**Design review, 31 December 2026,** of the set at `bb028c2b`, by two Gemini Neon reviewers with no part in writing it. Decision: `accepted-to-implement`, with three small repairs, all made in this set.

| Finding | Result |
| --- | --- |
| D1 said that no row moves, but Astra's and Luna's do | Accepted; D1 and D3 corrected |
| The verification part didn't name the packaging checks | Accepted; added |
| The verification part said who arranges the review and who starts agents | Accepted; removed |
| Helium as the first Operator row is not the owner's choice | Rejected: the owner said "Helium, not Hydrogen" about the Operator in the line-up they had just been shown |

The run is implemented. Its implementation review is still to come.
