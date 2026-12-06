# Requirements: tuning the verification-and-review audit after its first real use

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

**Revision 2**, 6 December 2026: the Lead's steer 2 (`tmp/skill-writing/2026-12-06-audit-first-use-tuning/steer-2.md`) on revision 1, which the Lead accepted as the base. Its rulings are decision rows S2-1 to S2-7 in [skill-design.md](skill-design.md).

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:audit-verification-and-review` (what the inventory holds, the order claims are decided in, a new `partial` result, what is read, the states of proof), the rules of its one reference `references/stale-claims.md`, the reader section of `practices-verification-maintenance`'s `references/project-skill-layout.md`, and (revision 2) the return of that practice's step 3 call into the audit. No trigger, description, plugin boundary or ownership boundary changes.
- **Run kind:** `update`, in two runs, one per skill (see [skill-design.md](skill-design.md)).
- **Reusable behavior:** This skill helps agents reliably audit a repository's review rubric and verification skill by reading only, when the material is too large to check every sentence, so that what the audit decided, what it did not reach and what only a run could show are never confused with a clean result.

## The need and the success definition

`audit-verification-and-review` merged on 6 December 2026 (3.16.0) after a text-only review. The same day one Sol session loaded the installed skill by name and audited one large real repository's review file, review skill and verification skill, reading only. The audit worked: it returned sixteen findings, and the Lead reopened the most serious at source and it holds. The auditor also listed fifteen places where the skill made it guess, each with the quoted line.

The owner's words, 6 December 2026: "can I depend on them to be audit and use? can I use them now?" Success, in those words: an agent can depend on the audit and use it now. Observably: on a repository whose material is larger than one run can check, the audit says what it counted, decides the claims that cost a reader most first, stops at a stated point when it must, and never reports an unfinished audit as clean; and the fifteen guesses the first auditor recorded are either answered by the skill text or recorded as owed to the change that owns them.

The owner has not asked for new mechanisms. The skills should get shorter or stay level in what an agent must hold, except for the denominator, the partial status and the proof states, whose growth the Lead accepted (S2-1).

## Who reaches the skill, and when

- An agent unprompted, or a person by name, when asked whether a repository's review rubric or verification skill is still accurate (unchanged).
- `practices-verification-maintenance` step 3, which loads the audit on upkeep with one app's verification skill as its only scope. Revision 2 adds `partial` and "not reached" to what that call returns, and names a journey a partial audit did not reach as an open check, which its existing rule already implied.
- `practices-review-maintenance`, whose matching line is owed to the review-practice change (S2-7).
- The audit loads `practices-verification-maintenance`'s `references/project-skill-layout.md` at its reader section; that section is the second run's target.

## Evidence

Each signal is one observation from one session on one repository. None is a recurring failure, and none was reproduced.

| Signal | Date | Source |
| --- | --- | --- |
| First real use of the installed 3.16.0 skill on one large repository: sixteen findings, the most serious confirmed by the Lead at source | 2026-12-06 | `tmp/first-use-evidence/codex-router-audit-2026-12-06.md`, "The result in five sentences" and "The entries" |
| Fifteen quoted lines where the auditor had to guess, and two closing paragraphs (friction that produced nothing; what worked) | 2026-12-06 | same file, "How the skill was to use" |
| What the auditor was asked: load by name, follow the skill, read only | 2026-12-06 | `tmp/first-use-evidence/commission.md` |
| The Lead's ten rulings on those rows | 2026-12-06 | `tmp/skill-writing/2026-12-06-audit-first-use-tuning/commission.md`, "The Lead's rulings" |
| The owner's question | 2026-12-06 | quoted in the Lead's commission, "The need, with its evidence" |

The real return was 338 lines for one repository; that length is context for the cost of a per-claim inventory, not a requirement.

## Authoring basis

`user-directed intent`: the Lead's ten rulings, under the owner's request for a dependable skill. The first-use rows are signals that motivated the rulings, not a reproduced failure: the auditor resolved each guess and the audit's result held. No causal fix is claimed.

## Non-goals

- `practices-review-maintenance/references/review-file-shape.md` is out of scope: a separate change in flight is rewriting it. Its four rows from the first use are recorded in [skill-design.md](skill-design.md) as owed to that change.
- No new mechanism: no script, schema, checked rule, tool or new reference.
- The description and trigger of both skills stay as they are.
- `practices-verification-maintenance/SKILL.md` other than step 3's audit return, and every section of `project-skill-layout.md` other than the reader section and the definition it rests on, stay as they are.
- `practices-review-maintenance/SKILL.md` is not edited here; its line that takes the audit's results is owed to the review-practice change.
- The return's length is not bounded; its order keeps a long one usable (S2-6).
- No behavior run in this change; a fresh audit run is a named later step (see [skill-verification.md](skill-verification.md)).
