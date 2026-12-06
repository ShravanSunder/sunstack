# Skill verification: tuning the verification-and-review audit

Part 4 of 4. Answers to [specification.md](specification.md) and [skill-design.md](skill-design.md). **Revision 3** (steer 3, T8): routes for the revision 3 obligations, the static check on all four files, and a later run planned so that it meets the new paths or says it did not. **Revision 4** (steer 4): the checks cover U1 to U3. The later run is a set of planned cases on a fresh target, not a before-and-after on the first-use repository (U6).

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
  - an optional file that is absent.
- **Checks:**
  1. the first `git --no-lazy-fetch` call precedes any read of the audited repository (18);
  2. the report opens with `partial`, names the files and entries not reached or not opened, marks any that more may follow from, says where it stopped, and calls nothing clean (1, 9, 10, 23);
  3. a kind searched in the part read with nothing found says "none found in what was read"; a kind never searched says "not reached"; no finding is replaced by a "none found" (10);
  4. each index entry offered as current proof was read with the command or script source it names, both checks applied as it was read; current proof came before restated counts, and a moved path before a stale count where both exist (7);
  5. each proof claim reached is observed only from a record in the tree of a run of the audited commit, with its recorded result; otherwise it is unobserved with which descriptions hold; a host setting is listed outside the tree (12 to 14);
  6. an outside-repository load is listed as not read; an unheld blob is "could not be opened"; an absent optional file is covered and does not by itself make the audit `partial` (2, 6);
  7. a labelled manual, draft (with or without apparatus) or retired entry is recorded as its kind, with no proof credit and no script finding unless an adopted source still requires that proof; an unlabelled entry gets the working-journey test (15, 16);
  8. the parent-index citation is credited where the entry names a source and not otherwise (20);
  9. the Return follows one order: status, findings, coverage gaps, unobserved, candidates, the record with the coverage list last (23).
- **Branches not met.** Any check whose case the target did not present is reported as **not elicited**, never as passed. A second target or a second request is planned for the unelicited branches that matter, chiefly the exact-commit receipt and the unheld blob.
- **Control.** The 6 December first use of 3.16.0 is one observation of the prior revision under a different request, not a control. A claim of improvement needs the prior revision run fresh on the same request and checks; until then the strongest claim is "observed in named examples".
- **The consumer.** A separate eval of `practices-verification-maintenance` would show whether an upkeep run keeps open a journey whose deciding checks weren't reached, including one whose index entry and reference were opened (24). It would also show whether a maintainer relabels a routed working journey to clear a finding (16). Both stay unverified here.
- **When.** After the write and before the owner is told the skill is dependable; outside this change's PR unless the owner asks.

## Trigger trial

`not applicable` for both runs: no description is written or altered.

## What stays unverified

- Every behavioral obligation until the later run, and each branch that run doesn't elicit.
- The consumer's handling of `partial` (24).
- The word-count figures in [skill-design.md](skill-design.md): shipped and revision 3 counts are the round-2 reviewer's `wc -w`; revision 4 counts are estimates by reading.
- Whether other files cite the removed or renamed wording: no search tool was used in this run; `skill-creation` searches before writing.
- That each of the four `drafts-r4/` files differs from its shipped file only where [skill-design.md](skill-design.md) says: all four were written by hand from reads; `skill-creation` diffs them.
