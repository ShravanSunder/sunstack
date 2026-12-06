# Skill design: tuning the verification-and-review audit

Part 3 of 4. Answers to [specification.md](specification.md).

**Revision 3**, 6 December 2026, from the Lead's steer 3 (`tmp/skill-writing/2026-12-06-audit-first-use-tuning/steer-3.md`) after design review round 1 (`tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md`, `significant-rewrite`, `revise-first`; teaching handback `opus-teaching/candidates-1.md`). The claim inventory and the four ordered groups are withdrawn (T1, T3). Revision 3 drafts are rebuilt from the shipped files on this branch and live under `tmp/skill-writing/2026-12-06-audit-first-use-tuning/drafts-r3/plugins/sunstack-dev/skills/…`; the revision 2 drafts under `drafts/` are kept as the reviewed basis and are superseded (D18). Drafts are never committed.

## Targets and runs

Owner plugin: `sunstack-dev`. Two runs, each one skill.

| Run | Skill | Files | Surfaces |
| --- | --- | --- | --- |
| 1 | `audit-verification-and-review` | `SKILL.md`, `references/stale-claims.md` | main path (permissions paragraph, steps 1 to 6, Return, Completion); depth (stale-claims Return, expected-result kind, hand-off kind, stop); one call's return (step 3, verification branch) and one call's inline list removed (step 4); trigger untouched |
| 2 | `practices-verification-maintenance` | `references/project-skill-layout.md` ("The canonical home", one sentence; "What goes where", one sentence; the reader section's "Frontmatter and what goes where" clause and "Journey entries" bullet); `SKILL.md` step 3, the first audit call's return and the sentence after it | depth; one call's return; trigger and every writer's procedure untouched |

Proof for both runs: the static check on all four files and the design review now; a fresh behavior run later ([skill-verification.md](skill-verification.md)).

## Trigger

Unchanged for both skills; no two-prompt trial owed. The review's trigger-routing check confirmed no regression.

## Main path (run 1)

**Lens, unchanged:** instructions other agents follow without checking go stale quietly; an audit reads them at one pinned commit beside the code and says, for each claim it can check by reading, whether it still holds, and names what only a run could show. Revision 3 adds no leading word: "denominator" is gone with the inventory. The coverage list is what `complete` and `partial` count against.

**Route.** Same six steps.

| Step | Shipped | Revision 3 | Ruling |
| --- | --- | --- | --- |
| Permissions | "receipts the repository already keeps"; first Git command "before any read of the pinned tree or a file" | Receipts in the tree at the pinned commit; one kept anywhere else is listed as not read. First Git command "before any read of the audited repository; your request and the standards you load are not the audited repository." No command changes. | R6, T7 |
| 1 | "neither inventoried nor checked"; "Once the grant's first command"; "read every file" | "listed"; "the guard's"; "read each file". The scope sentence stays. | R6, D22 |
| 2 | "Inventory what exists, in scope": pieces by path and size, including entry-point commands and gate workflows; tests and helpers cited are evidence | "List what is in scope, then read it in order." The coverage list: each file in scope, including what a file tells its reader to load or run, and each journey-index entry. Evidence-only links are opened only to decide the citing claim; a governed config or runner is checked for what the rule text says; an outside target is listed as not read. Each file and entry ends as read, not reached or could not be opened. One reading order with a stop. | T1, T2, T3 |
| 3 | One result per property | The verification call also returns "a record of its kind for each journey-index entry read"; completion "for what was read" | R7, T3, T6 |
| 4 | Parenthetical listing seven kinds | One sentence on what is checked inside a file read; no kind list; completion adds "none found in what was read" for a kind searched in part of the scope. The separate not-applicable sentence goes; completion still names it with its scope. | T1, R10, T4, D20 |
| 5 | Receipts where the repository keeps them; observed or unobserved | Observed only with an in-tree receipt recording a run at this exact commit, its result carried and never upgraded; otherwise which of three hold, more than one if so; a host setting is an observation outside the tree; completion speaks only of claims reached | T5, T4 |
| 6 | Findings by what a reader loses | Opens with `complete` or `partial` and their tests; findings "in step 2's reading order" (said once) | T4, T3, S2-6 |
| Return | Repository, findings, candidates, unobserved, not checked, not read; then the record | `complete` or `partial` first; findings; not reached or not opened, and not checked or not checkable; unobserved; candidates; not read; then the record with the coverage list last | S2-6, T4 |
| Completion | Moving checkout; out-of-scope; property or kind skipped; … | Adds a file or entry on the coverage list with no result, and a partial reported as complete or clean; "inventoried" becomes "listed" | T4, D22 |

**Branches.** Unchanged: the two `IF` loads in step 3. No branch added.

## Every call site that changed

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Audit step 3, verification | `IF a verification skill is in scope, load` | `../practices-verification-maintenance/references/project-skill-layout.md` | one result with its anchor per property, and a record of its kind for each journey-index entry read | return extended (R7, T6) |
| Audit step 4 | `MUST load` | `references/stale-claims.md` | for each kind of claim it names, each stale or unsupported claim with both anchors | inline kind list removed (R10) |
| Maintenance step 3, first audit call | `IF the outcome is maintain, load` | `../audit-verification-and-review/SKILL.md` | adds "whether it is `complete` or `partial`" and "each file or journey entry it did not reach or could not open"; the next sentence names a journey "whose index entry or reference file a `partial` audit did not reach" as an open check | return extended (S2-7, adapted to T1's units by D24) |

Unchanged: the audit's step 3 rubric load, the maintenance practice's second audit call and every other call. No call added, moved or removed. All targets are same-plugin relative paths.

The audit's report is a result two skills consume (`practices-verification-maintenance` step 3 here; `practices-review-maintenance`, whose line is owed to the review-practice change). Its shape stays owned inline by the audit's step 6 and Return; no new shape reference.

## References: contracts

- **`stale-claims.md`.** Caller: audit step 4. Expected inputs: the coverage list, the scope and the pin. Return adds "none found in what was read" (T4). The expected-result kind owns the three source failure states (R8) and the parent-index rule (S2-4). The hand-off kind states its own limit (R9). The stop keeps the shipped "never implying that the unexamined part passed" and adds the partial case (T4).
- **`project-skill-layout.md`.** Callers: the audit's step 3 (reader section) and `practices-verification-maintenance` (writer's sections). "The canonical home" owns what an app is (R7). "What goes where" gains one writer-side sentence: an index entry that isn't a working scripted journey says which kind it is (T6, D19). The reader section's "Journey entries" bullet replaces "Scripts" (T6).

## Root topics that apply

| Topic | Governs here |
| --- | --- |
| `change-classes.md` | behavior-changing, two runs |
| `proof-claims.md` | "drafted from approved intent; behavior not yet evaluated" |
| `generalization.md` | rules and transfer cases in [specification.md](specification.md) |
| `main-path.md` | lens kept; the reading order and stop sit in step 2, beside the list they order; `complete` and `partial` are defined where they are reported |
| `steering.md` | each change names the finding or row it answers (decision rows) |
| `calls-and-placement.md` | call table above |
| `security.md` | one surface, below |

**Size, by reading, against the shipped files.** Audit `SKILL.md`: about 1,970 words shipped; revision 3 about 2,230, some 13 percent over (revision 2 was 16 percent by the reviewer's count). The growth is step 2's coverage list, what is followed and the reading order (about 100), step 5's proof rule (about 50), step 6's status test (about 35) and the permissions paragraph's receipt and guard boundary (about 20). `stale-claims.md`: about 1,320 shipped, about 1,440 revised. `project-skill-layout.md`: about 1,970 shipped, about 2,130 revised. `practices-verification-maintenance/SKILL.md`: about 2,655 shipped, about 2,690 revised. The shipped figures are the round-1 reviewer's `wc -w`; the revised ones are estimates by reading, with no tool.

## Sensitive surfaces

The contemporaneous decision is the writer's commission of 6 December 2026, `tmp/skill-writing/2026-12-06-audit-first-use-tuning/commission.md`, sixth ruling: the first guarded Git command precedes any read of the audited repository, and receipts count only in the tree. That was in writing before the first drafts. The formal row below was written into this set after the first drafts existed; it is left as written (S2-2, T7). Revision 3 changes no command: the guarded form, its first command and the no-fetch rule are as shipped.

```text
sensitive surfaces: shell commands or subprocess behavior — the guarded Git reads run 1 teaches (permissions paragraph; step 1)
entry points: the first guarded command and every later `git --no-lazy-fetch` read of the audited clone
untrusted inputs: the audited repository's files and refs; receipts kept outside its tree
privileged actions: none; the audit executes nothing the repository owns and writes only its report
third-party source: none
license / permission state: not applicable
copy-vs-adapt decision: not applicable
decision: allowed — the change narrows what is read (receipts outside the tree become "not read"; evidence-only links are opened only for the claim that cites them) and states which reads the guard precedes; it adds no command, no network access and no write
required proof: design review of the permissions paragraph; the later fresh run shows the guard still runs first
public-safe constraints: no repository name, machine path or credential enters the skill text
review route: skill-review design stage
```

Run 2 touches no sensitive surface.

## Decisions

The user may strike any row. R1 to R10 are the Lead's rulings; D11 to D17 the writer's defaults in revision 1; S2-1 to S2-7 the Lead's steer-2 rulings; T1 to T8 the Lead's steer-3 rulings; D18 onward the writer's defaults in revision 3. Each later row names any row it supersedes. Rows are never rewritten.

| # | Decision | Rationale |
| --- | --- | --- |
| R1 | The audit decides claims a reader would act on; explaining prose is not counted. Step 2. | Gives the inventory a closure test (row 14). |
| R2 | Inventory first: files by path and size, claims by the line that states them, once, with repeats; size only for files. Step 2. | A denominator, and no size for commands (row 4). |
| R3 | Decide proof, then routing and loads, then counts and lists, then links and names. Step 2's four groups; step 6's report order already matched. | A stopped audit has decided what costs a reader most. |
| R4 | `partial` or `complete`; partial never clean; "not reached" apart. Steps 2, 3, 4, 6; Completion. | Rows 14 and 15. |
| R5 | Three unobserved proof states, none a pass. Step 5. | The result's fourth sentence. |
| R6 | Guard before any read of the audited repository; follow loads and claims; receipts only in the tree. Permissions paragraph, steps 1 and 2. | Rows 1, 2 and 3. |
| R7 | One record of one kind per index entry; the app is the one the skill names, other processes are boundaries. Layout reference. | Rows 6 and 7. |
| R8 | Three source failure states; only the first two are findings. `stale-claims.md`. | Row 8. |
| R9 | The hand-off line is a consistency test, never a demand. `stale-claims.md`. | Row 12. |
| R10 | Step 4 names no kinds. | Row 14. |
| D11 | Group 2 holds local rules beside routing rows and loads; group 1 includes a job called a gate and the outcome a proof expects. | R1's list did not name local rules or gates, yet two stale-claims kinds and the step 3 rule checks need them as rows; R3's "links and names" is widened to "every other command, selector, path, symbol and link" so every claim falls in a group. |
| D12 | "Direct loads" read as loads the file states (in a link, a table or prose), followed through what they load; a file a claim only names is evidence, not followed further; a load leading outside the repository is listed, not followed. | Closes the read at the instructions a reader follows (row 3), and keeps installed shared skills, which are not the audited repository, out of the inventory. A one-hop reading is the alternative; the Lead may strike this row. |
| D13 | Partial-stop rule sits in step 2, beside the order it uses; reporting it sits in step 6. | Placement: the rule is all-run and belongs beside the decision it governs. |
| D14 | The "one skill per app" definition goes in "The canonical home", not the reader section. | One meaning, one home; the writer's steps and the reader both rest on it. |
| D15 | A manual route, draft or retired route is kept as its kind where the index says what it is, and broken where written as a working scripted step. | Rests on the existing "placeholders written as working steps" exclusion, so the reader brings no criterion of its own. Whether a manual route meets "the journey index naming each journey's script" is not ruled; flagged in the report. |
| D16 | Return now points at step 6's order instead of restating it. | Deletion that keeps the caller's contract: every item `practices-verification-maintenance` step 3 asks for is still named in step 6. |
| D17 | The parent-index question from row 7 ("whether a parent index citation applies to a reference with no own source") is not answered. | No ruling covers it; flagged in the report. |
| S2-1 (2026-12-06) | The growth of run 1's `SKILL.md` stands; no reviewed text outside this change is cut to pay for it. Supersedes the "shorter or level" aim for the denominator, partial status and proof states only. | They are new content; cutting unrelated reviewed text would widen the change. |
| S2-2 (2026-12-06) | The security record stays as written, with the sentence that the decision was made before drafting and written after. Not restaged. | Restaging would manufacture an order the files never had. |
| S2-3 (2026-12-06) | D11, D12 and D15 become the Lead's rulings: local rules and gates are claims with rows; a load is followed in whatever form the file states it, through what it loads; a labelled manual route, draft or retired route is kept as that kind and broken only where written as a working scripted step. Supersedes D11, D12, D15 as defaults; the text is unchanged. | The Lead accepted the writer's readings. |
| S2-4 (2026-12-06) | An index entry that names the adopted source for a reference it links covers that reference; an index that links a reference and names no source for it does not, and the reference then has no cited source, the first failure state. `stale-claims.md`, expected-result kind. Supersedes D17. | Answers row 8's open sub-question with the citation where a cold reader finds it. |
| S2-5 (2026-12-06) | The four groups order the journey-entry records step 3 returns and the claims step 4 decides; a standard's own properties in step 3 are few, all decided, unordered and never unreached. One sentence where step 3 meets the inventory; step 2's "Steps 3 to 5 decide the rows in the groups' order" is removed; step 3's completion and Completion follow. Refines D13. | Revision 1 left the mapping to the agent. |
| S2-6 (2026-12-06) | The return leads with `complete` or `partial`, then findings, then what was not reached and what was not checkable, and carries the full inventory last; nothing bounds its length. Step 6 and Return. Refines D16. | Order, not length, keeps a long return usable (the first use ran to 338 lines). |
| S2-7 (2026-12-06) | `practices-verification-maintenance/SKILL.md` step 3 takes `partial` and "not reached" from the audit and names a journey a partial audit did not reach as an open check; nothing else in that file changes. The matching line in `practices-review-maintenance/SKILL.md` is owed to the review-practice change. | The one in-scope consumer names what it now receives; the existing open-check rule already implied the outcome. |
| T1 (2026-12-06) | No claim inventory. The coverage list is each file in scope and each journey-index entry; each ends read, not reached, or could not be opened, kept apart. Nothing counts claims. One sentence says what is checked inside a file read. Audit steps 2 and 4. Supersedes R1's counting, R2, D11 and S2-3's "local rules and gates are claims with rows". | Review S01, S09: an agent can't build a claim census before reading the files, and can't count what it hasn't opened. |
| T2 (2026-12-06) | A file in scope's loads and run targets are followed; an evidence-only link is opened only for the claim that cites it; a governed config or runner is checked for what the rule text says; an outside target is listed as not read, its own result. Audit step 2. Supersedes D12 and S2-3's load-following clause. | Review S09 (teaching T8, T11). |
| T3 (2026-12-06) | One reading order, stated once in step 2: current proof; then what sends a reader somewhere or has them run something, a moved path before a stale count; then restated numbers and lists. Step 3's properties are decided for whatever was read. The report follows the same order, said once in step 6. Supersedes R3, D13 and S2-5. | Review S02, S08 (teaching T2, T3, T10). |
| T4 (2026-12-06) | `complete` when every file and entry on the coverage list was read and every kind has a result for the whole scope; otherwise `partial`, naming what wasn't reached or opened and where it stopped; "none found in what was read" for a kind searched in part; never clean. Step 5 speaks only of what was reached. Audit steps 4 to 6, Completion; `stale-claims.md` Return and stop. Supersedes R4's wording; keeps its intent. | Review S01, S02 (teaching T14, T16). |
| T5 (2026-12-06) | Observed only with an in-tree receipt recording a run at this exact commit; carry its result and boundary, never upgraded. Otherwise unobserved, naming which of three hold, more than one if so. A host setting is listed as needing an observation outside the tree. Audit step 5. Supersedes R5. | Review S03 (teaching T4). |
| T6 (2026-12-06) | The script and real-run properties apply to an entry presenting itself as a working scripted journey; manual, draft and retired entries are recorded as that kind, earn no proof credit, are not findings for lacking a script, and their current commands and paths are still checked; an unlabelled entry gets the working-journey test. Layout reader section; one writer sentence in "What goes where" (D19). Refines R7 and supersedes D15 and S2-3's kept-as-kind clause. | Review S04 (teaching T5). |
| T7 (2026-12-06) | The contemporaneous security decision is the writer's commission's sixth ruling, in writing before the drafts; the formal row was written after the first drafts; revision 3 changes no command. Sensitive surfaces section. Refines S2-2. | Review S07. |
| T8 (2026-12-06) | The static check names all four changed files; the later run must meet the new paths or say it did not. [skill-verification.md](skill-verification.md). | Review S05, S06 (teaching T17). |
| D18 | Revision 3 drafts go in `drafts-r3/`; revision 2's `drafts/` stay as the reviewed basis. | Reviewed artifacts are not overwritten; the design review copied revision 2 into its own folder, and this keeps both readable. |
| D19 | The sentence T6 allows outside the reader section is in "What goes where": "An index entry that is not a working scripted journey, such as a manual route, a draft with nothing to run yet or a retired route, says which it is." | Without it, the writer's "the journey index naming each journey's script" still reads as requiring a script for every entry, which is S04's collision; with it, the writer labels and the reader's working-journey test for unlabelled entries has a basis. |
| D20 | Step 4's separate "not applicable … different result from none found" sentence is deleted; step 4's completion still names "not applicable" with its scope as its own result. | Toward shipped length; the separation the first auditor praised stays in the completion list. |
| D21 | Step 2's "The list judges nothing" and "What is out of scope is not listed and its absence is not reported" are folded or dropped. | Step 3 owns absence; Completion already blocks out-of-scope listing. Toward shipped length. |
| D22 | "Inventory" becomes "list" throughout the audit and `stale-claims.md` ("the coverage list"). | T1 withdraws the inventory; one term for one thing. |
| D23 | Step 5's "Whether a job is required for merge is shown by the host's settings" is replaced by T5's host-setting sentence. | One home for the host-setting rule. |
| D24 | The maintenance consumer takes "each file or journey entry it did not reach or could not open" and treats a journey "whose index entry or reference file a `partial` audit did not reach" as an open check. | Adapts S2-7 to T1's units; answers teaching T7 (a reached index entry with an unread reference is not clean). |

## The fifteen first-use rows

Numbered as in the table of `tmp/first-use-evidence/codex-router-audit-2026-12-06.md`, "How the skill was to use". Each is one observation from one session.

| # | Row | Disposition at revision 3 |
| --- | --- | --- |
| 1 | First Git command "before any read of the pinned tree or a file" | Answered, R6: permissions paragraph |
| 2 | Receipts kept outside Git | Answered, R6, T5: in-tree only; others not read |
| 3 | "Read every file" against scope; links against loads | Answered, T2: step 1 "each file"; step 2 follows loads and run targets, evidence links only for their claim |
| 4 | "Path and size" for commands | Answered, T1: size only for files; commands are checked, not listed |
| 5 | Reader sections and writer's steps | No change: worked |
| 6 | Unit of a journey | Answered, T6 |
| 7 | One skill per app | Answered, R7 |
| 8 | Expected outcome's source | Answered, R8, S2-4 |
| 9 | Paths against patterns; glob dialect | Owed to the review-practice change |
| 10 | Two commits on an audit with no PR | Owed to the review-practice change |
| 11 | "Word for word" against "same meaning" | Owed to the review-practice change |
| 12 | Row adoption against the hand-off line | Answered, R9 |
| 13 | Gate as job, step, command or ruleset | Owed to the review-practice change |
| 14 | Step 4's short kind list; no bounded denominator | Answered, R10 (kind list); T1, T4 (a coverage list of files and entries, not a claim count, with `partial`) |
| 15 | Bounded completion; "not checkable" against unreached | Answered, T4 |

The friction paragraph's labelled-retired case is answered by step 4's "nor an example labelled retired at the line that labels it". "What worked" is kept.

## Coordination

- Base: branch `skills/audit-first-use-tuning`; the review pinned `51196a39`, and the shipped trees did not change from `23ad4205` (review receipt). Not re-checked in this run.
- Pending elsewhere: the review-practice change is rewriting `practices-review-maintenance/references/review-file-shape.md`; owed to it are first-use rows 9, 10, 11 and 13, and the matching consumer line in `practices-review-maintenance/SKILL.md` (S2-7). If that change renames "Checking a finished file by reading", the audit's step 3 rubric call changes with it.
- The page (`index.source.html`, `index.html`) in this folder was built from revision 2 and is stale; its rebuild is the Lead's.
- Before writing, `skill-creation` searches the repository for wording this change removes or renames ("Scripts" bullet of the layout reader section, "with its path and size", step 4's list of kinds, "Inventory what exists", "the grant's first command") and diffs each `drafts-r3/` file against its shipped file; all four were written by hand from reads of the shipped text.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | proposed | `drafts-r3/…/audit-verification-and-review/` |
| 2 | proposed | `drafts-r3/…/practices-verification-maintenance/` |

## Review record

| Round | Revision | Verdict | Decision | Record |
| --- | --- | --- | --- | --- |
| 1 | 2 | `significant-rewrite` | `revise-first` | `tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md` |
| 2 | 3 | pending | pending | — |
