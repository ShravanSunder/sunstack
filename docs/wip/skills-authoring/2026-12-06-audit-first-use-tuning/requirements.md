# Requirements: tuning the verification-and-review audit after its first real use

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

**Revision 3**, 6 December 2026: the Lead's steer 3 (`tmp/skill-writing/2026-12-06-audit-first-use-tuning/steer-3.md`) after design review round 1. Revision 2 had added the steer-2 rulings to revision 1. Revision 3 withdraws the claim inventory and the four ordered groups. Its rulings are decision rows T1 to T8 in [skill-design.md](skill-design.md).

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:audit-verification-and-review` (a coverage list of files and journey entries, what is followed, one reading order with a stop, `complete` or `partial`, one rule for proof), its reference `references/stale-claims.md`, the reader section and two definitions of `practices-verification-maintenance`'s `references/project-skill-layout.md`, and the return of that practice's step 3 call into the audit. No trigger or ownership boundary changes.
- **Run kind:** `update`, in two runs, one per skill.
- **Reusable behavior:** This skill helps agents reliably audit a repository's review rubric and verification skill by reading only, so that an audit that did not finish says so and names what it didn't reach, and no run nobody recorded is credited.

## The need and the success definition

`audit-verification-and-review` merged on 6 December 2026 (3.16.0) after a text-only review. The same day one Sol session loaded the installed skill by name and audited one large real repository's review file, review skill and verification skill, reading only. It returned sixteen findings; the Lead reopened the most serious at source and it holds. The auditor also listed fifteen places where the skill made it guess, each with the quoted line.

The owner's words, 6 December 2026: "can I depend on them to be audit and use? can I use them now?" He wants the skill dependable; he did not ask for a census. Success, in the Lead's reading of those words at steer 3: the audit says honestly when it did not finish, and never credits a run nobody recorded. Observably: on a repository larger than one run can read, the audit reads current proof first, stops where it must, reports `partial` with the files and journey entries it did not reach or could not open, says "none found in what was read" rather than "none found", and marks a journey or command observed only from an in-tree receipt of a run at the pinned commit. The fifteen guesses are answered by the skill text or recorded as owed to the change that owns them.

## Who reaches the skill, and when

- An agent unprompted, or a person by name, when asked whether a repository's review rubric or verification skill is still accurate (unchanged).
- `practices-verification-maintenance` step 3 on upkeep. Its return now takes `complete` or `partial` and the files and journey entries not reached or not opened, and keeps a journey whose index entry or reference file wasn't reached open.
- `practices-review-maintenance`, whose matching line is owed to the review-practice change.
- The audit loads the layout reference's reader section; that is run 2's target.

## Evidence

Each signal is one observation from one session on one repository, or one review round. None is a recurring failure, and none was reproduced.

| Signal | Date | Source |
| --- | --- | --- |
| First real use of the installed 3.16.0 skill on one large repository | 2026-12-06 | `tmp/first-use-evidence/codex-router-audit-2026-12-06.md`, "The result in five sentences" and "The entries" |
| Fifteen quoted lines where the auditor had to guess | 2026-12-06 | same file, "How the skill was to use" |
| What the auditor was asked | 2026-12-06 | `tmp/first-use-evidence/commission.md` |
| The Lead's rulings: R1 to R10, S2-1 to S2-7, T1 to T8 | 2026-12-06 | `tmp/skill-writing/2026-12-06-audit-first-use-tuning/commission.md`, `steer-2.md`, `steer-3.md` |
| Design review round 1 of revision 2: nine accepted findings S01 to S09, nineteen teaching candidates | 2026-12-06 | `tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md`, `opus-teaching/candidates-1.md` |

## Authoring basis

`user-directed intent`: the Lead's rulings, under the owner's request for a dependable skill. The first-use rows and the review findings are signals; no causal fix is claimed.

## Non-goals

- No claim inventory, no claim counting, and no fixed order beyond the one reading order (T1, T3).
- `practices-review-maintenance/references/review-file-shape.md` and `practices-review-maintenance/SKILL.md` are not edited; first-use rows 9, 10, 11 and 13 and the review practice's consumer line are owed to the review-practice change.
- No new mechanism: no script, schema, checked rule, tool or new reference.
- The descriptions and triggers of both skills stay as they are.
- In `practices-verification-maintenance/SKILL.md`, only step 3's first audit call and the sentence after it change. In `project-skill-layout.md`, only one sentence in "The canonical home", one in "What goes where", and the reader section change.
- No behavior run in this change (see [skill-verification.md](skill-verification.md)).
- The return's length is not bounded; its order keeps a long one usable (S2-6).
