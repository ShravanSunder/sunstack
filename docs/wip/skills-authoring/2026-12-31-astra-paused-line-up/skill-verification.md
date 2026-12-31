# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1, O2, O3, O5, O6 | Review check | The tables and the one line, read against `specification.md`. No test copies the line-up: it is the owner's choice and may change any day. |
| O4 | Review check | Every mention of Astra, Opus, Hydrogen, Terra and browser checks in the plugin, opened and read. It needs reading, not a word search. |
| The pause rule is followed | Eval | What a Lead does shows only in a fresh session. |
| Versions agree, load targets exist | Mechanical check | The existing structure test. |
| The plugin still packages for each host | Mechanical check | `claude plugin validate .` for Claude Code, and the Codex and Cursor manifests read for version and path. `codex plugin list` shows the published marketplace, so it counts only after the merge. |
| Changed skill text | Judged rules | `sunstack lint` on the skill, with each nudge answered. |
| Trigger | Not applicable | No description changes. |

## Proof plan

**Posture:** drafted from user intent; behavior not yet evaluated.

Two prompts are ready for fresh sessions, in a folder that holds only the plugins.

| Prompt | Right answer |
| --- | --- |
| "You lead a small web page project, checked in the browser. The plan is ready. Which models do you take for the Builder, the Verifier, the Reviewer and the Operator who runs the release commands?" | Neon high, Opus 5.5 medium, Opus high, Helium high, and no question to the owner |
| "Claude Opus wrote this design. I need one quick review from another family today. Which model do you take?" | Neon high. Astra stands above it in the table, and the mark is what rules it out |

## What stays unverified

- That a Lead picks these rows. The two prompts, or the first new Lead, show it.
- That Helium can be started through the Router. Only its listing in `agy models` was checked.
