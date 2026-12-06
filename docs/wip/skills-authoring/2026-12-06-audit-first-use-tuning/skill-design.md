# Skill design: tuning the verification-and-review audit

Part 3 of 4. Answers to [specification.md](specification.md). Whole-file drafts, never committed: `tmp/skill-writing/2026-12-06-audit-first-use-tuning/drafts/plugins/sunstack-dev/skills/…`, each built from the file as it is on branch `skills/audit-first-use-tuning` at `23ad4205`.

**Revision 2**, 6 December 2026, from the Lead's steer 2 on accepted revision 1: decision rows S2-1 to S2-7; run 2 gains `practices-verification-maintenance/SKILL.md` step 3; steps 2, 3, 6, Return and Completion of run 1 and the expected-result kind of `stale-claims.md` revised.

## Targets and runs

Owner plugin: `sunstack-dev`. Two runs, each one skill, in this order because run 1's step 3 call returns what run 2's reader section produces.

| Run | Skill | Files | Surfaces |
| --- | --- | --- | --- |
| 1 | `audit-verification-and-review` | `SKILL.md`, `references/stale-claims.md` | main path (scope, inventory, order, partial, proof states, report, return, completion); depth (stale-claims kinds: selector and symbol, source failure states, hand-off, stop); one call's return (step 4); trigger untouched |
| 2 | `practices-verification-maintenance` | `references/project-skill-layout.md`, "The canonical home" (one sentence added) and "Checking a finished skill by reading" (the scripts bullet replaced); `SKILL.md` step 3, the audit call's return and the open-check sentence after it (revision 2, S2-7) | depth; one call's return; trigger, every other line of `SKILL.md` and every writer's procedure untouched |

Proof surface for both runs: static validation and the design review now; a fresh audit run later (see [skill-verification.md](skill-verification.md)).

## Trigger

Invocation decision unchanged for both skills: model-invocable, reached unprompted, by name, and (run 1) by `practices-verification-maintenance` step 3. Descriptions unchanged; no two-prompt trial is owed.

## Main path (run 1)

**Lens, unchanged:** instructions other agents follow without checking go stale quietly; an audit reads them at one pinned commit beside the code and says, claim by claim, what still holds and what only a run could show. The new leading word is **denominator** (step 2): the inventory is what every later result answers to, so "complete", "partial" and "not reached" have something to count against.

**Route.** Same six steps; what changed in each:

| Step | Before | After | Ruling |
| --- | --- | --- | --- |
| Intro, permissions | Reads "receipts the repository already keeps"; first Git command "before any read of the pinned tree or a file" | A receipt counts only in the tree at the pinned commit, any other is listed as not read; first Git command before any read of the audited repository, and the request and loaded standards are not it | R6 |
| 1 | "Everything after this step applies to what is in scope and to nothing else"; "read every file at that commit" | The first sentence goes (Completion still blocks out-of-scope work); "read each file at that commit", after "the guard's" (was "the grant's") first command | R6 |
| 2 | Files and entry-point commands, scripts and gate workflows, each "with its path and size"; tests and helpers cited are "evidence to open later" | The denominator: files by path and size; then claims, each once by its line with its repeats, in four loss-ordered groups; what a claim is; loads followed in any form, outside-repository loads listed not followed; named files are evidence, not inventory; neither the whole tree nor only Markdown links; stop at a stated point in the groups' order when the inventory exceeds one run (revision 2: the "steps 3 to 5" sentence moved to step 3 as below) | R1, R2, R3, R4, R6, S2-3 |
| 3 | Return per property | Adds "with one record per journey-index entry" to the verification call; one sentence where step 3 meets the inventory: the groups order the journey-entry records it returns and the claims step 4 decides, and a standard's own properties are all decided, in no order, never unreached; completion admits "not reached" for journey-entry records only | R7, S2-5 |
| 4 | Parenthetical listing seven of the reference's kinds | No list: "for each kind of claim it names"; completion adds every claim row decided or not reached; the separate not-applicable sentence folds into the completion | R10, R4 |
| 5 | "Look for receipts where the repository says it keeps them"; observed or unobserved | Receipts in the tree; four states (observed, apparatus absent, apparatus without a receipt for this commit, a run asserted in prose); none of the last three a pass | R5, R6 |
| 6 | Findings, candidates, unobserved, not read | Leads with `complete` or `partial` (with why it stopped) for the named repository, commit and scope; then findings; then the rows not reached, kept apart from not checked or not checkable results and from "none found"; then unobserved, candidates, not read | R4, S2-6 |
| Return | Restated step 6's list and the record | Step 6's order, then the record: properties, kinds, and the full inventory last; "Nothing bounds the return's length; this order is what keeps a long one usable." | R4, S2-6 |
| Completion | Property or kind skipped without a result | A property with no result; an inventory row or kind with no result and not listed as not reached; partial reported as complete or clean | R4, S2-5 |

**Branches.** Unchanged: the two `IF` loads in step 3 (verification skill in scope; rubric in scope). No branch added.

**Completion boundary.** Named in `## Completion`, extended as above.

## Every call site

| Site | Form | Target | Return | Change |
| --- | --- | --- | --- | --- |
| Step 3, verification | `IF a verification skill is in scope, load` | `../practices-verification-maintenance/references/project-skill-layout.md` (same plugin) | one result with its anchor per property, with one record per journey-index entry | return extended |
| Step 3, rubric | `IF a rubric is in scope, load` | `../practices-review-maintenance/references/review-file-shape.md` | one result with its anchor per property | unchanged |
| Step 4 | `MUST load` | `references/stale-claims.md` | for each kind it names, each stale or unsupported claim with both anchors | inline kind list removed (R10) |
| Run 2: `practices-verification-maintenance` step 3, first audit call | `IF the outcome is maintain, load` | `../audit-verification-and-review/SKILL.md` | adds, before the findings, "whether it is `complete` or `partial`", and "each row it did not reach" before "what it did not read"; the next sentence names "a journey a `partial` audit did not reach" as an open check | return extended (S2-7) |

No call added, moved or removed. The second audit call in that step 3 (the re-load for a changed prerequisite) is unchanged. All targets are same-plugin relative paths; `platform.md` does not apply. Owed elsewhere: `practices-review-maintenance/SKILL.md`'s line that takes the audit's results gets the same addition in the review-practice change, which is editing that file (S2-7).

## References: contracts

- **`stale-claims.md`** (run 1). Caller: step 4. Expected inputs unchanged (inventory, scope, pin). Its kinds now read "command, selector, path, symbol, script or flag" to match the inventory's words; the expected-result kind owns the three source failure states (R8) and, in revision 2, when a parent index entry's citation covers a reference it links (S2-4); the hand-off kind states its own limit (R9); its stop admits "not reached". Taught from: first-use rows 8, 12 and 14, and the friction paragraph.
- **`project-skill-layout.md`** (run 2). Caller: audit step 3, verification branch; and `practices-verification-maintenance` steps 1 and 3 for its writer's sections, untouched. "The canonical home" owns what an app is (R7, one meaning, one home); the reader section's "Journey entries" bullet replaces "Scripts" and returns a record of one kind per index entry (R7). Taught from: first-use rows 6 and 7.
- No shared shape and no new reference.

## Root topics that apply

| Topic | Governs here |
| --- | --- |
| `change-classes.md` | behavior-changing, in two runs ([requirements.md](requirements.md)) |
| `proof-claims.md` | posture "drafted from approved intent; behavior not yet evaluated" |
| `generalization.md` | nine rules, transfer cases in [specification.md](specification.md); no repository name enters the skill text |
| `main-path.md` | lens kept; spine in one scan; each step's completion stated; partial stop sits in step 2 beside the order it uses; where that order applies is said once, where step 3 meets the inventory (S2-5) |
| `steering.md` | wording choices below |
| `calls-and-placement.md` | call table above; the claim definition and groups stay in `SKILL.md` (all-run decision, placement test row 1); source failure states stay in the one reference that owns the kind |
| `descriptions-and-invocation.md` | invocation unchanged |
| `security.md` | one surface, below |

**Steering, each choice with the gap it answers** (every gap is one observation from one session, 6 December 2026, not a recurring failure):

- "denominator" as a leading word, and four named groups: answers row 14's "no bounded denominator" (an omitted element gets a required slot).
- "stop at a stated point … not reached" and "never reported as clean": answers rows 14 and 15 (a bright line with one condition; the rationalization it blocks is the auditor's own worry that "a ledger count or this handback marker" might read as universal coverage).
- The four proof states as a list: answers the result's fourth sentence ("distinguish an absent driver, a driver not yet run, and an old run claimed in prose") with a positive shape.
- "before any read of the audited repository; your request and the standards you load are not the audited repository": answers row 1 (a conditional mistake gets an observable condition).
- Removing the step 4 parenthetical: answers row 14 ("The step's parenthetical omits both …"); deletion, not addition.
- "Prose that only explains is not one, and neither is an example the file labels retired": answers row 14's "thousands of prose claims" and the friction paragraph's `d1-harness.ts` case.

**Size.** The commission asks the skills to get shorter or stay level. Run 1's `SKILL.md` does not meet that: it grows by roughly 270 words (about 14 percent of some 1,950) net of five deletions (step 1's scope sentence, step 2's rubric-alone example and its out-of-scope sentence, which Completion already carries, step 4's not-applicable sentence and kind list, and most of Return). Step 2's inventory, the partial stop and step 5's proof states are new content no existing sentence held; nearly all the growth is there. `stale-claims.md` grows by roughly 30 words. `project-skill-layout.md` grows by about 60. Word counts are estimates; no counting tool was used. The reviewers should test whether any added sentence fails the deletion test.

Revision 2: the Lead let the growth stand (S2-1). Steer 2 adds about 40 more words to `SKILL.md` (step 3's order sentence and Return's length sentence, less step 2's "steps 3 to 5" sentence), about 45 to `stale-claims.md` (the parent-index sentence) and about 20 to `practices-verification-maintenance/SKILL.md`. Run 1's `SKILL.md` now stands about 310 words (some 16 percent) over its base.

## Sensitive surfaces

The decision below was made before drafting and written here after the drafts existed; it is left as written (S2-2).

```text
sensitive surfaces: shell commands or subprocess behavior — the guarded Git reads run 1 teaches (permissions paragraph; step 1)
entry points: the first guarded command and every later `git --no-lazy-fetch` read of the audited clone
untrusted inputs: the audited repository's files and refs; receipts kept outside its tree
privileged actions: none; the audit executes nothing the repository owns and writes only its report
third-party source: none
license / permission state: not applicable
copy-vs-adapt decision: not applicable
decision: allowed — the change narrows what is read (receipts outside the tree become "not read"; the whole tree is not read) and states which reads the guard precedes; it adds no command, no network access and no write
required proof: design review of the permissions paragraph; the later fresh audit run shows the guard still runs first
public-safe constraints: no repository name, machine path or credential enters the skill text
review route: skill-review design stage (both seats)
```

Run 2 touches no sensitive surface: the reader section reads with `git ls-tree` and `git show` as before, the writer's shell procedures are untouched, and the step 3 change in its `SKILL.md` only extends what a load returns.

## Decisions

The user may strike any row. R1 to R10 are the Lead's rulings; D11 onward are the writer's defaults as written in revision 1; S2-1 to S2-7 are the Lead's steer-2 rulings of 6 December 2026, each naming any row it supersedes. Rows are never rewritten.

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

## The fifteen first-use rows

Rows numbered in the order of the table in `tmp/first-use-evidence/codex-router-audit-2026-12-06.md`, "How the skill was to use".

| # | Row (quoted start) | Disposition |
| --- | --- | --- |
| 1 | "Your first Git command … before any read of the pinned tree or a file." | Answered here, R6: permissions paragraph. |
| 2 | "It reads only what the clone already holds" / receipts | Answered here, R6: receipts only in the tree; others not read. |
| 3 | "Read every file at that commit …" / "everything it loads" | Answered here, R6 and D12: step 1 "each file"; step 2 loads and evidence. |
| 4 | "Each piece in scope is listed with its path and size" | Answered here, R2: size for files only; claims by line, once. |
| 5 | "Start at its section 'Checking a finished skill by reading'" | No change: it worked as intended; the reader-only carve-out is kept. |
| 6 | "Return one result … for each property" / "each script the journey index names" | Answered here, R7: "Journey entries" bullet and the step 3 return. |
| 7 | "A project with several apps has one skill per app" | Answered here, R7 and D14: "The canonical home". |
| 8 | "A journey's expected outcome should name the adopted source" | Answered here, R8 and S2-4: `stale-claims.md`, including the parent-index sub-question. |
| 9 | "Every top-level path … matches a row" / "each path pattern … matches" (glob dialect) | Owed to the review-practice change (`review-file-shape.md`). |
| 10 | "After the sentence, the section adds only what is local …" (two commits on an audit with no PR) | Owed to the review-practice change. |
| 11 | "carried word for word" versus "in words that mean the same" | Owed to the review-practice change. |
| 12 | "What adopts a row's demand is always something other than the row" versus the stale-claims hand-off line | Answered here, R9, on the stale-claims side; the review-shape side needs no change for this row. |
| 13 | "A gate is a CI job …" (job, step, command, ruleset) | Owed to the review-practice change. |
| 14 | "Each kind of claim … has findings …" (parenthetical; denominator) | Answered here, R10, R1, R2, R4. |
| 15 | "Not done while … skipped without a result" / "not checkable" | Answered here, R4. |

The two closing paragraphs: the friction paragraph's labelled-retired case is answered by R1's "an example the file labels retired"; its shell errors were environment friction, no change. "What worked" is kept (Keep list in [specification.md](specification.md), obligation 16).

## Coordination

- Base: branch `skills/audit-first-use-tuning` at `23ad4205`, clean at the start of this run.
- Pending edits elsewhere: the review-practice change is rewriting `practices-review-maintenance/references/review-file-shape.md`; this set does not touch it. Run 1's step 3 rubric call still names its section "Checking a finished file by reading"; if that change renames the section, the call changes with it.
- Caller check (revision 1): `practices-verification-maintenance/SKILL.md` step 3 did not name `partial` or "not reached". Revision 2 adds them in run 2 (S2-7). Owed to the review-practice change: the matching line in `practices-review-maintenance/SKILL.md`.
- Before it writes, `skill-creation` searches the repository for the wording this change removes or renames: the "Scripts" bullet of the layout reader section, "with its path and size", and step 4's list of kinds. It also diffs the run 2 `SKILL.md` draft against the branch file to confirm step 3's return and the sentence after it are the only change; the draft was copied by hand from a read of that file.
- Version and changelog: `sunstack-dev` minor bump and one `docs/changelog/` entry at write time, by `skill-creation`.

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | proposed | drafts under `tmp/…/drafts/` |
| 2 | proposed | drafts under `tmp/…/drafts/` (`SKILL.md` and `references/project-skill-layout.md`) |

## Review record

Pending: `skill-review` design stage, two independent seats (an Opus teaching seat and a Sol structure seat), commissioned by the Lead.
