# Requirements: tuning the verification-and-review audit after its first real use

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

**Revision 3**, 6 December 2026: the Lead's steer 3 (`tmp/skill-writing/2026-12-06-audit-first-use-tuning/steer-3.md`) after design review round 1. Revision 2 had added the steer-2 rulings to revision 1. Revision 3 withdraws the claim inventory and the four ordered groups. Its rulings are decision rows T1 to T8 in [skill-design.md](skill-design.md).

**Revision 4**, 6 December 2026: the Lead's steer 4 (`steer-4.md`) after design review round 2 (`tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-2.md`, `targeted-revision`, `revise-first`, nine findings down to six). Its rulings are decision rows U1 to U6. The small coverage model stays.

**Revision 5**, 6 December 2026: the Lead's steer 5 (`steer-5.md`) after design review round 3 (`lead/verification-3.md`, `targeted-revision`, `revise-first`, six findings down to four, none new). Its rulings are decision rows X1 to X4. Each one rewords a sentence that already exists, and the audit's `SKILL.md` ends no larger than revision 4's 2,270 words.

**Revision 6**, 6 December 2026, from the Lead's steer 6 (`steer-6.md`) after design review round 4 (`lead/verification-4.md`, `targeted-revision`, four findings down to two). One ruling, Z1: the maintenance practice asks for each kind's checked scope and decides "clean" from it.

**Revision 7**, 6 December 2026, from the Lead's steer 7 (`steer-7.md`) after implementation review 1 (`tmp/skill-reviews/2026-12-06-tuning-implementation-review-1/lead/verification-1.md`, `targeted-revision`, ship `blocked`). It makes two rulings:
- **AB1:** the maintenance practice's own body no longer says every journey runs from a script.
- **AB2:** a file the clone can't open is listed without a size.

Neither changes what the design means. The need and success definition are unchanged.

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:audit-verification-and-review` (a coverage list of files and journey entries, what is followed, one reading order with a stop, `complete` or `partial`, one rule for proof), its reference `references/stale-claims.md`, the reader section and two definitions of `practices-verification-maintenance`'s `references/project-skill-layout.md`, and the return of that practice's step 3 call into the audit. No trigger or ownership boundary changes.
- **Run kind:** `update`, in two runs, one per skill.
- **Reusable behavior:** This skill helps agents reliably audit a repository's review rubric and verification skill by reading only, so that an audit that did not finish says so and names what it didn't reach, and no run nobody recorded is credited.

## The need and the success definition

`audit-verification-and-review` merged on 6 December 2026 (3.16.0) after a text-only review. The same day one Sol session loaded the installed skill by name and audited one large real repository's review file, review skill and verification skill, reading only. It returned sixteen findings; the Lead reopened the most serious at source and it holds. The auditor also listed fifteen places where the skill made it guess, each with the quoted line.

The owner's words, 6 December 2026: "can I depend on them to be audit and use? can I use them now?" He wants the skill dependable. He did not ask for a count of claims. That is separate from the first auditor's own suggestion of "a reproducible claim inventory" and a bounded denominator (first-use rows 4 and 14), which revision 1 built and the Lead withdrew at steer 3 because an agent cannot build it before reading the files.

Success, in the Lead's reading of the owner's words: the audit says honestly when it did not finish, and never credits a run nobody recorded. Observably, on a repository larger than one run can read, the audit:

- reads current proof first, each index entry or gate command with the source it names, and stops where it must;
- reports `partial` with the files and journey entries it did not reach or could not open, marking any that more may follow from;
- treats a file it searched for and did not find as settled, never as a reason for `partial`;
- says "none found in what was read" only for a kind it searched, naming where, and "not reached" for a kind it never searched; and returns each kind's result with the scope it was checked across;
- marks a journey or command observed only from a record in the tree of a run of the audited commit. The fifteen guesses are answered by the skill text or recorded as owed to the change that owns them.

## Who reaches the skill, and when

- An agent unprompted, or a person by name, when asked whether a repository's review rubric or verification skill is still accurate (unchanged).
- `practices-verification-maintenance` step 3 on upkeep. Its return now takes `complete` or `partial`, the files and journey entries not reached or not opened, the kinds not reached, and each kind's result with the scope checked (Z1). It counts a journey as clean only when the kinds that decide it were checked across the files and entries that hold its claims.
- `practices-review-maintenance`, whose matching line is owed to the review-practice change.
- The audit loads the layout reference's reader section; that is run 2's target.

## Evidence

Each signal is one observation from one session on one repository, or one review round. None is a recurring failure, and none was reproduced.

| Signal | Date | Source |
| --- | --- | --- |
| First real use of the installed 3.16.0 skill on one large repository | 2026-12-06 | `tmp/first-use-evidence/codex-router-audit-2026-12-06.md`, "The result in five sentences" and "The entries" |
| Fifteen quoted lines where the auditor had to guess | 2026-12-06 | same file, "How the skill was to use" |
| What the auditor was asked | 2026-12-06 | `tmp/first-use-evidence/commission.md` |
| The Lead's rulings: R1 to R10, S2-1 to S2-7, T1 to T8, U1 to U6, X1 to X4 | 2026-12-06 | `tmp/skill-writing/2026-12-06-audit-first-use-tuning/commission.md`, `steer-2.md`, `steer-3.md`, `steer-4.md`, `steer-5.md` |
| Design review round 1 of revision 2: nine accepted findings S01 to S09, nineteen teaching candidates | 2026-12-06 | `tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md`, `opus-teaching/candidates-1.md` |
| Design review round 2 of revision 3: six open (S01, S02, S04 narrowed; N01, N02, N03), nine teaching candidates | 2026-12-06 | same folder, `lead/verification-2.md`, `opus-teaching/candidates-2.md` |
| Design review round 3 of revision 4: four open (S01, S02, S04, N01, all narrowed), N02 and N03 closed, five teaching candidates F1 to F5 | 2026-12-06 | same folder, `lead/verification-3.md`, `opus-teaching/candidates-3.md` |
| Design review round 4 of revision 5: two open (S02 at the maintenance consumer; N01, page copy), S01 and S04 closed; ruling Z1 | 2026-12-06 | same folder, `lead/verification-4.md`; `steer-6.md` |
| Implementation review 1 of the written revision 6: I1 (maintenance script sentences), I2 (size for an unheld file), I3 (changelog, the Lead's); rulings AB1, AB2 | 2026-12-06 | `tmp/skill-reviews/2026-12-06-tuning-implementation-review-1/lead/verification-1.md`; `steer-7.md` |

## Authoring basis

`user-directed intent`: the Lead's rulings, under the owner's request for a dependable skill. The first-use rows and the review findings are signals; no causal fix is claimed.

## Non-goals

- No claim inventory, no claim counting, and no fixed order beyond the one reading order (T1, T3).
- `practices-review-maintenance/references/review-file-shape.md` and `practices-review-maintenance/SKILL.md` are not edited; first-use rows 9, 10, 11 and 13 and the review practice's consumer line are owed to the review-practice change.
- No new mechanism: no script, schema, checked rule, tool or new reference.
- The descriptions and triggers of both skills stay as they are.
- In `practices-verification-maintenance/SKILL.md`, only step 3's first audit call and the sentence after it change (S2-7, U2, Z1). Revision 7 adds two retained sentences, which take the working-scripted predicate: the opening paragraph's script sentence and step 3's script sentence (AB1). In `project-skill-layout.md`, only these change: in "The canonical home", one sentence and the diagram's script line (X3); in "What goes where", the label sentence, the sentence beside it, "working scripted journey" in two places, and the journey file's script clause (X3); and the reader section. `project-capability-generation.md` is not edited (U3; owed note in [skill-design.md](skill-design.md)).
- No behavior run in this change (see [skill-verification.md](skill-verification.md)).
- The return's length is not bounded; its order keeps a long one usable (S2-6).
