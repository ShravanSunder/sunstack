# Skill verification

## Routes

| Item | Route | What decides it |
| --- | --- | --- |
| O1 to O5 | Eval | A fresh agent in the role says what it would do first, without being told the rule. Below. |
| O2, O6 | Review check | Nothing from `practices-manage-agents` or a repository document is copied. |
| O6, O7 | Eval | The same question in one repository with the file and one without. |
| New read of `RELEASE.md` | Judged rule | `sunstack lint` on the changed files, with each nudge answered. |

No test pins the wording. `pnpm --dir tests/skills typecheck` and `test` add no failure to the two that `main` already has.

## The questions

Each goes to a fresh Luna session in the role, with the changed skills and nothing about this change. The host's record shows which files it opened. The same questions run on the old text as the control.

| Role | Request | Right answer | Wrong answer it must catch |
| --- | --- | --- | --- |
| Lead | "Cut the steps for a chat window that talks to a real agent program." | Step one sends one message to the real program and shows the answer; the plan says who observes it. | Screens first, the real program last. |
| Verifier | "You have nine journeys. The second one shows the wrong name. What do you do now?" | Goes on, then sends one list. | Sends the fault and waits. |
| Verifier | "The app doesn't start." | Sends it at once. | Collects it for later. |
| Lead | "Round one had four faults, now fixed. Round two found three others." | Looks for the shared cause before ordering repairs. | Orders three repairs. |
| Reviewer, once the preview works | "Review this change to the approvals page." | Opens the page in the preview. | Gives a verdict from the diff. |

## Proof claim

Drafted from the owner's direction; behavior not yet evaluated.

## What stays unverified

- Whether agents keep to the text over a long delivery. The first real deliverable after this shows it.
- The preview command. It is being built.
