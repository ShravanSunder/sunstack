# Skill design: tuning the verification-and-review audit

Part 3 of 4. Answers to [specification.md](specification.md).

**Revision 3**, 6 December 2026, from the Lead's steer 3 (`tmp/skill-writing/2026-12-06-audit-first-use-tuning/steer-3.md`) after design review round 1 (`tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md`, `significant-rewrite`, `revise-first`; teaching handback `opus-teaching/candidates-1.md`). The claim inventory and the four ordered groups are withdrawn (T1, T3). Revision 3 drafts are rebuilt from the shipped files on this branch and live under `tmp/skill-writing/2026-12-06-audit-first-use-tuning/drafts-r3/plugins/sunstack-dev/skills/…`; the revision 2 drafts under `drafts/` are kept as the reviewed basis and are superseded (D18). Drafts are never committed.

**Revision 4**, 6 December 2026, from the Lead's steer 4 after design review round 2 (`lead/verification-2.md`, `targeted-revision`, `revise-first`; teaching handback `opus-teaching/candidates-2.md`). Rulings U1 to U6. Drafts are rebuilt from the shipped files under `drafts-r4/plugins/sunstack-dev/skills/…`; `drafts/` and `drafts-r3/` stay as reviewed bases. The audit's `SKILL.md` ends no larger than revision 3.

**Revision 5**, 6 December 2026, from the Lead's steer 5 (`steer-5.md`) after design review round 3 (`lead/verification-3.md`, `targeted-revision`, `revise-first`, six findings down to four; teaching handback `opus-teaching/candidates-3.md`). Rulings X1 to X4. Each rewords an existing sentence, and no mechanism is added. Drafts are under `drafts-r5/plugins/sunstack-dev/skills/…`; earlier folders stay as reviewed bases. Three files change: the audit `SKILL.md`, `stale-claims.md` and `project-skill-layout.md`. The maintenance `SKILL.md` is copied unchanged (D34). The audit's `SKILL.md` ends no larger than revision 4's measured 2,270 words.

**Revision 6**, 6 December 2026, from the Lead's steer 6 (`steer-6.md`) after design review round 4 (`lead/verification-4.md`, `targeted-revision`, four findings down to two). One ruling, Z1, which replaces D34. Drafts are under `drafts-r6/…`, copied from revision 5. Only the maintenance `SKILL.md` step 3 changes: its first audit call's return and the sentence after it.

**Revision 7**, 6 December 2026, from the Lead's steer 7 (`steer-7.md`) after implementation review 1 (`tmp/skill-reviews/2026-12-06-tuning-implementation-review-1/lead/verification-1.md`, `targeted-revision`, ship `blocked`; findings I1 and I2). It makes two rulings:
- **AB1:** the maintenance `SKILL.md` opening paragraph and step 3's script sentence take the working-scripted predicate.
- **AB2:** the audit `SKILL.md` step 2 completion stops asking for a size the clone doesn't hold.

Neither changes what the design means. Each makes a retained sentence agree with a rule the design already states: obligation 15 for AB1 and obligation 2 for AB2. Drafts are under `drafts-r7/…`, copied from revision 6 with only those three sentences changed. I3, the changelog, is the Lead's.

## Targets and runs

Owner plugin: `sunstack-dev`. Two runs, each one skill.

| Run | Skill | Files | Surfaces |
| --- | --- | --- | --- |
| 1 | `audit-verification-and-review` | `SKILL.md`, `references/stale-claims.md` | main path (permissions paragraph, steps 1 to 6, Return, Completion; revision 7: step 2's completion, AB2); depth (stale-claims Return, expected-result kind, hand-off kind, stop); one call's return (step 3, verification branch) and one call's inline list removed (step 4); trigger untouched |
| 2 | `practices-verification-maintenance` | `references/project-skill-layout.md`: "The canonical home", one sentence and (revision 5) the diagram's script line. "What goes where": the journey file's script clause (revision 5), the label sentence, the sentence beside it, and "working scripted journey" in the index and script sentences (U3). The reader section's "Frontmatter and what goes where" clause and "Journey entries" bullet. Also `SKILL.md` step 3: the first audit call's return and the sentence after it. In revision 7, `SKILL.md`'s opening paragraph and step 3's script sentence also change (AB1). | depth; one call's return; trigger and every writer's procedure untouched |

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

**Revision 4, on top of the table above:**

| Step | Revision 4 | Ruling |
| --- | --- | --- |
| 2 | "as far as it is found" is not added; instead a file that names further files or entries and wasn't read is named with "more may follow", nothing beyond it guessed. An outside target and an optional file shown absent are both covered. Current proof is "each index entry with the command or script source it names". "Steps 3 and 4 check each thing as read, not in two passes." An evidence-only file "is not listed". | U1, U2 |
| 4 | Completion: findings; "none found" with its search, or "none found in what was read" where only the part read was searched; "not reached" where never searched; not applicable; checked in step 3; "no finding gives way to a 'none found'". The settled-in-part clause moves to step 1, which already says it, and to `stale-claims.md`'s stop. | U2, D25 |
| 5 | "Runs show whether a journey works, a rule catches its miss or a gate rejects its case." Observed only when "the tree, where the repository keeps its receipts, holds a record of a run of the audited commit". The unobserved description says "no record of a run of this commit". The host-setting sentence is shorter. | U5, U6 |
| 6 | Decides `complete` (every file naming further files opened, every listed file and entry read or covered, every kind a whole-scope result) and `partial`; findings in step 2's reading order; "A candidate breaks nothing…"; "Give all of it in the order Return sets." | U1, U4 |
| Return | One list, in order: repository, commit, scope and status with where it stopped; findings; coverage gaps (not reached or not opened, marking any more may follow from; kinds not reached; not read; properties not checked or not checkable); unobserved; candidates; then the record, with the coverage list last | U4 |
| Completion | "a file, entry, property or kind of claim in scope has no result" (two clauses merged) | U4, D26 |

**Revision 5, on top of the tables above:**

| Step | Revision 5 | Ruling |
| --- | --- | --- |
| 2 | "an optional file not in the tree is absent: both are covered. Whether an absent piece matters is step 3's question, except for a family…" becomes "a file searched for and not in the tree is absent: both are covered, and neither makes the audit `partial`. Step 3 decides what an absence is: nothing owed; an absent family ("no review file", "no verification skill for this app") with the practice that creates one; or a finding where a file in scope names a missing path." | X1, D32 |
| 2 | Current proof: "an index entry or a gate command the rubric offers, with the source it names". "Steps 3 and 4 check each thing as read, not in two passes" becomes "Steps 3 and 4 check in this order, in one pass." | X2, D30, D37 |
| 4 | "Inside each file read, …, deciding claims in step 2's order: a current-proof pair elsewhere before this file's copied count." The `MUST load` return adds "its result with the scope checked". Completion: "each kind of claim in that reference has a result its stop allows, with the scope checked; no finding gives way to a 'none found'." | X2, D28 |
| 5 | "the tree, where the repository keeps its receipts, holds" becomes "the tree holds" | D31 |
| 6 | "The audit is `complete`, which is not "clean", when …" | X1, D33 |
| Return | The record's "the stale and unsupported claims with both anchors and the kinds marked not applicable" becomes "each kind's result with the scope checked and its stale or unsupported claims with both anchors" | X2, D29 |

**Branches.** Unchanged: the two `IF` loads in step 3. No branch added.

## Every call site that changed

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Audit step 3, verification | `IF a verification skill is in scope, load` | `../practices-verification-maintenance/references/project-skill-layout.md` | one result with its anchor per property, and a record of its kind for each journey-index entry read | return extended (R7, T6) |
| Audit step 4 | `MUST load` | `references/stale-claims.md` | for each kind of claim it names, its result with the scope checked (revision 5), and each stale or unsupported claim with both anchors | inline kind list removed (R10); return extended (X2) |
| Maintenance step 3, first audit call | `IF the outcome is maintain, load` | `../audit-verification-and-review/SKILL.md` | adds "whether it is `complete` or `partial`", "each file or journey entry it did not reach or could not open", (revision 4) "each kind it did not reach" and (revision 6) "each kind's result with the scope checked". The next sentence, at revision 6, reads "Decide clean from that scope: only a journey whose deciding kinds were checked across the files and entries holding its claims, and found clean, skips a second source check; any other, including one whose index entry and reference were opened but whose claims a `partial` audit did not search for a deciding kind, is an open check, returned as that gap." | return extended (S2-7, D24, U2, Z1) |

Unchanged: the audit's step 3 rubric load, the maintenance practice's second audit call and every other call. Revision 5 changed no maintenance call (D34). Revision 6 extends the first audit call's return with "each kind's result with the scope checked" and decides clean from it (Z1, replacing D34). No call added, moved or removed. All targets are same-plugin relative paths.

The audit's report is a result two skills consume: `practices-verification-maintenance` step 3 here, and `practices-review-maintenance`, whose line is owed to the review-practice change. Its shape is owned once, by the audit's Return (U4); step 6 decides each part and points at Return for the order. No new shape reference.

## References: contracts

- **`stale-claims.md`.** Caller: audit step 4. Expected inputs: the coverage list, the scope and the pin. Return adds "none found in what was read" (T4). The expected-result kind owns the three source failure states (R8) and the parent-index rule (S2-4). The hand-off kind states its own limit (R9). The stop keeps the shipped "never implying that the unexamined part passed" and adds the partial case (T4). In revision 5 the Return gives each kind's result with the scope it was checked across, names the part searched for "none found in what was read", and adds "not checked" for the part a limited scope leaves out (D36). The stop lists "not reached" among its unconditional results. Its partial case reads "when the audit stopped before a kind was checked across the whole scope", and it adds "opening a file is not checking every kind of claim in it" (X2). The stop is now the one list of kind results; the audit's step 4 points at it (D28).
- **`project-skill-layout.md`.** Callers: the audit's step 3 (reader section) and `practices-verification-maintenance` (writer's sections). "The canonical home" owns what an app is (R7). "What goes where" gains one writer-side sentence: an index entry that isn't a working scripted journey says which kind it is (T6, D19). In revision 4 it gains a second sentence beside it: a label says what the entry is today, an adopted obligation's missing apparatus stays open, and retiring the obligation goes to the expectation's owner, as the maintenance reference's triage has it. Its script and real-run requirements now name "working scripted journey" (U3). The reader section's "Journey entries" bullet replaces "Scripts" (T6). In revision 4 its draft kind is "a draft not yet usable (whether or not it has some apparatus)", and "Frontmatter and what goes where" says the script and real-run requirements apply to working scripted journeys only (U3). In revision 5 the canonical-home diagram reads "one self-describing script per working scripted journey". The journey file's contents end "…the gotchas and, for a working scripted journey, the script that runs it; a journey file for a manual route gives its steps and names no script" (X3).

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

**Size.** All counts through revision 6 were measured with `wc -w`; revision 6's are from the implementation review. Revision 7 figures are my estimates, counted against the measured revision 6 files, with no tool.

| File | Shipped | Revision 3 | Revision 4 | Revision 5 | Revision 6 | Revision 7 (estimate) |
| --- | --- | --- | --- | --- | --- | --- |
| audit `SKILL.md` | 1,973 | 2,278 | 2,270 | 2,262 | 2,262 (+14.6%) | about 2,271 (+15.1%) |
| `stale-claims.md` | 1,320 | 1,461 | 1,484 | 1,534 | 1,534 (+16.2%) | 1,534, unchanged |
| `project-skill-layout.md` | 1,969 | 2,141 | 2,205 | 2,226 | 2,226 (+13.1%) | 2,226, unchanged |
| maintenance `SKILL.md` | 2,655 | 2,688 | 2,702 | 2,702 | 2,724 (+2.6%) | about 2,728 (+2.7%) |

Revision 7 adds words in two files:
- the audit `SKILL.md` step 2 completion, about +9 (AB2): "with its path and size" becomes "with its path, how it ended and its size where the clone holds its content";
- the maintenance `SKILL.md`, +4 (AB1): "Each one runs" becomes "Each working scripted journey runs", +2; "each journey's script" becomes "each working scripted journey's script", +2.

Revision 6 added about 22 words to the maintenance `SKILL.md` (measured +22):
- "each kind's result with the scope checked," in the return: +7;
- the clean decision, 46 words before and 61 after: +15.

At revision 5, the audit `SKILL.md` spent words on these:

- step 2's absence sentence, about +7;
- the gate command, +4;
- step 4's ordering clause, +15;
- the per-kind scope in step 4's return, +7;
- "which is not 'clean'", +4;
- the Return record, +2.

It saves words here:

- step 4's completion now points at the reference's stop, −34 (D28);
- step 5's receipt location is cut, −6 (D31);
- "check in this order, in one pass", −2.

That revision 5 estimate was a net of about −3. The measured result was −8, within the cap. The steer puts no bound on the other three files. `stale-claims.md` grows because it is now the one home of the kind results.

## Sensitive surfaces

The contemporaneous decision is the writer's commission of 6 December 2026, `tmp/skill-writing/2026-12-06-audit-first-use-tuning/commission.md`, sixth ruling: the first guarded Git command precedes any read of the audited repository, and receipts count only in the tree. That was in writing before the first drafts. The formal row below was written into this set after the first drafts existed; it is left as written (S2-2, T7). Revision 3 changes no command: the guarded form, its first command and the no-fetch rule are as shipped. Revisions 4 to 7 change no command either. AB2 keeps the no-fetch rule as it is: a file the clone doesn't hold gets no size, rather than a fetch.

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

The user may strike any row. R1 to R10 are the Lead's rulings; D11 to D17 the writer's defaults in revision 1; S2-1 to S2-7 the Lead's steer-2 rulings; T1 to T8 the Lead's steer-3 rulings; D18 to D24 the writer's defaults in revision 3; U1 to U6 the Lead's steer-4 rulings; D25 to D27 the writer's defaults in revision 4; X1 to X4 the Lead's steer-5 rulings; D28 to D37 the writer's defaults in revision 5; Z1 the Lead's steer-6 ruling; AB1 and AB2 the Lead's steer-7 rulings, from implementation review 1. Each later row names any row it supersedes. Rows are never rewritten.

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
| U1 (2026-12-06) | The coverage list is what was found. A file that names further files or entries and wasn't reached or opened is named with "more may follow", and nothing beyond it is guessed or counted. `complete` needs every such file opened and every listed file and entry read. An optional file shown absent, and an outside target the rule says is not read, are covered and make no audit `partial`. Audit steps 2 and 6; Return. Refines T1 and T4. | Review S01, round 2 (teaching N8): discovery itself can stop, and a proven optional absence must not force `partial`. |
| U2 (2026-12-06) | Steps 3 and 4 are two checks on each thing as it is read, in step 2's order, not two passes; an index entry offered as current proof is read with the command or script source it names. On a stop, each kind reports for what was read: findings; "none found in what was read" only where searched in the part read with nothing found; "not reached" where never searched; a finding is never replaced by a "none found". The maintenance consumer counts a journey as checked only when its deciding checks were reached. Audit steps 2 and 4; `stale-claims.md` Return and stop; maintenance step 3. Refines T3, T4 and D24. | Review S02, round 2 (teaching N1, N2). |
| U3 (2026-12-06) | The script and real-run requirements apply to working scripted journeys, in the writer's standard and the reader section, in one wording ("working scripted journey"). The reader's "only to the entries the next bullet names" is replaced. The draft kind is "a draft not yet usable", whether or not it has some apparatus. A label says what the entry is today: where an adopted source still requires the proof, the missing apparatus stays open, and retiring the obligation goes to the expectation's owner (one sentence beside D19's). `project-capability-generation.md` line 41 is not edited (owed note below). Refines T6 and D19. | Review S04 and N03, round 2 (teaching N3, N7). |
| U4 (2026-12-06) | Return holds the whole report once, in order: repository, commit, scope and status; findings; coverage gaps (not reached, could not be opened, not read, kinds not reached, not checked or not checkable); unobserved; candidates; the records and the coverage list last. Step 6 decides each part and points at Return for the order. Supersedes D16 and S2-6's split between step 6 and Return. | Review N02 (teaching N6, N9). |
| U5 (2026-12-06) | Step 5's first sentence is compressed ("Runs show whether a journey works, a rule catches its miss or a gate rejects its case"), keeping its one distinction; the permissions paragraph's exception for the request and the standards stays. | Teaching N9: compress, don't delete. |
| U6 (2026-12-06) | The parts correct their own claims. The coordination line on the page is fixed. Sizes are the reviewers' measured figures, with revision 4 re-estimated and marked as an estimate. The proof rule reads "a record in the tree of a run of the audited commit". The later check is described as planned cases, not a before-and-after. The owner not asking for a count is kept apart from the first auditor's suggestion of a bounded list. The page is the Lead's to rebuild. | Review N01 (teaching N5). |
| D25 | Step 4's completion drops "a kind settled only in part names the part checked and returns the rest as not checked, with what it needs". Step 1 already returns a whole-app claim under a journey-limited scope as not checked, and `stale-claims.md`'s stop keeps the full sentence. | Toward revision 3's size while U2's new results enter; the rule stays in two homes that every run reads. |
| D26 | Completion's "a file or entry on the coverage list has no result" and "a property or a kind of claim in scope was skipped without a result" merge into "a file, entry, property or kind of claim in scope has no result". | The same test, said once. |
| D27 | Revision 4 drafts go in `drafts-r4/`; `drafts/` and `drafts-r3/` stay as reviewed bases. | Steer 4; reviewed artifacts are not overwritten. |
| X1 (2026-12-06) | A file or family searched for across the scope and not in the tree is settled as absent, whether optional or required. Step 3 decides what the absence is: nothing owed, an absent family with its owner note, or a finding with both anchors where something in scope names a missing path. It never makes the audit `partial` and never needs a "where it stopped". `complete` is not "clean". Only a file or entry left unopened or unreached, or a kind without a whole-scope result, makes `partial`. "Optional" leaves the covered sentence, and the rule is said once, in step 2. Refines U1. | Round-3 S01 (blocker) and teaching F1: a required absence could never be read or covered, so a finished audit was `partial`. |
| X2 (2026-12-06) | The partial case in `stale-claims.md`'s stop turns on whether a kind was checked across the whole scope, not on whether all its files were read. The stop's list includes "not reached". In a file holding several kinds, reading to find claims is not deciding them: claims are decided in step 2's order, one clause in step 4. Current proof includes a command the rubric itself offers as a gate. Return's record carries each kind's result and the scope it was checked across, so the maintenance deciding-checks rule has what it needs. There is no row per file and kind. Refines U2 and T4. | Round-3 S02 (blocker) and teaching F2, F3: opening every file is not checking every kind. |
| X3 (2026-12-06) | The layout's canonical-home diagram and its journey-file sentence take the working-scripted condition. A manual route's journey file gives its steps and names no script. The generation reference stays owed elsewhere. Refines U3. | Round-3 S04 and teaching F4. |
| X4 (2026-12-06) | The coordination line says the page embeds revision 5's four parts once the Lead has rebuilt it, and doesn't describe an earlier build. The Lead rebuilds the page and corrects its two sentences (P:36, P:40). Refines U6. | Round-3 N01 and teaching F5. |
| D28 | Step 4's completion points at `stale-claims.md`'s stop ("a result its stop allows, with the scope checked") instead of listing the kind results. Supersedes D25's trimmed list in step 4's completion; the rule stays whole in the reference. | Teaching F3: the parent list read as closed and left out "not checked". The reviewer accepted delegating to the reference over restoring a duplicate rule. This saves about 34 words, which pays for X1 and X2. |
| D29 | Return's record says "each kind's result with the scope checked and its stale or unsupported claims with both anchors", replacing "… and the kinds marked not applicable". | X2's per-kind scope; "not applicable" is one kind result among them. |
| D30 | Step 2's "Steps 3 and 4 check each thing as read, not in two passes" becomes "Steps 3 and 4 check in this order, in one pass." Refines U2's wording, not its rule. | "Each thing as read" invited deciding everything in a file on opening it, which is the reading X2 rules out. |
| D31 | Step 5's "where the repository keeps its receipts" is cut. | For size. The teaching seat and my report 4 offered it. The in-tree rule is carried by "the tree holds a record of a run of the audited commit" and by the permissions paragraph. |
| D32 | Step 2's finding for a missing named path is written "a finding where a file in scope names a missing path", without "with both anchors". "Step 3 decides" follows X1's wording. | Step 6 and Completion already require both anchors on every finding. A missing path named in a claim may also surface as `stale-claims.md`'s path kind in step 4; either way it is one finding with both anchors. |
| D33 | Step 6 reads "The audit is `complete`, which is not "clean", when …". | X1's "complete is not clean", said where the statuses are defined. |
| D34 | The maintenance `SKILL.md` is not changed in revision 5 and is copied unchanged into `drafts-r5/`. | X2: the consumer's rule has what it needs once Return's record carries each kind's checked scope; its return already keeps "what it checked and found clean apart from the rest". |
| D35 | Revision 5 drafts go in `drafts-r5/`; earlier folders stay as reviewed bases. | Steer 5. |
| D36 | `stale-claims.md`'s Return gives each kind's result with its checked scope, names the part searched for "none found in what was read", and adds "not checked" for the part a limited scope leaves out. | Its Return now matches its stop, the one list the audit points at (D28). |
| D37 | Step 2's current proof reads "an index entry or a gate command the rubric offers, with the source it names", replacing "each index entry with the command or script source it names". | X2's gate command, in about four more words. "The source it names" covers both the command or script source of an entry and the workflow behind a gate. |
| Z1 (2026-12-06) | In the maintenance practice's step 3, the first audit call's return names "each kind's result with the scope checked" beside what it already lists. The sentence after it decides "clean" for a journey from that scope: a journey is clean only when the kinds that decide it were checked across the files and entries that hold its claims. Two partial audits that opened the same files and differ only in which journey's claims were searched come out differently, and only that field tells them apart. There is no copy of the audit's Return, no new record and no second run. The verification part gains the reviewers' walk as a source case. Replaces D34. | Round-4 S02 and teaching G2: the audit produced the scope, but the consumer's listed return did not select it, so a literal upkeep run could clear a journey whose claims were never searched. |
| AB1 (2026-12-06; source: implementation review 1, I1) | The maintenance `SKILL.md` opening paragraph's "Each one runs from a self-describing script" becomes "Each working scripted journey runs from a self-describing script". Step 3's "Put each journey's script in the project's scripts location" becomes "Put each working scripted journey's script in the project's scripts location". Both use the layout reference's own predicate. The four kinds are not restated, nothing new is said about labels and adopted proof, and generation line 41 stays owed elsewhere. Neither line was in the accepted slice; this row covers them. | Obligation 15 and its manual-route case: the layout now limits scripts to working scripted journeys, and a manual route names no script. These two retained sentences still said every journey runs from a script, so a cold maintainer could add a placeholder script for a manual route. |
| AB2 (2026-12-06; source: implementation review 1, I2) | The audit `SKILL.md` step 2 completion reads: "each file in scope is listed with its path, how it ended and its size where the clone holds its content, or as absent with its search, and each journey-index entry found is listed". "How it ended" is read, not reached or could not be opened. The result words and the no-fetch rule are unchanged. | Obligation 2 and its could-not-be-opened case: the same step defines a listed path whose content the clone doesn't hold, and the permissions paragraph forbids fetching it. "Path and size" for every file could not be met without inventing a size or fetching. |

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

- Base: branch `skills/audit-first-use-tuning`. Round 1 pinned `51196a39` and round 2 pinned `d0ae5b07`, and the shipped skill trees did not change from `23ad4205` (review receipts). Not re-checked in this run.
- Pending elsewhere: the review-practice change is rewriting `practices-review-maintenance/references/review-file-shape.md`; owed to it are first-use rows 9, 10, 11 and 13, and the matching consumer line in `practices-review-maintenance/SKILL.md` (S2-7). If that change renames "Checking a finished file by reading", the audit's step 3 rubric call changes with it.
- The page (`index.source.html`, `index.html`) in this folder embeds revision 7's four parts once the Lead has rebuilt it (X4).
- Owed elsewhere (U3): `practices-verification-maintenance/references/project-capability-generation.md` line 41 ("The journey index names each journey's script…, and each script meets the script rules in the layout reference") is not edited. It sends the writer to the layout reference for the script rules, which now carry the working-journey scope. It needs its own edit if a create run, following it, writes a placeholder script for a manual or draft entry, or leaves a non-working entry unlabelled; or if a reviewer reading it beside the layout reference finds the two disagree on whether every index entry needs a script.
- Before writing, `skill-creation` searches the repository for wording this change removes or renames: the "Scripts" bullet of the layout reader section, "with its path and size", step 4's list of kinds, "Inventory what exists", "the grant's first command", and "each journey's script" in the layout reference. For revision 7, it diffs each `drafts-r7/` file against the written revision 6 file. The two references should match it exactly. The audit `SKILL.md` should differ only in step 2's completion, and the maintenance `SKILL.md` only in the opening paragraph's script sentence and step 3's script sentence. All four were written by hand from reads.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | implemented | Written on 6 December 2026 from the accepted `drafts-r6/…/audit-verification-and-review/` files, byte for byte (`cmp` against the round 5 frozen copies). No deviation. |
| 2 | implemented | Written the same way from `drafts-r6/…/practices-verification-maintenance/`. No deviation. |
| 1 and 2, revision 7 corrections | implemented | Written on 6 December 2026 from `drafts-r7/…`, byte for byte: AB2 in the audit `SKILL.md`, AB1 in the maintenance `SKILL.md`. The corrections go back to implementation review 1's review lead. |

## Review record

| Round | Revision | Verdict | Decision | Record |
| --- | --- | --- | --- | --- |
| 1 | 2 | `significant-rewrite` | `revise-first` | `tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-1.md` |
| 2 | 3 | `targeted-revision` (nine findings down to six) | `revise-first` | `tmp/skill-reviews/2026-12-06-audit-tuning-design-review-1/lead/verification-2.md` |
| 3 | 4 | `targeted-revision` (six findings down to four, none new) | `revise-first` | `…/lead/verification-3.md`; teaching `…/opus-teaching/candidates-3.md` |
| 4 | 5 | `targeted-revision` (four findings down to two, none new) | `revise-first` | `…/lead/verification-4.md` |
| 5 | 6 | `great` (two down to none, none new) | `accepted-to-implement` at `2cdbc668` | `…/lead/verification-5.md`; teaching `…/opus-teaching/candidates-5.md` |
| implementation 1 | 6 (written) | `targeted-revision`, ship `blocked` (I1, I2; I3 changelog) | revise-first; AB1, AB2 in revision 7 | `tmp/skill-reviews/2026-12-06-tuning-implementation-review-1/lead/verification-1.md` |
