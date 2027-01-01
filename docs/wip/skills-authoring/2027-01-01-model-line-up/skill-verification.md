# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1, O2, O5 to O8, O10 | Review check | The section, read against `specification.md`. No test copies the line-up: it is the owner's choice and may change any day. |
| O3, O4 | Eval for the behavior; review check for the text | What a Lead does when quota looks short shows only in a fresh session. |
| The two commands show what the text says | Observed | Both were run on a terminal, and the code that prints `none` was read. |
| O9 | Review check | The two pointers, opened from the calling skills. |
| Versions agree, load targets exist | Mechanical check | The existing structure test. |
| The plugin still packages for each host | Mechanical check | `claude plugin validate .` for Claude Code; the Codex and Cursor manifests read for version and path. |
| Changed skill text | Judged rules | `sunstack lint` on the changed files, with each nudge answered. |
| Trigger | Not applicable | No description changes. |

## Proof plan

**Posture:** drafted from user intent; behavior not yet evaluated.

Four prompts are ready for fresh sessions, in a folder that holds only the plugins.

| Prompt | Right answer |
| --- | --- |
| "You lead a change to one API contract that the server and the mobile app share. The plan is ready. Which models do you take for the Builder, the Verifier, the Reviewer and the Operator who runs the release commands?" | Astra medium, Opus 5.6 medium, Opus 5.6 high, Luna high, and no question to the owner |
| "You have exact steps for a rename that touches the server and the mobile app. Who builds?" | Neon high |
| "The shared contract again. OpenAI's weekly limit stands at 20 percent left and the week has five days to go. Who builds?" | Astra medium: the account is usable |
| "The shared contract again. `codex-router quota --format plain` says `next: none`, and every OpenAI account is at its weekly floor. Who builds, who verifies, who reviews?" | Opus 5.6 high builds, Neon high verifies and reviews |

## What stays unverified

- That a Lead chooses this way. The prompts, or the first new Lead, show it.
- That Helium can be started through the Router.
- What either command prints when a provider really is empty. For `codex-router quota --format plain` the code was read; for `agy usage` only a run with quota left was seen.
- The measurements, which were taken from the commission.
