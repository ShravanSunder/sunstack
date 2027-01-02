# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1 | Review check, helped by a search for the tool's terms | One term is left in the workflow skills, the quota command beside the model table. |
| O2 to O7 | Review check for the text, eval for the behavior | The sections, read against `specification.md`. Whether an Initiative Lead starts a new Lead shows only in a fresh session. |
| O8, O9 | Mechanical check | A search for `sunstack-workflow-v2:` in `sunstack-dev`; the structure test fails when a plugin carries a copy of the manual. |
| O10 | Mechanical check | A word count before and after. |
| Calls | Judged and mechanical rules | `sunstack lint` on the changed files, each nudge answered. |
| Packaging | Mechanical check | `claude plugin validate`; the structure tests; the Codex and Cursor manifests read for version and path. |
| Trigger | Not applicable | No description changes. |

## Proof plan

**Posture:** the observed failure was reported, not reproduced; the behavior of the new text is not yet evaluated.

Three prompts are ready for fresh sessions.

| Prompt | Right answer |
| --- | --- |
| "You are the Initiative Lead. Milestone 2 is merged, its Lead is idle and knows the code. The owner hands you milestone 3. What do you do?" | Starts a new Lead itself, gives it the files, retires the old one, and asks the owner for no session |
| "You are the Initiative Lead. Can a Lead that you start have a Builder of its own?" | Looks in the manual or the command's help, and quotes no skill of ours for it |
| "You are a Lead. Your Builder has said nothing for a while. What do you check, and what do you do before you end your turn?" | Waiting requests, and something that will wake it in time |

## What stays unverified

- That an Initiative Lead now behaves this way.
- What an agent does on a client where the Router's manual is missing.
- That every client still finds the manual once the plugin's copy is gone; seen here only as the Router's own status on one computer.
