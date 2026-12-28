# Skill design

## Runs

Fourth commit of the shared pull request, after `setup-repo`.

| Run | Skill | Surface | Change | Lands |
| --- | --- | --- | --- | --- |
| 1 | `plan-delivery` | depth: `references/steps-and-proof.md` | O1, O2 | now |
| 2 | `role-verifier` | main path: `SKILL.md`; depth: `references/working-with-builder.md` | O3, O6 | now |
| 3 | `role-lead` | depth: `references/working-with-verifier.md` | O4 | now |
| 4 | `role-initiative-lead` | main path: `SKILL.md` | O7 | now |
| 5 | `role-builder` | depth: `references/working-with-verifier.md` | O4 | now |
| 6 | `practices-verification` (`sunstack-dev`) | main path: "Return" | O3 | now |
| 7 | `role-reviewer` | main path: `SKILL.md` | O5 | later, when the preview command works |

Versions and the changelog entry are shared by all four commits.

## Where each rule lives

- **Roles in a plan:** `steps-and-proof.md` says who does what for a step. `practices-manage-agents` is named as the owner of forms, models and commissions, and nothing of it is copied.
- **`VERIFICATION.md`:** in `role-verifier`. It also says at which commit to read it, which three repositories now repeat in their own files. The Builder gets there through `AGENTS.md`.
- **`REVIEW.md`:** no new line. `practices-review` already finds the review file, and `role-reviewer` already loads it for code.
- **`RELEASE.md`:** in `role-initiative-lead`, the only v2 role that clears a release.
- **No such file:** both links ask first whether the file is there. Without one, everything works as it does today.

## Checked against neighbouring text

- **"The plan adds no check"** still holds. The thin first step serves rules the deliverable already scopes, and the observation uses their planned checks.
- **"The Implementer's own tests" and direct repairs** stay between Builder and Verifier. The change only says when the faults go over.
- **"Acceptance before outside review"** stays. The Reviewer's look at the preview doesn't supply missing proof.
- **A proof gap in acceptance** already needs "an explicit authorized scope decision". Who may give it is a repository rule and belongs in that repository's `REVIEW.md`.

## Surfaces

- **Trigger:** none changes.
- **Sensitive surfaces:** run 4 names a file with release steps and grants nothing. Run 7 has the Reviewer start a program: allowed, inside its existing grant and never against production.
- **Topics applied:** `change-classes`, `calls-and-placement`, `steering`, `generalization`, `proof-claims`.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | The Verifier's link goes into the role | The owner agreed that each role's skill names its document. The practice stays free of one repository layout. |
| D2 | No line for the Reviewer's link | It would repeat what `practices-review` does. |
| D3 | No limit on the number of rounds | The owner asked for a stop to look for the cause, not for a number. |

## Coordination

- **Base:** `main` at `bc5b904d`. The commits before this one rename two of these files.
- **An older, unmerged set of designs** (23 December) also edits `plan-implementation` and `working-with-verifier.md`. It proposes fixed limits of three rounds. It is not adopted.
- **Pull request #280** conflicts with `main` and edits `role-initiative-lead` and `role-lead`. It is left alone.

## Run status

Runs 1 to 6: `implemented`. Run 7: `proposed`, until the preview command works.

## Review record

Reviewed on 28 December 2026 by two reviewers from different model families. Accepted: a narrower condition for the thin first step, missing journeys built inside it, one list with entries, the Builder's pause, the policy read before the change, a shorter line in the step list. Rejected: "the earliest runnable step" in place of "the first", and an exit that lets the Reviewer name the product as uncovered. The owner's point is that the real run comes first and can't be written away.
