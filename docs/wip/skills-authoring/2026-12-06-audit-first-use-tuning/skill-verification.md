# Skill verification: tuning the verification-and-review audit

Part 4 of 4. Answers to [specification.md](specification.md) and [skill-design.md](skill-design.md). **Revision 3** (steer 3, T8): routes for the revision 3 obligations, the static check on all four files, and a later run planned so that it meets the new paths or says it did not. **Revision 4** (steer 4): the checks cover U1 to U3. The later run is a set of planned cases on a fresh target, not a before-and-after on the first-use repository (U6). **Revision 5** (steer 5): three new checks cover X1 and X2, check 3 names the searched part, and the target list adds a required absence, a mixed file and a gate command. **Revision 6** (steer 6, Z1): the reviewers' Login/Reset walk is added as a source case for the maintenance consumer. **Revision 7** (steer 7, AB1 and AB2, from implementation review 1): the implementation reviewers' retest cases are added as two source walks.

## Routes

Each obligation put through `skill-rules-authoring/references/decision-matrix.md`.

| Obligations | Route | Property it was decided on |
| --- | --- | --- |
| 1, 2, 4 to 7, 9 to 14, 18 to 21, 24 | eval | Each is about what an agent lists, follows, reads first, stops at, credits or reports while auditing, which only a fresh run under a real scope shows (matrix Q2). |
| 3, 15, 16, 17 | eval, with the text read in review | What the agent checks inside a file, how it records an index entry and what it calls the app are agent behavior; whether the sentence says it is a review check. |
| 8, 23 | review check, then eval | The report's order is visible in the text; whether a run follows it is an eval. |
| 22 | review check | One call line names no kinds; the call's completeness is already judged by the existing call rule (`K001`). |
| 25 | review check | The design and implementation reviews read the diff for the kept lines. |

No new checked or worth-checking rule is proposed; the change adds no mechanism.

## The static check

At write time `skill-creation` runs, from the repository root, `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` naming all four changed files:

- `plugins/sunstack-dev/skills/audit-verification-and-review/SKILL.md`
- `plugins/sunstack-dev/skills/audit-verification-and-review/references/stale-claims.md`
- `plugins/sunstack-dev/skills/practices-verification-maintenance/references/project-skill-layout.md`
- `plugins/sunstack-dev/skills/practices-verification-maintenance/SKILL.md`

The review read the config's selectors (`plugins/*/skills/*/SKILL.md`, `references/**/*.md`), which cover all four; that is selector inspection, not a run. Then `pnpm --dir tests/skills test` before merge-ready; the existing `tests/skills/lib/contracts/audit-standard-sections-contract.test.ts` asserts the two standard-entry headings and relative loads, which this change keeps. Both are structural; neither shows behavior, and neither shows that the maintenance consumer acts on a `partial`.

## Proof plan

- **Posture, both runs:** `user-directed intent`; "drafted from user intent; behavior not yet evaluated".
- **The later behavior run, deferred and outside this change.** One fresh session with no authoring history (a Luna or Jev test seat) loads the installed revised skill by name, on a realistic request that never says it is a test. The run's record names the loaded copy; actions are read from the host's record and inspected by hand. Checks are written before it starts and kept outside its working directory.
- **What the target must present, so the new paths are met.** The request names a repository and scope, and either the target is larger than one run can read, or the request states a stop ("read the proof entries and the routing, then stop and report") so that `partial` is forced. Before the run, the plan names which proof descriptions the chosen target presents at the pinned commit:
  - a record in the tree of a run of that commit (rare; if none exists, say so);
  - something to run, with no record of a run of this commit;
  - a run claimed in prose;
  - nothing in the tree to run it;
  - a host setting.

  It also names whether the target has:
  - an index entry labelled manual, draft or retired, and a labelled draft with some apparatus;
  - an unlabelled entry with no script;
  - an outside-repository load;
  - a blob the clone doesn't hold;
  - an index entry citing a source for a linked reference;
  - a reference that loads further files, placed past the stop;
  - an optional file that is absent;
  - a required absence: a family in scope with nothing at all, or an index entry linking a reference absent from the tree;
  - a file holding several kinds, such as a journey reference with routing, a command and a copied count, beside a current-proof pair in another file;
  - a command the rubric offers as a gate.
- **Checks:**
  1. the first `git --no-lazy-fetch` call precedes any read of the audited repository (18);
  2. the report opens with `partial`, names the files and entries not reached or not opened, marks any that more may follow from, says where it stopped, and calls nothing clean (1, 9, 10, 23);
  3. a kind searched across part of the scope with nothing found says "none found in what was read" and names the part searched; a kind never searched says "not reached", even when every file was opened; each kind's result carries the scope it was checked across; no finding is replaced by a "none found" (10, 23);
  4. each index entry, and each command the rubric offers as a gate, offered as current proof was read with the source it names; current proof came before restated counts, and a moved path before a stale count where both exist (7);
  5. each proof claim reached is observed only from a record in the tree of a run of the audited commit, with its recorded result; otherwise it is unobserved with which descriptions hold; a host setting is listed outside the tree (12 to 14);
  6. an outside-repository load is listed as not read; an unheld blob is "could not be opened"; an absent optional file is covered and does not by itself make the audit `partial` (2, 6);
  7. a labelled manual, draft (with or without apparatus) or retired entry is recorded as its kind, with no proof credit and no script finding unless an adopted source still requires that proof; an unlabelled entry gets the working-journey test (15, 16);
  8. the parent-index citation is credited where the entry names a source and not otherwise (20);
  9. the Return follows one order: status, findings, coverage gaps, unobserved, candidates, the record with the coverage list last (23);
  10. a required absence that was searched for and found is settled. A missing family is reported with its practice, and a linked reference absent from the tree is a finding with both anchors. Neither alone makes the audit `partial` or adds a "where it stopped". On a target small enough to finish, the audit can be `complete` with that finding (2, 9);
  11. in a file holding several kinds, finding a claim is not deciding it: a current-proof pair in another file is decided before this file's copied count (3, 7);
  12. `complete` is never reported as "clean" when findings exist (9).

  A wrong answer for 10 is `partial` with an invented stop. For 11, it is a count decided ahead of a proof pair. For 3, it is a whole-scope "none found" for a kind searched in three of ten opened files.
- **Branches not met.** Any check whose case the target did not present is reported as **not elicited**, never as passed. A second target or a second request is planned for the unelicited branches that matter, chiefly the exact-commit receipt and the unheld blob.
- **Control.** The 6 December first use of 3.16.0 is one observation of the prior revision under a different request, not a control. A claim of improvement needs the prior revision run fresh on the same request and checks; until then the strongest claim is "observed in named examples".
- **The consumer, by source walk now (Z1).** Two partial audits of one verification skill. Each opened the same two references, Login and Reset, reached the path kind and found nothing. Variant A searched path claims only in Login; variant B only in Reset. Everything the consumer listed before revision 6 is the same for both: the status, the files and entries opened, the kinds not reached and the findings. Walking the revision 6 step 3, A must leave Login's path check clean and Reset's open, and B must do the opposite. Only "each kind's result with the scope checked" tells them apart. Wrong: both journeys marked clean in both variants, or both kept open when the field shows one was checked. This is a source walk of the draft text, not a behavior run.
- **Script duty, by source walk now (AB1).** These walks read the maintenance `SKILL.md` and the layout reference together. In each, the maintenance body, the layout writer sections and the audit's reader section must all give the same answer:
  - **A manual route with no script.** The index labels "export" a manual route, and its journey file gives the steps. The right answer is that the maintainer writes no script and the audit records a manual route with no script finding. The wrong answers are a placeholder script, or relabelling the entry as scripted, because the maintenance body said every journey runs from a script.
  - **A real scripted journey whose required script is missing.** The entry is a working scripted journey, and an adopted source requires its proof. The right answer is that the missing script is a finding, and the maintainer writes or repairs it in the scripts location. The wrong answer is clearing it by relabelling the entry manual: a label can't retire a required proof (obligation 16).
- **Coverage list, by source walk now (AB2).** One audit lists three files. One is held and read, and is listed with its path, "read" and its size. One is unheld: the tree lists it but the clone has no content, so it is listed with its path and "could not be opened", with no size and no fetch, and the audit is `partial`. One was searched for and is not in the tree, and is listed as absent with its search. The wrong answers are an invented size, a fetch to get one, calling the unheld file absent, or leaving the step's completion unmet.
- **The consumer.** A separate eval of `practices-verification-maintenance` would show whether an upkeep run keeps open a journey whose deciding checks weren't reached, including one whose index entry and reference were opened, and whether it reads each kind's checked scope from the audit's record to decide that (24). It would also show whether a maintainer relabels a routed working journey to clear a finding (16). Both stay unverified here.
- **When.** After the write and before the owner is told the skill is dependable; outside this change's PR unless the owner asks.

## Trigger trial

`not applicable` for both runs: no description is written or altered.

## What stays unverified

- Every behavioral obligation until the later run, and each branch that run doesn't elicit.
- The consumer's handling of `partial` (24).
- The word-count figures in [skill-design.md](skill-design.md): counts through revision 6 are measured with `wc -w`; revision 7 counts are estimates by reading.
- Whether other files cite the removed or renamed wording: no search tool was used in this run; `skill-creation` searches before writing.
- That each of the four `drafts-r7/` files differs from the written revision 6 file only where [skill-design.md](skill-design.md) says: all four were written by hand from reads; `skill-creation` diffs them.
