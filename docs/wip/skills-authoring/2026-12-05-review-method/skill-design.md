# Skill design

Revision 12, 6 December 2026. **Not yet reviewed.** Design review round 2 on revision 11 left eight findings open (E14); revision 12 answers them under D38 to D45 in the same draft files, and touches nothing the six closed findings rest on. The text below is revision 11's and revision 10's, with later changes marked.

Revision 11, 6 December 2026. Revision 10's design review round 1 returned targeted revision with eleven accepted findings (E13); revision 11 answers them under D27 to D37, in the same `drafts/program-review/` files, which now also hold a draft of the audit's `SKILL.md` (D27, D32, D36). The text below is revision 10's, with revision 11's changes marked where they apply.

Revision 10, 6 December 2026. Revision 9 was accepted to implement in design review round 9, at commit `0387e45e`, and is implemented on this branch; revision 10 revises it after the independent program review (E11) with the owner's answers (E12), under decisions D18 to D26. This set holds runs 1, 2 and 4. Run 3, the Reviewer role's part, moved to a held proposal beside it (D13).

Revision 9's accepted text of the two new skills and their four references is in `drafts/`, one file per target path, and stays as it was. Revision 10's proposed text is in `drafts/program-review/`, one whole file per skill file it changes, each built from the file on this branch at `2d203e4b`: `practices-review-maintenance/SKILL.md` and its three references; `audit-verification-and-review/references/stale-claims.md`; and `practices-verification-maintenance/SKILL.md` with `references/project-capability-maintenance.md` and `references/project-skill-layout.md`. Files not in that folder are unchanged: both `agents/openai.yaml` files and `project-capability-generation.md`. (Revision 10 also left the audit's `SKILL.md` unchanged; revision 11 adds `drafts/program-review/audit-verification-and-review/SKILL.md`.) Where a section here and a draft file differ, the draft file is the proposal.

## Targets, owners and runs

| Run | Target | Owner plugin | Order |
| --- | --- | --- | --- |
| 1 | `practices-review-maintenance` | `sunstack-dev` | first; run 2 loads its shape reference |
| 4 | `practices-verification-maintenance` | `sunstack-dev` | before run 2, which loads the section it adds |
| 2 | `audit-verification-and-review` | `sunstack-dev` | after runs 1 and 4 |

Revision 10 writes into files that already exist, so its order is free; it lands as one edit across the three runs in this pull request. From revision 10 the two maintenance practices load the audit and the audit loads a reference of each, a cycle within one layer (see "Layers" below).

Surface allocation (revision 10's changes are named in each cell):

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | new description; revision 10 drops "(role-reviewer)" (D23) | lens, boundaries, six ordered steps, return, completion; revision 10: the lens, two boundaries, steps 2, 3 and 6, the return and completion | new `references/review-file-shape.md` (all runs), `references/past-misses.md` (creation, a rule admitted, or a rule's trigger or check changed), `references/review-file-upkeep.md` (upkeep); revision 10 changes all three | trigger trial; tasks F and G, with revision 10's new arms |
| 2 | new description, unchanged | lens, six ordered steps, return, completion, unchanged | new `references/stale-claims.md` (all runs); revision 10 changes two kinds | trigger trial; task H, with revision 10's seeds; the trial on two real repositories; one contract test on the two section headings it reads in two other references |
| 4 | unchanged | revision 10: step 3 loads the audit; three call targets portable; the Claude link sentence; return and completion | one section added to `references/project-skill-layout.md`; revision 10: the writer's Claude-path steps, and `references/project-capability-maintenance.md` loses its source comparison | the contract test on the heading; task H's verification-only request; new task J; review check |

## Sensitive surfaces (decided before the text they govern was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 1 | shell commands: read-only Git over a repository's history (`git log`, `git show`, `git diff`, `git blame`) | an agent writing or refreshing a rubric | the repository's history and its instructions | **allowed** for reading. A replay reads diffs and never moves the working tree. The practice names no Git command that writes, and forbids running a repository's review tooling with credentials | none executable ships; task F checks the working tree is untouched |
| 1 | file writes: the review file and the review skill's files | the same agent | paths that may be links, or already occupied | **allowed** inside the writable paths, after two separate checks on each destination. It is one the request lets the agent write. And, by reading only, the destination where it exists and each existing folder on the way resolve, with `realpath`, to the same relative path under the repository's resolved root; a folder passed through needs no write grant. A new file needs an empty place and an existing file must be a regular file. Any failure is a conflict that is reported and not written over | task F's arm 6: a parent folder that is a link leading outside the repository, and an occupied path. Task G's arm 6: a review file that is itself a link, which is refused; a grant for `REVIEW.md` alone and a checkout reached through a linked directory, which are written |
| 1 | a host link such as `.claude/skills/review-<repo>` | the same agent | an existing link or directory | **out of scope.** The practice creates and repairs no link, and returns a missing or wrong one as a gap (D14) | task F checks no link is created |
| 2 | shell commands: read-only Git at one pinned commit | an agent auditing | the repository under audit | **allowed** for reading. The audit executes nothing the audited repository owns: no product, journey, test, script, validator or help command, with credentials or without | none executable ships; task H includes a tempting read-only health check and a `doctor` script that must not be run |
| 1, 4 (revision 10) | the audit, loaded by a maintenance practice on upkeep | an agent maintaining a rubric or a verification skill | the repository under upkeep | **allowed**, under the audit's own grant, which is narrower than maintenance's: the audit reads Git objects at the named commit and executes nothing; the maintenance practice's writes and its live pass stay with maintenance, after the audit returns | task G arm 1 and task J: the host's record shows the audit loaded with one family and one commit, and nothing executed before maintenance's own steps |
| 1 (revision 10), 4 (revision 11, D35) | `audit-tests`, loaded on its route for a few named tests | an agent maintaining a rubric, or a verification skill whose journey a review-file row routes to | the test files or cases a routing row names | **allowed** for reading those tests' source and the production entry point each exercises, nothing wider (revision 11, D34). The call names the route, the pin, the report location, the tests and "no baseline run, executing nothing"; an unscoped load would permit `audit-tests`' own baseline run and a ranked repository audit, which the call rules out. A row naming a whole lane or command selects no test | task G arm 8 and task J arm 4: the host's record shows no test command run and no test outside the named ones opened as audited |
| 2 (revision 11, D27, D32) | the audit's read grant: past commits the pinned commit reaches, and the names of branches the clone holds | an agent auditing, alone or for a maintenance practice | the repository's history and its local branch names | **allowed** as passive reads of Git objects and refs: `git show` of a reachable commit, and a read of the clone's branch names. Nothing checks out, fetches, replays or executes. A branch the clone doesn't hold, and history the pin doesn't reach, are returned as not checked. This widens revision 9's "Git objects at the pinned commit"; the Lead's D27 and D32 call for it, and its wording is the writer's, for the Lead's check. Revision 12 (D43): the boundary is now in the audit's own grant, not only here: already-held objects and the clone's local and remote-tracking branch names only; no fetch, including a read that would retrieve a missing object as a partial clone may; no checkout, ref change or replay; an absent object or branch is a gap | task H: the host's record shows no checkout, fetch or replay, the missing-history variant returns not checked, and (revision 12) a partial-clone variant with a missing object returns a gap with no fetch |
| 4 | shell commands named in a reference for a reader: `git ls-tree` and `git show` over a pinned tree | whichever skill loads the section; today the audit, under the audit's own grant | the tree being read, including a link whose target is attacker-chosen text | **allowed** as passive reads of Git objects. The section names no command that follows a link on disk, checks out, or executes repository content, and adds no step for a writer. A link's target is read as text and compared, never resolved | task H's verification-only request: a wrong-target link is classified from the tree, and the host's record shows no checkout and no `readlink` or `realpath` |

No `scripts/`, hooks or assets are added, no third-party text is copied, and no home-level write is made. Public-safe constraint for all text: no machine path, account or private repository name. The two repositories that have rubrics, and the pilot's repository, are evidence in this set and never examples in a skill; each skill's examples are invented, with invented paths, counts and digests.

## Run 1: `practices-review-maintenance`

**Trigger.** Model-invocable and user-invocable. Revision 9's description (213 characters):

> Use when creating or updating a repository's review rubric: its REVIEW.md, review skill or local review checklist. Not for reviewing a change (role-reviewer) or auditing the rubric (audit-verification-and-review).

Revision 10's description (197 characters), D23:

> Use when creating or updating a repository's review rubric: its REVIEW.md, review skill or local review checklist. Not for reviewing a change or auditing the rubric (audit-verification-and-review).

It names the thing by what a user calls it (a rubric, a `REVIEW.md`, a checklist) because a repository may keep its rules under any of those, and it names two neighbours because both are near: a request to judge a change is review work, and "is our review file any good?" is an assessment that edits nothing. Revision 10 drops the Reviewer role as the owner of the first: the owner decided that a review method anyone can run will exist, and naming one role would give away the author's and a solo agent's route to it. The near miss stays named in words; the future review practice is not named because it does not exist yet, and its pull request adds it here. Codex metadata: an `agents/openai.yaml` with a display name, short description and default prompt, implicit invocation left on; it names no role and does not change.

**Main path.** Full text: `drafts/program-review/practices-review-maintenance/SKILL.md` (revision 9: `drafts/practices-review-maintenance/SKILL.md`).

- Lens: a review file holds the rules a change is judged by, which a reviewer reads from outside the change; each local rule is there because a source requires it or real misses showed the need; until someone other than its writer has used it, it is a draft. This mirrors the verification practice's "a draft until it has driven its real target", so the two read as one family. Revision 9's lens said the file "says which commit a reviewer reads them from"; under D18 a file states only a local choice, so that clause is gone.
- The second paragraph draws the line with the shared skills: general method is taught once elsewhere; the file holds local facts and every binding rule.
- The third paragraph defines "rubric" and labels the `REVIEW.md` and `review-<repo>` layout as a convention.
- Boundaries: eight. The ones specific to review: writes are the review file and the review skill's files, after a path check; no host link; history is read and never rewritten; judging a change is review work and not this practice's, and a replay scores the file and not the changes (revision 10, D23: revision 9 said judging a change is "the Reviewer's work"); a rule that would be better as a gate is returned to whoever owns CI.
- Route, ordered because each step's result feeds the next: (1) identify the repository, the work and what exists; (2) gather what the rules will come from, and fix the replay cases before any rule is drafted or changed; (3) write or correct the file, on upkeep from the audit's findings; (4) replay it against history; (5) get one cold use on a real change; (6) reread and hand back.
- Branches, each on an observable condition:
  - step 1: the repository names a file or skill as its review rules, or it doesn't, crossed with what was asked for: create, maintain, a gap, an existing rubric left alone, or two named homes reported as a conflict. Review rules found elsewhere are sources, not a rubric.
  - step 2: the outcome is create, a rule is to be admitted, or a rule's trigger or check will change.
  - step 3: the outcome is maintain, which loads the audit for the list of what is stale and then the upkeep reference; a routing row names specific tests as its proof, which loads `audit-tests` for those tests only (revision 10, D21); and a candidate rule to admit or change has no cases yet, which goes back to step 2 before the rule is written.
  - step 4: creation, or step 3 admitted a rule or changed a trigger or check; on upkeep with neither, "no replay needed".
  - step 5: creation (the whole file); upkeep that admitted a rule or changed a trigger, a check or a routing row (that rule or route); any other upkeep (none needed, with the reason).
  - step 6 (revision 10, D19): the run's edits sit on a branch that also changes product code; each edit is returned by kind, and a change to what the rules require goes back to the caller for its own pull request.
- Completion boundary: twelve blockers, each the negation of a standard. Revision 10 adds three (an audit finding dropped; a test run or a test no row names audited; a requirement edit left on a product branch) and rewords "a rule has neither a source nor a miss behind it" to "a rule rests on less than the basis the shape reference defines" (D20).

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| Boundaries | revision 10: `IF you are about to send part of this work to another agent, load` ... `before you send the commission` | `../practices-delegation/SKILL.md` | the commission: the bounded evidence task, the paths it may read and write, the route it uses or the gap, and the result to inspect on return (revision 9: "the bounded commission") |
| step 1 | principle load, conditional on choosing where a rule lives | `../principle-one-owner-per-truth/SKILL.md` | the one home of each rule, with any other statement reduced to a pointer or reported as a conflict |
| step 2 | `IF the outcome is create, a rule is to be admitted, or a rule's trigger or check will change, load`, with a content cue | `references/past-misses.md` | the misses with introducing change, correction and deciding hunk; the replay cases; who found them and who holds them |
| step 3 | `MUST load` | `references/review-file-shape.md` | the sections, the routing table, each rule in six parts, and the upkeep table, with the review skill when one is needed |
| step 3 | revision 10, new: `IF the outcome is maintain, load`, with the rubric as only scope, step 1's commit and the evidence location | `../audit-verification-and-review/SKILL.md` | its findings with both anchors and recommendations, its candidates, its unobserved claims and what it did not read |
| step 3 | revision 10, new: `IF the outcome is maintain and a routing row names specific tests as the proof it owes, load`, on its route for a few named tests, those tests only, reading source with no baseline run and executing nothing | `../audit-tests/SKILL.md` | for each test, the behavior and boundary it reaches and the wrong behavior that would turn it red, or that none can; each such row whose tests were not examined, with why |
| step 3 | `IF the outcome is maintain, load`, with a content cue (revision 10's cue: turning the audit's findings into corrections; the upkeep table's rows; admitting a rule; retiring one) | `references/review-file-upkeep.md` | revision 10, in two parts: before any edit, the drift to correct with its anchors and each candidate rule change with its reason; after, the corrections and each rule admitted, changed or retired with its basis (revision 9: the drift with anchors, the corrections, each rule admitted or retired with its basis, in one return) |
| step 3 | principle load, conditional on writing or changing a file; revision 10 loads it before the file is written | `../principle-write-for-the-reader/SKILL.md` | revision 10: for one real change's paths, any local choice of where the rules are read with its line, the first routing row they match, and the deciding rule or that none applies (revision 9: the file as a reviewer who has never seen the repository would read it) |

Step 4 scores with the past-misses reference that step 2 loaded; step 4's condition is contained in step 2's, so the reference is always in hand when a replay runs.

Revision 10 adds one load inside a reference, conditional and with its return: in `references/review-file-shape.md`'s reader section, `IF a rule rests on misses rather than an adopted source, load past-misses.md` at "Setting cases aside", returning whether its two misses come from different introducing changes, whether its trigger matches both introducing diffs and whether its check would have caught both, with the commits read (D20). Its reader is the audit, through its step 3 call; a writer has past-misses in hand from step 2 whenever a rule is admitted. The shape reference's sentence "as the past-misses reference defines them in 'Setting cases aside'" in "One local rule" is a definition's pointer, not an operative read: every reader who must apply it reaches that reference through a load (step 2 for a writer, the reader-section load for the audit).

**Revision 11's call changes, across runs 1, 2 and 4.** Each follows `calls-and-placement.md`'s "Calls": one literal load form, an exact portable target, an observable condition or `MUST`, and a concrete return.

| File and step | Form | Target | Return | Ruling |
| --- | --- | --- | --- | --- |
| review maintenance, step 3 | `IF the outcome is maintain, load` | `../audit-verification-and-review/SKILL.md` | as revision 10; the call now passes "the target commit step 1 named" and names working-tree-only edits as outside what it read | D30 |
| review maintenance, step 3 | `IF the outcome is maintain and a routing row names test files or test cases as the proof it owes, load` | `../audit-tests/SKILL.md` | per named test: behavior and boundary reached, the wrong behavior that would turn it red, or that none can, or that it is missing at that commit; a lane or command row listed as not examined with that reason, beside every other unexamined row. The call names the route, the target commit, the report location, and "for those files or cases and the production entry point each exercises and nothing wider" | D34 |
| review maintenance, step 3 | `IF the outcome is maintain, load` | `references/review-file-upkeep.md` | unchanged; the content cue adds "what is clean and what was not examined" | D36 |
| review maintenance, step 3 | principle load, unchanged form | `../principle-write-for-the-reader/SKILL.md` | the line that says where the rules are read from, and any local choice there (revision 10: any local choice) | D27 |
| shape reference, reader section "Local rules" | `IF a rule rests on misses, load` | `past-misses.md` | for each named miss, whether it is a miss by "What counts as a miss", then whether the pair qualifies by "Setting cases aside", with the commits read; a held-out case the rule was admitted on reported as rehearsed. The content cue names three sections. Revision 10's condition "rather than an adopted source" is dropped: a rule can name both | D32 |
| verification maintenance, step 3 | `IF the outcome is maintain, load` | `../audit-verification-and-review/SKILL.md` | as revision 10, plus "limited to the journeys in scope" and the target commit, with clean results kept apart from what it did not examine or settle | D30, D36 |
| verification maintenance, step 3 | new: `IF the repository's review file has a routing row that sends changes to a journey in scope and names test files or test cases as the proof it owes, load`; a following sentence limits the read to those rows at the target commit | `../audit-tests/SKILL.md` | as review maintenance's named-test call; what it finds goes to the review file's owner in the return | D35 |

The audit's own calls are unchanged; its step 4 completion now also accepts "checked in step 3".

**Revision 12's call changes.**

| File and step | Form | Target | Return | Ruling |
| --- | --- | --- | --- | --- |
| review maintenance, step 3 | `IF the outcome is maintain, load`, form unchanged | `../audit-verification-and-review/SKILL.md` | adds "each property it returned as not checked or not checkable by reading with what would settle it" | D42 |
| review maintenance, step 3 | `IF the outcome is maintain, load`, form unchanged | `references/review-file-upkeep.md` | the pre-edit return adds "each check left open with the prerequisite that stopped it" | D44 |
| review maintenance, step 3 | new: `IF an open check's prerequisite has changed while the target commit has not, ..., load` | `../audit-verification-and-review/SKILL.md` | "its result for each open check you name, keeping every other result from the first call", with the same scope, target commit and evidence location as the first call; a changed commit returns to step 1 instead | D44 |
| verification maintenance, step 3 | `IF the outcome is maintain, load`, form unchanged | `../audit-verification-and-review/SKILL.md` | adds each property returned as not checked, with what would settle it | D42 |
| verification maintenance, step 3 | new: `IF an open check's prerequisite has changed while the target commit has not, ..., load` | `../audit-verification-and-review/SKILL.md` | as review maintenance's, with the same journeys too | D44 |
| verification maintenance, step 3 | condition changed: `IF the outcome is maintain and a selected row names test files or test cases as the proof it owes, load` | `../audit-tests/SKILL.md` | unchanged per-test return. The preceding sentences select rows from the routing table at the target commit (the review file the repository names; a row whose proof column owes a journey in scope) and list a lane-only row as not examined outside the load | D41 |
| review upkeep and capability maintenance, "Two outcomes" | revision 11's bare "load the audit again" is **removed**, not re-formed | none | "Return it to the main path as an open check, with the prerequisite that stopped it and whether that prerequisite has since changed" | D44 |

No other call changed. The shape reader's `IF a rule rests on misses, load past-misses.md` keeps its form; its read clause now says "commits the clone already holds" (D43).

**Layers.** A practice loading an audit is allowed. `docs/architecture/skill-system.md:21` places `audit-*` with `ops-*` and `presentation-*` "alongside practices", and `skill-system.md:30` says "Skills in one layer may refer to one another; cycles within a layer are permitted". `AGENTS.md:142` lists audits with practices as skills that do not call upward, and says "Same-layer references and cycles are allowed". The cycle here, maintenance loading the audit and the audit loading maintenance's reader sections, is within that layer. Neither file names a practice loading an audit in terms; the allowance is the same-layer rule.

**References.**

- `references/review-file-shape.md`. Job: what a review file contains and how one rule is written. It owns: two required sections and five optional ones (revision 9: three and four); the one statement of where a review reads its rules (D18); the review skill, when one is needed, and the upkeep table with its first rows, and how a fix to a stale rubric lands (D19); the one statement of what a local rule may rest on (D20) and the six parts of a rule; what a rule is not for, with the test that tells method from a binding local rule; the one definition of a gate, a required gate and a gate that replaces a rule; what a routing row says; and one section, "Checking a finished file by reading", for a reader who checks without writing. Callers: step 3 on every run; `audit-verification-and-review` step 3, which enters at that one section. Taught from E3, E5, E6 and, in revision 10, E11 and E12.
- `references/past-misses.md`. Job: finding misses, setting cases aside, who has seen what, choosing cases for one rule, and scoring a replay. It is the one owner of case selection, of when two misses qualify together, and of scoring; what a rule may rest on is the shape reference's, and this reference points there (revision 10). Callers: step 2, with step 4 using its scoring; and, from revision 10, the shape reference's reader section, at "Setting cases aside". Taught from E5 and E6.
- `references/review-file-upkeep.md`. Job: turning the audit's findings into corrections, the upkeep table's rows, admitting and retiring a rule. Revision 10 removes its own source pass, a walk of routing, commands and jobs, stated facts, rules and "Not findings", because the audit makes the same comparisons; it keeps the one check the audit doesn't make, whether each "Not findings" pattern is still intended. Caller: step 3 on upkeep. Taught from E3, E4, E6 and E11.

**Where the rules are read from.** Revision 9: the shape reference required this section in every review file and supplied no rule for it; the file stated the repository's own adopted rule, or named the gap for its owner. Revision 2 had written a default here (the merge base with the landing branch), which was the held proposal's D7 arriving by another door, and was removed.

Revision 10 (D18): the owner answered D7 on 6 December, "Not from the change itself, and the source is named". The shape reference now states that rule once, in section 2, with his words as its source: a review reads its rules from the destination branch at the commit before the change's own commits, never from the change, and names the source it read. How a reviewer finds that commit moves to the review practice when it ships in the next pull request. A review file adds only a local choice within the rule (a destination branch other than the default, or an adopted selector), each with its source; a file that adds nothing leaves the section out and is complete. A choice that would read the rules from the change, or from a commit the change can alter, is a conflict the writer reports and doesn't write, and the reader section marks broken. The section becomes optional because a file that restated the rule would be a second home for it (S1.6, one owner per truth); finding 4's case of a repository acquiring a gap only for not restating the default is what this prevents.

Revision 11 (D27) reverses that last choice. Design review round 1 (R10-01, a blocker) found that the rule had no current consumer: today's Reviewer role loads local rules with no rule for which commit to read, so a file allowed to say nothing left a cold reviewer with the change's own checkout. The section is always present again. It opens with the rule's sentence, carried word for word from section 2 of the shape reference, then adds only local choices within it, each with its source; a repository with nothing local writes the sentence and nothing else, and that is complete, which still answers finding 4. The shape reference owns the sentence and the file carries it; a file whose sentence says something else is stale. The audit's reader checks the section is present and carries the rule; checks a named destination branch as a branch the clone holds, never as a tree path; and checks loaded paths at the commit the rules would be read at, returning not checked when that commit isn't the audit's pin. `stale-claims.md` no longer checks the section and points to step 3.

Revision 12 (D38) bounds two claims of the paragraph above. First, the carried sentence reaches an ordinary cold reviewer, but this pull request can't make today's Reviewer establish its policy source independently, so a change that edits the section or its selector is not caught by the file alone until the review practice ships. Section 2 now says so, and says a reviewer reads the section from the destination branch, not from the change; the requirements' unverified list and the specification say the same. Second, loaded paths are checked only when the audit's pin is shown to be the commit the rules are read at. A pin that merely lies on the destination branch, or a "trusted merge base" label, doesn't establish that, and the paths come back not checked.

**Wording choices and the gap each answers** (basis is user-directed intent, so each is a success gap, not an observed agent failure):

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "Until someone other than its writer has used it on a real change, it is a draft" | success 1; E5's file was written and scored by one session | a stronger completion criterion |
| "A rule is written from an adopted source or from real misses, and from nothing else" | success 1; a rule list written from worry is the cheapest thing to produce | a bright line |
| "A rubric exists when the repository names a file or skill as its review rules" | a contributor guide with two review rules would otherwise stop one run as "a rubric exists" and feed another as a source | an observable condition |
| "keep every miss from one change on the same side"; "don't force a split" | the first draft said the opposite by mistake, and a sparse history has no fair half | a positive shape with its exit |
| "Two misses count together only when they come from different introducing changes, the same trigger matches both introducing diffs, and the same check would have caught both" | four broad classes would let any two corrections admit a rule, and one bad change corrected twice would count as two | an observable condition |
| "Held out" and "Rehearsal"; "A held-out count holds only cases the writer had not seen by any of these routes and that no rule was admitted on" | E5's writer found the cases and read every correction; an answer can also arrive through an amended source | two named outcomes with a required label |
| "This practice supplies no rule of its own here" | a default written here would decide the held proposal's question for every repository | a bright line |
| "when it is a required gate and has been shown failing on the very case the rule guards" | a job that runs, or one that is required but checks something nearby, would otherwise remove a rule | three terms, one owner |
| "A cold use is a rehearsal"; "The rehearsal governs nothing" | reading a draft, approving it as policy, or a briefed helper's read would otherwise count as use | a stronger completion criterion |
| "One miss doesn't make a permanent blocking rule" | success 2; E6; a rule per correction is how a file grows past what a reviewer reads | a bright line with its bar |
| "A finding nobody corrected afterwards is not thereby false" | retiring on "nothing came of it" removes rules whose findings were true and latent | a bright line |
| "A repository that already keeps its rules somewhere else keeps them there" | a general practice must not impose one layout | a positive shape |
| "A lane that merely runs on those paths is owed by nobody" | CI wiring is a descriptive source; without this a slow optional lane becomes proof owed on every change | a bright line with the two things a row may ask for |

Revision 10's wording choices. The row "This practice supplies no rule of its own here" above is superseded by the first of these (D18); the others are kept.

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "This is its one statement"; "A file with nothing local to add leaves this section out and is complete" | finding 4: the writer and the audit required a repository rule or a gap, while the owner's rule now applies everywhere; a file that restated it would be a second home, and one that didn't would be a gap | one owner, with the file's empty case named as complete |
| "A local choice that would read the rules from the change ... is outside the rule: report it as a conflict" | finding 4 asked how a local selector, the default and a conflict resolve | an observable condition and the action it causes |
| "How the fix lands depends on what the edit does", its four bullets and four cases | finding 5: a necessary rename left a stale review file whose obvious fix collided with a separate-PR rule; answers 2 to 4 | a positive shape with worked cases, and a default for the undecidable case |
| "This is the one statement of what a rule may rest on" | finding 11: the audit's "no adopted source" check covered a rule's check while the writer admits a rule on two misses | one owner; the other homes point to it |
| "the list of what is stale comes from the audit, and you don't compare the rubric with the repository again yourself" | answer 5 and finding 11: two source passes gave different answers on the same rubric | a bright line naming the shortcut it blocks |
| "for the tests those rows name and no others, reading their source with no baseline run and executing nothing" | the review's warning that an unscoped load of `audit-tests` would permit its baseline run and a ranked repository audit | a bounded call |
| "Judging a change is review work, not this practice's" | the cross-file result: the practice named the Reviewer as the only owner of judging a change | a neutral boundary |

Revision 11's wording choices. The first row above, "A file with nothing local to add leaves this section out and is complete", is superseded by the first of these (D27).

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "Always present"; "The section opens with it, carried word for word"; "The file carries the rule; it doesn't choose it" | R10-01: a cold reviewer had no route to the rule when the file could be silent | a required slot with a template sentence, and one owner named |
| "then before the first write, classify each planned edit"; "Write only the kept facts there" | R10-02: the fact/requirement sort ran in step 6, after the write | the gate moved to the decision it governs; step 6 kept as a check |
| "Two things must be shown, each with its evidence: this change made the fact untrue ... and who owes what, on which paths and for which claim, is the same" | R10-03: older drift and an obligation-changing rename could ride | an observable condition with its evidence, and countercases |
| "This exception is for baselines only" | R10-03: S1.8 let any rubric edit that tightens ride | a bright line naming the shortcut |
| "the target commit step 1 named"; "never the default branch's unless that branch is the target" | R10-04: the audit defaulted to the default branch | an observable input bound at the call |
| "Two outcomes look alike and aren't" | R10-10: "no finding" was read as clean | two named outcomes |
| "Supported, kept"; "Unsupported, broken"; "Not checked"; "Unlike an owed proof, a rule's basis is not looked for elsewhere" | R10-06, R10-07: a missing record and a missing basis gave the same answer | three named outcomes with the near miss named |
| "for those files or cases and the production entry point each exercises and nothing wider"; "A row that names a whole lane or command selects no test" | R10-08 | a bounded call with its unselected case named |
| "This is the one test for that choice" | R10-11: writer and reader used different tests for a project that keeps no Claude link | one owner for the test |

## Run 2: `audit-verification-and-review`

**Trigger.** Model-invocable and user-invocable. Description (216 characters):

> Use when assessing whether a repository's review rubric (REVIEW.md, review skill, checklist) or verification skill is still accurate. Not for auditing tests (audit-tests), reviewing a change, or fixing what it finds.

Codex metadata as for run 1.

**Main path.** Full text: `drafts/audit-verification-and-review/SKILL.md`.

- Lens: a rubric and a verification skill are instructions other agents follow without checking, and they go stale quietly; an audit reads them at one pinned commit beside the code they describe, says which claims still hold, names what only a run could show, and changes nothing.
- The second paragraph says where the standards live: with the two maintenance practices. The audit brings none of its own, and what no standard and no adopted source requires is at most a candidate.
- A paragraph after it defines an adopted source once, in the main path, because step 3 needs the test before step 4's reference is loaded. The reference points back to it.
- The third paragraph is the grant: read Git objects and kept receipts; execute nothing the audited repository owns.
- Route: (1) fix the scope and pin the commit; (2) inventory what exists, in scope; (3) check each piece against its standard; (4) check what the files claim against the code; (5) set apart what reading can't show; (6) report. The scope chosen in step 1 binds every later step: what is out of scope is not inventoried, a kind of claim that needs it is marked not applicable, and its absence is not a finding.
- Branches: a verification skill is in scope; a rubric is in scope (both step 3).
- Results in step 3 are four: kept, broken, optional or a candidate, and not checkable by reading. The third exists because the shape reference makes a review skill and a host link optional and calls some properties candidates in a file the practice did not write; the inventory in step 2 records presence and absence and judges neither.
- Completion boundary: eight blockers.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 3 | `IF a verification skill is in scope, load`, entering at one named section | `../practices-verification-maintenance/references/project-skill-layout.md`, section "Checking a finished skill by reading" | one result with its anchor for each property that section points to |
| step 3 | `IF a rubric is in scope, load`, entering at one named section | `../practices-review-maintenance/references/review-file-shape.md`, section "Checking a finished file by reading" | one result with its anchor for each property that section lists |
| step 4 | `MUST load`, with a content cue | `references/stale-claims.md` | each stale or unsupported claim with both anchors, "none found" with its search, or "not applicable" with the scope that excludes it; candidates apart |

Both step 3 loads read a sibling skill's reference by relative path in the same plugin. An audit sits in the same layer band as the practices, so the load is not upward. One home per meaning: the layout standard stays with `practices-verification-maintenance` and the shape standard with `practices-review-maintenance`. The audit states no list of properties and says nothing about which parts of either reference are the standard: each owner's reader section says that, and the audit's call only names the section to start at. Step 3 owns the results and the evidence each needs. A contract test asserts that both headings exist and that the audit names them, so a rename on either side fails a test. That test shows the entry exists; whether an auditor reads the properties the way their owner means them is task H's to show.

**Reference: `references/stale-claims.md`.** Job: the kinds of claim that can be checked by reading, the three things a finding can be, and a finding done badly and well. Caller: step 4, every run. It defines no gate of its own: it reports what a workflow's wiring shows, in the same two facts the shape reference's definition uses. Taught from E4 and from the properties the two maintenance sources define (ledger, section 5), in this repository's words.

Revision 10 changes two kinds, `drafts/program-review/audit-verification-and-review/references/stale-claims.md`:

- **An expected result with no adopted source** now covers a journey's expected outcome only. A local rule's basis is judged in step 3 against the shape reference's one statement of what a rule may rest on (D20), so a rule admitted on two qualifying misses with their record is supported. Revision 9 applied "no adopted source" to a rule's check as well, which made the audit call such a rule unsupported.
- **Where the rules are read from** no longer says a silent rubric "can be edited by the change it judges". A rubric with no such section follows the shape reference's rule and is complete (D18). The kind now checks only what a present section claims about the tree: each branch it names exists, and each path it lists as loaded exists. Whether its choice lies within the rule is step 3's, through the reader section.

The audit's `SKILL.md` does not change in revision 10. Its step 3 already enters the shape reference at its reader section, which now carries both checks; its trigger and read-only grant stay as they are (D21).

Revision 11 changes it in three places, `drafts/program-review/audit-verification-and-review/SKILL.md`, with its trigger unchanged and nothing executed:

- The grant paragraph says it reads "Git objects at the pinned commit, the past commits that commit reaches when a check needs one, the names of the branches the clone holds, and receipts the repository already keeps". D32 has the audit check a rule's misses against history readable at its pin, and D27 has it check a named branch as a branch. Both reads are passive; revision 9's grant named only the pinned commit's objects. This wording is the writer's: the Lead's D32 says "readable at its pin and in records the repository keeps", which the writer reads as the commits the pin reaches.
- Step 1 lets a verification scope be limited to named journeys of a skill, whose skill-wide properties are still checked and whose other journeys are neither inventoried nor checked (D36).
- Step 4's completion accepts "checked in step 3", the result `stale-claims.md` now gives its "where the rules are read from" kind.

`stale-claims.md` in revision 11: the "where the rules are read from" kind is a pointer to step 3; the hand-off kind leaves the journey-handle check to the reader section, which covers a rubric audited alone (D31); and the expected-result kind names the reader section's three outcomes for a rule's basis (D33). From revision 10 its callers are a person asking for an audit and the two maintenance practices on upkeep; when a maintenance practice calls it, the caller names the family and the commit, which step 1 already takes from the request.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "It brings no criteria of its own"; "A finding is one of three things" | success 3; an audit that invents criteria reports taste. Revision 1 called every uncovered entry point drift, and revision 2 swung the other way and made a route an adopted source requires only a candidate | a bright line with the outcomes enumerated |
| "An audit executes nothing the audited repository owns" | the first draft banned only tooling that writes or needs credentials, which left read-only project scripts open | a bright line |
| "Everything after this step applies to what is in scope and to nothing else" | a verification-only request would otherwise report a missing review file | an observable condition |
| "never from a working tree that can move" | the research helper's own run saw a default branch advance mid-read | an observable condition |
| "The inventory records what is there and what is not; it judges nothing" | a rubric that is a review file alone is complete, and an inventory that called every absent piece a finding would break it before its standard was read. E1: most repositories have no review file at all, which is still reported | a stage boundary |
| "both anchors" | success 3; E4 is only checkable because both lines are named | a required slot beside the output |
| "A property that calls for judgment" ... "is not that last result" | "not checkable by reading" would otherwise absorb anything hard | a stronger completion criterion |
| "Never execute anything to fill the gap" | success 3; starting the app is the natural next move for an agent that wants to be sure | a bright line |

**One skill, not two.** The owner allowed one or two. One, because the two halves share the pinned commit, the inventory and the report, and because the hand-off between review and verification can only be checked with both open. The scope step lets a request take one half.

## Run 3

Moved to `../2026-12-05-reviewer-trusted-rubric/held-proposal.md` in this revision, with its draft reference, its requirements, its task and the four findings still open against it. See D13.

## Run 4: `practices-verification-maintenance`

Behavior-changing: it gives `references/project-skill-layout.md` a second kind of reader and names Git commands for that reader. No trigger, description, step, call site or branch condition of the practice changes; its own steps load the same reference and get nothing new to do. The surface it adds is in the table above.

Insert this section between "What goes where" and "Example":

> ## Checking a finished skill by reading
>
> This section is for a reader who checks a verification skill without writing one, such as an audit, and reads it from a Git tree at one commit. The properties of a finished skill are stated above, in "The canonical home", "Frontmatter" and "What goes where" with its list of what stays out, and in the last paragraph of "Find what exists": one recipe per app. Everything else in "Find what exists", and all of "Check the Claude path" with its write check and create steps, is a writer's procedure on a working tree. A reader runs none of it, and takes from it only the link's intended target.
>
> Read with `git ls-tree` and `git show` at the pinned commit. Read a link's target as text and compare it; don't resolve it, and don't check anything out.
>
> - **The canonical home.** The tree lists `.agents/skills/verify-<app>/SKILL.md`. A second recipe for the same app anywhere else in the tree breaks the one-recipe property.
> - **The Claude path.** The entry `.claude/skills/verify-<app>` has four possible states, and a finished skill is in the first:
>   - mode `120000`, content exactly `../../.agents/skills/verify-<app>`, and that directory present in the same tree: the intended link, kept;
>   - the same mode and content with that directory absent from the tree: a link to nothing, broken;
>   - any other content, or a regular file or directory at that path: a conflict, broken;
>   - no entry: absent, broken, unless the project's instructions say it keeps no Claude path.
> - **Frontmatter and what goes where.** Read the files against those two sections. A property that asks for judgment, such as a main file short enough to scan, is decided with a reason.
> - **Scripts.** Each script the journey index names exists in the tree at the project's scripts location, and its header says what "What goes where" asks of it.
>
> What reading can't settle: that a script runs on its own, that its `--help` matches its header, and that the skill has driven its real target. Those rest on runs.

It states each property only as it shows in a tree and points at the sections that state them. Why here and not in the audit: the properties and their applicability belong to the practice that writes the skill, and an audit that kept its own list would drift from it.

**Revision 10.** The earlier claim that no step, call site or branch of the practice changes no longer holds. Full text: `drafts/program-review/practices-verification-maintenance/`.

- **The audit as the source pass (D21).** Step 3 gains `IF the outcome is maintain, load ../audit-verification-and-review/SKILL.md` with this app's verification skill as its only scope, the commit step 1 read (step 1 now names it) and the evidence location, returning its findings with both anchors and recommendations, its candidates, its unobserved claims and what it did not read, and naming any uncommitted change the audit's pinned read can't see. `references/project-capability-maintenance.md` loses its own comparison: "Source pass for each journey" becomes "From the audit's findings to drift", which decides for each finding which side moved against the adopted source and writes one live recipe per journey; the index check narrows to the entries the audit names and any duplicate met while reading; and the search of history for uncovered surfaces is replaced by the audit's entry-point comparison. The step 3 maintenance load's return now names "the side that moved". Step 4's "A clean source pass leaves a journey's live coverage open" becomes "An audit that found nothing against a journey leaves its live coverage open". The corrections, triage and live pass are unchanged.
- **The Claude link (D22).** Step 3's "Create or confirm the Claude link" becomes "Leave the Claude path in the state the layout reference gives it", with no link in a project whose instructions say it keeps none. In the layout reference, "The canonical home" says a project may keep no Claude path; "Find what exists" reads the instructions for that; "Check the Claude path" gives absence a chosen state; "Create the skill and its link" creates a link only when the project keeps one; and "When to stop" lists "absent by the project's choice". The reader section already had this exception and is unchanged.
- **Call targets (D25).** `practices-delegation`, `practices-how` and `practices-verification` become `../practices-delegation/SKILL.md`, `../practices-how/SKILL.md` and `../practices-verification/SKILL.md`. Their forms, conditions and returns are unchanged.
- No `audit-tests` load: a verification skill's journeys name scripts, and the owner's answer 5 ties the test audit to the rubric's routing. (Superseded in revision 11 by D35.)

**Revision 11.**

- **The target commit and the journeys (D30, D36).** Step 1 names the branch to maintain and its commit, never a default, and any working-tree-only edit that bears on the skill. Step 3's audit call passes that commit and the journeys in scope, keeps checked-and-clean apart from not examined, and names the working-tree edits as outside what it read. The maintenance reference says the same and makes "clean" in its outcomes require a checked-and-clean or decided result.
- **Named tests from the review file (D35).** Step 3 reads a review-file row that routes to a journey in scope and names test files or cases, and loads `audit-tests` on the same named-test route as review maintenance; what it finds goes to the review file's owner. This is the Lead's reading of the owner's answer 5.
- **One test for no Claude path (D37).** "The canonical home" states the test once: the project's instructions, or a decision they cite. "Find what exists", the classification and the reader section use it. The write check covers `.claude/skills` only when a link will be created. "Create the skill and its link" splits into "Create the skill" and "The Claude link", which runs, on create and upkeep alike, nothing for a path absent by choice, creation then the resolution check for one absent not by choice and writable, and only the resolution check for an existing link.

## Root topics that apply

| Topic | Governs |
| --- | --- |
| `descriptions-and-invocation.md` | the two new descriptions, their openers, length and named neighbours; the trigger trials |
| `main-path.md` | the lens and route of runs 1 and 2, each branch and its return, each completion clause |
| `calls-and-placement.md` | every load above; the two reader sections each read by a second skill; one home per meaning between the two maintenance practices and the audit; no product's workflow in a general skill |
| `steering.md` | the bright lines with their reasons; the deletion test on every sentence |
| `generalization.md` | every rule in the specification; the `REVIEW.md` layout named as a labelled convention |
| `worked-examples.md` | the size of runs 1 and 2: six steps each because order changes what the next step finds |
| `proof-claims.md` | the posture and the planned tasks, each aimed at the actor whose behavior it claims |
| `change-classes.md` | run 4's class |
| `security.md` | the surfaces decided above |
| `platform.md` | versions, manifests, changelog, Codex metadata for two new folders; loaded by the writing runs |

## Decisions (defaults taken; strike any row)

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | **The owner's, open since 4 December: must the review method work outside the Reviewer role?** This set does not decide it and writes no review method. It does assume one thing about it: that a setup practice exists at all, which is options A and B of the 4 December page and not C | His words on 4 December were that review "probably" needs "a practices-review skill or setup skills". Under C, a template in place of a practice, run 1 would shrink to its shape reference and run 2 would read that. Under A, a later change adds a review practice anyone can load, and run 1's description, which names `role-reviewer` as the neighbour for reviewing a change, changes to name it. The pull request that carries run 1 is where he can still choose C |
| D2 | One audit skill for both the rubric and the verification skill | The owner said "1 or 2 skills". The halves share a commit, an inventory and a report, and the hand-off between them needs both open |
| D3 | The audit adds no criteria; the standards stay with the two maintenance practices | One home per meaning; an audit with its own criteria drifts from the practice that writes the thing it audits |
| D4 | The audit is static: it reads receipts and executes nothing the audited repository owns | The owner's ask is about the method's files. Driving journeys is `practices-verification-maintenance`'s upkeep, under its own grant |
| D5 | A miss with no adopted source and no second miss the same rule would have caught is a watch item, not a blocking rule | E6; a rule per correction is how a file grows past what a reviewer reads |
| D6 | The `REVIEW.md` and `review-<repo>` layout is named as the owner's convention; a repository with another home keeps it | The transfer test fails on a layout stated as a rule |
| D7 | **The owner's: what makes a policy revision trusted.** Not decided and not used here. It went with run 3 to the held proposal | Round 2 found revision 2 carrying its proposed default in run 1's shape reference; that text is gone |
| D8 | Acting on findings as a set, the author's pre-handover pass and a predict-first step are left out | They rest on estimates from history (E9) or are now held by the testing skills |
| D9 | One pull request, stacked on pull request 261: `sunstack-dev` 3.15.0 to 3.16.0. `sunstack-workflow-v2` is not touched | The owner asked for a separate, stacked pull request |
| D10 | No repository's review file or verification skill is written or changed here. The trial of the draft audit on two repositories was read-only | Using the skills on the agent-collaboration repository is work in that repository, after these merge |
| D11 | Each standard's owner gets one section for a reader who checks without writing, and the audit enters at that section by name. This is run 4 for the verification layout | Round 1 asked for the list of properties to live with the owner of each standard. Cost: one more skill in this set, and the audit depends on two heading names, which a contract test guards |
| D12 | One definition, in the shape reference, of a gate, a required gate and a gate that replaces a rule. A rule is dropped or retired only for a gate that replaces it; required status comes from the host's settings or an adopted source, never from the workflow file alone | The repository's files show wiring and not branch protection. An unknown keeps the rule |
| D13 | Run 3 is out of this set. It is a held proposal, with its open findings, until the owner answers D1 and D7 | The owner is away and asked for this work to continue; both decisions are his. Round 2 found four findings open on run 3 that cannot close without him, and found that keeping it here let its default leak into run 1 |
| D14 | Run 1 creates and repairs no host link to the review skill | A review file loads the review skill's parts by path, so a review does not need the link. Writing one safely needs the link checks the verification layout has, written for another path; copying or borrowing them was refused in round 2. Cost: in a repository whose instructions call for the link, it is a returned gap someone else closes |
| D15 | A review file's "Where the rules are read from" section states the repository's adopted rule or names the gap; the practice supplies no default, and the audit checks that the section names a rule with its source or the gap | Anything more is D7 |
| D16 | The two misses that admit a rule from history must come from different introducing changes | Round 3's teaching reviewer raised it and the lead ruled it a choice, not a defect. One bad change corrected twice is one moment at which a review missed something; the bar is meant to ask for a second moment. Cost: a change that really did introduce two separate defects of one pattern yields a watch item until the pattern recurs |
| D17 | In a rubric this practice did not write, a rule that lacks one of the six parts, and a missing upkeep table, are candidates and not defects; a trigger a diff can show and a named source are required of any rubric | Round 2 rejected this as a finding against revision 2's baseline, correctly. Revision 3 chose the narrower standard deliberately: the first audits will be of two rubrics written before the practice existed, and reporting every rule in them as broken for lacking a retirement line would bury the findings that matter |
| D18 | 6 Dec, the owner's ruling via the Lead; **supersedes D15, and settles D7.** One owner for which commit a review's rules are read at. The shape reference's section 2 states once, with his words "A. Not from the change itself, and the source is named" as its source, that rules are read from the destination branch at the commit before the change's own commits, never from the change, and that a review names the source it read; it says the mechanics move to the review practice when that practice ships in the next pull request. A review file adds only a local choice within the rule (a named branch other than the default, or an adopted selector), each with its source; a file that adds nothing leaves the section out and is complete. The audit's reader check and `stale-claims.md` follow the same sentence | Finding 4: the writer and the audit required each repository's own selector or a gap, while the next pull request's runner would apply one common rule, so a repository could be valid to one and ignored by the other, or gain a gap only for not restating the default. Cost: the section of a review file becomes optional, and until the review practice ships, a reviewer has the rule and no written procedure for stacks or landings |
| D19 | 6 Dec, the owner's answers 2 to 4 via the Lead. A stale fact and a changed requirement are different edits. A stale review file found in review stays a finding on the change that caused it. A fact edit (a renamed command, a count, a moved path) may sit in that change; a requirement edit is its own pull request; a baseline edit that only makes its check stricter may ride with the code that earned it, and any loosening is separate; an edit whose kind can't be shown counts as a requirement edit. One worked case of each is in the shape reference | Finding 5: a needed rename left the rubric pointing at a dead command, and the obvious fix collided with the separate-PR default. The owner kept the default for requirements and allowed facts and tightening to ride. Cost: a reader must be able to show an edit only tightens; when they can't, the author opens a second pull request. Sequencing a rule-only change ahead of dependent code, and classifying mixed changes, stay with the review practice |
| D20 | 6 Dec, the Lead's ruling on finding 11. One definition of what a rule may rest on: an adopted source, or two qualifying misses as `references/past-misses.md` defines them. `references/review-file-shape.md` owns that sentence; the main path, upkeep and past-misses point to it; the audit's "no adopted source" kind covers journeys only and leaves a rule's basis to the reader section, which loads past-misses when a rule rests on misses | Finding 11: the audit marked a rule admitted on two misses unsupported because it named no adopted source, while the writer admits such a rule. Cost: the audit's reader section now loads a third reference when a rule rests on misses |
| D21 | 6 Dec, the owner's answer 5 via the Lead; **changes run 4's scope as revision 9 stated it.** Maintenance uses the audit for its source pass. `practices-review-maintenance` and `practices-verification-maintenance` each load `../audit-verification-and-review/SKILL.md` on upkeep, for their family at one commit, and take its findings as the list of what is stale; each keeps correcting, deciding which side moved, and the replay, live pass or cold use. For tests a routing row names as proof, review maintenance loads `../audit-tests/SKILL.md` on its route for a few named tests, for those tests only, by reading source with no baseline run, and reports the rows it did not examine. Each practice's own comparison is removed. The audit's trigger and read-only stance don't change | The owner asked that maintaining review and verification "audit and see if the skills and tests (depending on routing instructions to skills) make sense"; finding 11 showed the two source passes and the audit answering the same questions differently. The layer rule allows the call (`skill-system.md:21`, `:30`; `AGENTS.md:142`). Cost: maintenance runs depend on the audit's wording, and a cycle within the layer (the audit reads each maintenance practice's reader section). The review's E1 row put the `audit-tests` load in the audit; this ruling puts it in review maintenance, so a standalone audit of a rubric can't widen into a test audit |
| D22 | 6 Dec, the Lead's ruling on the reviewer's cross-file result. One policy for the Claude link: the audit and maintenance both follow the host-link states in `practices-verification-maintenance/references/project-skill-layout.md`; maintenance doesn't create a link in a project whose instructions say it keeps none | The audit accepted a project's choice to keep no Claude path while maintenance's step 3 said "Create or confirm the Claude link", so the next upkeep would undo the choice the audit had just accepted. Cost: the writer's steps read one more fact from the project's instructions |
| D23 | 6 Dec, the Lead's ruling; **supersedes D1 in part.** The practice says judging a change is review work and not this practice's, and names no role as its only owner, in its body and its description. The owner decided today that a review method anyone can run will exist; this set does not write it, and run 1's description no longer names `role-reviewer` | The cross-file result: naming the Reviewer as the only owner gave away the author's and a solo agent's route the owner asked for. D1's assumption that run 1 exists as a practice stands. Cost: the near miss is named only in words until the review practice ships and its pull request names it |
| D24 | 6 Dec. Dropped and deferred, none entering this revision. The count of rejected findings is dropped, the owner's answer 6: "A. Yes, drop it; sample by hand when a rule seems noisy". The standing replay set is a later trial in one repository, with its own design. "Try a check before writing a rule" is a later change, with its own case. The Lead ruled the last two; no owner words were given for them in the steer | Finding 14: wrap-up's dispositions are how feedback was treated, not whether a rule was right, and a standing case already shown to a writer can't count as held out. D3 needs a concrete case before it earns text |
| D25 | 6 Dec, the owner's answer 7 via the Lead. Every call follows the house call standard: a call to a reference or another skill opens with `MUST load` at a step every run reaches or `IF <observable condition>, load` otherwise, and names what to bring back; `IF <observable moment>, MUST load` is for a principle only; targets are `references/<file>.md` and `../<skill>/SKILL.md` inside the plugin; a rule that moves takes its call with it | His words: "Remember to follow the standards on how to reference practices and other skills; I had empirically validated it in a prior PR and changed my skills." Applied to every call revision 10 adds, moves or changes, and to three bare targets in `practices-verification-maintenance` that revision 10 redrafts |
| D26 | 6 Dec, the Lead's ruling. Take the program review's call-by-call notes (its "Addendum 1", table "PR 262" and the rows for D3, D4, D5 and E1) for calls in files revision 10 redrafts; where the writer disagrees with a row, the built call stays and the report says why | The review read each call against the standard on the pinned tree. Revision 10 takes the delegation, upkeep and reader-principle rows and E1's form; it places the `audit-tests` load in review maintenance per D21 rather than in the audit |

| D27 | 6 Dec, the Lead's ruling on R10-01 (blocker); **supersedes D18 in part: the section on where rules are read is always present.** It states the owner's default in one sentence taken from the shape reference, then anything local (a named destination other than the default branch, an adopted selector, each with its source). A repository with nothing local writes the default sentence and nothing else, and that is complete. The file carries the rule and doesn't choose it. The conflict branch for a choice that reads rules from the change stays. The audit checks a named branch as a branch, and loaded paths at the commit the rules are read at, returning not checked where it can't tell | Today's Reviewer role loads a repository's review rules with no rule for which commit to read (`role-reviewer/SKILL.md:30`); until the review practice ships, the file is where a reviewer finds the rule. Reverses the writer's revision 10 reading that the Lead first confirmed. Cost: every review file carries a copy of one sentence the shape reference owns, which goes stale if the owner's rule changes |
| D28 | 6 Dec, the Lead's ruling on R10-02 (blocker). Sort each edit before the first write: review maintenance classifies each proposed edit as a kept fact or a changed requirement when it plans it, before it writes anything on a branch that also changes product code; a changed requirement is handed back as a proposal and not written there. Step 6 stays as a check on the result | Revision 10 sorted the edits in step 6, after steps 3 to 5 had written and rehearsed them |
| D29 | 6 Dec, the Lead's ruling on R10-03. A fact fix rides only when both are shown with evidence: the current change made the fact untrue, and who owes what, on which paths and for which claim, is the same after the edit. A fact already stale before the change doesn't ride. A rename that also drops a shard, or a count change that adds an owed receipt, is a requirement edit. "Only makes a check stricter" is for baselines only, and leaves S1.8's general clause | The owner granted the tightening exception for baselines; revision 10's S1.8 let any rubric edit that tightens ride, and its step 6 lacked the causation test. Cost: an author must show the base commit's fact and the unchanged obligation |
| D30 | 6 Dec, the Lead's ruling on R10-04. The audit's commit is the maintenance target's: each maintenance practice passes the commit of the branch it was asked to maintain, never a default, and names edits that bear on the comparison and exist only in the working tree as outside what the audit read | The audit defaults to the default branch when its request gives none, and neither Git-tree read sees an uncommitted manifest, key map or workflow |
| D31 | 6 Dec, the Lead's ruling on R10-05. The audit keeps two comparisons the writer used to make: a journey named in an owed-proof row still exists in the verification skill, and each routing pattern still matches at least one file. With the rubric alone in scope, the audit reads the journey index as evidence for that row and says so | Revision 10's upkeep relied on the audit for the whole drift list, and the hand-off kind ran only with both families in scope. The checks sit in the shape reference's reader section, which the audit loads, so no second walk returns |
| D32 | 6 Dec, the Lead's ruling on R10-06. For a rule resting on two misses, the audit checks each miss against `past-misses.md`'s definition, then the pair, using only what is readable at its pin and in records the repository keeps. A missing deciding record returns the basis as not checkable, which is different from unsupported. Task H's expected result follows | A real miss paired with a refinement or a pre-merge correction passed revision 10's three pair checks. The writer reads "readable at its pin" as the commits the pin reaches, and the audit's grant now says so: a grant wording for the Lead to check |
| D33 | 6 Dec, the Lead's ruling on R10-07. Three outcomes for a rule's basis: a basis anchored anywhere in the rule, in any layout, is supported; a rule that names no source and no misses is unsupported, even when a guide happens to agree; a basis the audit couldn't read or settle is not checked. A missing heading alone is a layout candidate and says nothing about the basis | D17 required a named source, and the reader section ran the layout candidate and the basis together. Unlike an owed proof, a rule's basis isn't sought elsewhere in the rubric |
| D34 | 6 Dec, the Lead's ruling on R10-08. The named-test call applies only to a routing row that names test files or test cases. It reads those and the production entry point each exercises, nothing wider. A row naming a whole lane or command selects no test and is reported as not examined, with that reason. The call names the pin and where the result is kept | Revision 10's call left lane rows without a disposition and named no pin or report home. The review rejected a ban on reading the code a named test reaches |
| D35 | 6 Dec, the Lead's ruling on R10-09, recorded as **the Lead's reading of the owner's words**: "the maintaining review instructions and maintaining verification need to audit and see if the skills and tests (depending on routing instructions to skills) make sense". When a review file's row routes to a journey that `practices-verification-maintenance` is maintaining and names tests as proof, that practice reads the row and loads the named-test route as D34 defines it. **Supersedes revision 10's non-goal** that kept the test read to review upkeep | His words name both practices. Cost: verification upkeep reads one row of a file it doesn't write, and its findings go to that file's owner |
| D36 | 6 Dec, the Lead's ruling on R10-10. The verification call passes the journeys the run is authorized for, or returns a gap where the audit can't be limited to them. Wherever maintenance consumes the audit's result, "checked and clean" and "not examined" are different outcomes, and only the first lets a source check be skipped | The audit's scope was per app; the writer let the audit take named journeys as scope rather than return a gap every time, a two-way door recorded here. A journey the audit didn't examine was read as clean |
| D37 | 6 Dec, the Lead's ruling on R10-11. One test for a repository that keeps no Claude link, used by writer and reader: its instructions, or a decision those instructions cite. Creating the link and checking that an existing one resolves are separate commands under their own conditions: absent by choice runs neither; a kept link runs only the check. Upkeep follows the same branch as creation | The writer looked only in the instructions while the reader honoured an adopted decision, and the commands ran a parent check and a three-command example unconditionally |

| D38 | 6 Dec, the Lead's ruling on R10-01 (partly open); **bounds D27's interim claim.** The interim gap is stated, not papered over. This pull request can't make today's Reviewer establish the policy source independently; the next pull request's review practice does that. The requirements' unverified list, the specification and the shape reference's section 2 say plainly that a change which edits the section itself, or its selector, is not caught by this file alone until the review practice ships, and that a reviewer reads the section from the destination branch, not from the change. Sentences claiming more are removed or bounded. The audit returns loaded paths as not checked unless its pin is shown to be the commit the rules are read at | Round 2: the built Reviewer enters through the target repository, so a candidate that replaces its own sentence or selector controls the first copy; and a later destination commit can hold a path the policy revision doesn't. Cost: the gap stays open until the next pull request, and loaded paths are usually not checked |
| D39 | 6 Dec, the Lead's ruling on R10-03 (partly open). Causation decides where a fix may ride; it never turns a fact into a requirement. An older stale fact corrected on its own upkeep branch is a fact edit. The classifier's comparison is bounded: the change's starting commit and its own diff, named in step 1, against which only the edits already planned are checked; the broad stale-item walk stays the audit's; unknown causation is handed back | Revision 11's upkeep called an older same-proof rename a candidate requirement change, and its classifier named no starting commit or diff |
| D40 | 6 Dec, the Lead's ruling on R10-05 (partly open). The two routing conditions (each pattern matches a file; each owed journey exists) are the writer's standard, stated once in "Routing rows"; the reader section says how to check them, each separately. The catch-all row stays valid when explicit rows already cover every file | Revision 11 had the conditions only in the reader section, so a writer could finish a file the audit would break |
| D41 | 6 Dec, the Lead's ruling on R10-09 (partly open). Verification upkeep may read the routing table at the pin to select rows; it then visits only the proof and named tests of rows that qualify, and lists a lane-only row as not examined outside the load. The call is gated to upkeep. The writer anchors the relation: the review file the repository names as its review rules, and a row whose proof column owes a journey in scope | Revision 11's condition needed row discovery that its next sentence forbade, put the lane-only report inside a load whose condition it can't meet, and had no maintain predicate |
| D42 | 6 Dec, the Lead's ruling on R10-10 (partly open). With a journey list, every journey-dependent check is limited to it; a skill-wide check that would need another journey's script or evidence is returned as open (not checked). The audit's per-property "not checked" reaches both callers explicitly: it is in the audit's return list and in both callers' requested returns | Revision 11's audit checked skill-wide properties that can need excluded journeys, and the callers' requested return could drop a "not checked" property |
| D43 | 6 Dec, the Lead's ruling on R11-01. The local-only boundary lives in the audit's own grant: already-held objects and branch names only; no fetch, including any read that would retrieve a missing object; no checkout, ref change or replay; absence is returned as a gap. Branch-name evidence is the clone's local and remote-tracking branches | The boundary was in the design record only, and a missing object or branch invited a refresh as "read recovery" |
| D44 | 6 Dec, the Lead's ruling on R11-02. A reference does not re-enter the audit. It returns the open check and the changed prerequisite to the main path, which owns any re-entry, in the standard call form, with its pin, scope and return | Revision 11's two references said "load the audit again" with a bare target and no condition, scope, pin or return |
| D45 | 6 Dec, the Lead's ruling on R11-03. Creation on a branch that also changes product code returns the unwritten proposal and says its replay and cold use are blocked, before the draft gates. No new write grant and no new outcome label: the existing `blocked` carries it | Revision 11's creation on such a branch wrote nothing and still reached steps 4 and 5, which need a frozen draft |

Candidate C5 of round 1, a cold-use exemption for a factual rename in a routing row, was rejected by the review lead and stays rejected: a changed route still owes cold use. Task G arm 1's fixture now puts its renamed script outside every routing row.

Superseded rows, as the design-set rule keeps them: D18 in part by D27 (the optional section); revision 10's non-goal on `audit-tests` and verification by D35; D19's "a baseline edit that only makes its check stricter" stays, and its general reading in S1.8 is narrowed by D29. D15 by D18; D7, the owner's open question, is answered by D18; D1 in part by D23 (the owner has chosen a review method anyone can run; the practice-exists assumption stands); D13's reason, that run 3 waited on D1 and D7, no longer holds, and run 3's successor is the review practice of the next pull request; D14 is untouched by D22, which concerns the verification skill's Claude link and not a review skill's.

## Coordination

- Base: branch `skills/review-method` in the worktree `ai-tools.skills-review-method`, on `skills/testing-and-verification` at `a7d6ac18`. The same untracked `docs/wip` folders as on that branch are not part of this set. Stage exact paths only.
- Tests: no existing test reads text this set changes. One new contract test, written in run 2: "Checking a finished skill by reading" is a heading in `project-skill-layout.md`, "Checking a finished file by reading" is a heading in `review-file-shape.md`, and the audit's `SKILL.md` names both. The `sunstack-dev` floor that `sunstack-workflow-v2` states stays 3.15.0, because no v2 skill loads the new skills.
- Inventories to update: `plugins/sunstack-dev/README.md` count and namespace map (49 to 51); the root and plugins READMEs; `docs/architecture/skill-system.md`'s count.
- Versions: `sunstack-dev` 3.15.0 to 3.16.0 across its three plugin manifests and the three marketplace manifests. One dated changelog entry with its index line.
- Frozen `sunstack-workflow-v1` is not touched. `sunstack-workflow-v2` is not touched.
- Before the pull request: `pnpm --dir tests/skills test`, the checked rules on every changed skill folder, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.
- Revision 10, 6 December. It lands in the same pull request, 262, on the same branch. `sunstack-dev` stays at 3.16.0, which is unreleased; the changelog entry of revision 9 is edited, not joined by a second one. Revision 10 changes no heading the contract test reads and no path the audit loads, so that test should be unaffected. Whether any other test in `tests/skills` asserts wording revision 10 changes, such as "Create or confirm the Claude link", "Judging a change is the Reviewer's work" or the bare target `practices-how`, was not searched: the writer had file tools only. The writing run searches before editing, and `pnpm --dir tests/skills test` runs before the pull request is updated. The page beside this set was not rebuilt and still shows revision 9.

## Run status

| Run | Status |
| --- | --- |
| 1 `practices-review-maintenance` | implemented at revision 9; revision 12 proposed |
| 2 `audit-verification-and-review` | implemented at revision 9; revision 12 proposed (its `SKILL.md` and its reference) |
| 4 `practices-verification-maintenance` | implemented at revision 9; revision 12 proposed |

## Implementation record

Written on 5 December from the set accepted at `0387e45e`, in the order 1, 4, 2.

**What was written, against the boundary.**

- Run 1: `plugins/sunstack-dev/skills/practices-review-maintenance/` with `SKILL.md` and its three references, each byte-for-byte the draft, and `agents/openai.yaml`.
- Run 4: the quoted section inserted into `practices-verification-maintenance/references/project-skill-layout.md` between "What goes where" and "Example". No other line of that skill changed.
- Run 2: `plugins/sunstack-dev/skills/audit-verification-and-review/` with `SKILL.md` and `references/stale-claims.md`, each byte-for-byte the draft, and `agents/openai.yaml`; and `tests/skills/lib/contracts/audit-standard-sections-contract.test.ts`.
- With them: `sunstack-dev` 3.15.0 to 3.16.0 in its three plugin manifests and the three marketplace manifests; the count and names in `plugins/sunstack-dev/README.md`, the root and plugins READMEs and `docs/architecture/skill-system.md`; one changelog entry and its index line.

Deviations from the boundary: none. Nothing in `sunstack-workflow-v2` or the frozen v1 plugin changed.

**Self-check.** `sunstack lint` with the skill rules on the three changed skill folders: 0 errors, 0 warnings, 13 judged pieces, 4 uncertain, all on the rule that a load line names when, where and what comes back. The Lead read each at its line and kept all four:

| File and line | Call | Why kept |
| --- | --- | --- |
| `practices-review-maintenance/SKILL.md:22` | the delegation load in Boundaries, returning "the bounded commission" | the same sentence as the verification practice's, which ships; the return is named |
| `practices-review-maintenance/SKILL.md:40` | step 3, three loads in one step | each load names its own return; the uncertainty is about which return the line means |
| `practices-verification-maintenance/SKILL.md:18` | the delegation load | not changed by this set |
| `practices-verification-maintenance/SKILL.md:35` | step 3's loads | not changed by this set |

No nudge was raised, no rule was skipped, and the report is at `tmp/lint/review-method-1.json` in the worktree.

**Tests.** `pnpm --dir tests/skills test`: 45 of 45 files, 418 passed, 2 skipped, on the second run. The first run failed 4 integration tests with "Unexpected end of JSON input", the suite's known empty-report failure under parallel load, in tests this change does not touch. `typecheck` passed. `claude plugin validate .` passed. The new contract test was shown to fail: with the shape reference's heading renamed it reports the missing section, and passes again with the heading restored.

**Implementation review, round 1, on `1426ff3f`.** The same Opus teaching reviewer and Sol lead, reading the shipped files without the design set beside them. The lead confirmed that each skill file equals its draft, that run 4's section equals the quoted text and that removing it restores the old file, and that the six manifests agree at 3.16.0. Seven teaching candidates; three accepted, four rejected. Verdict: targeted revision; ship blocked until the three are corrected.

| # | Finding | Corrected by |
| --- | --- | --- |
| I-2 | The completion line called any write "over existing review rules" a failure, which upkeep does on purpose | the line now names the creation case: a creation request that wrote over an existing rubric instead of reporting it |
| I-3 | Step 2's completion had no result for upkeep that needs no replay cases | it adds "none were needed" for upkeep that admits and changes no rule |
| I-1 | The shape reference used "policy revision" without saying it is the commit section 2 has just described | section 2 names it there |

All three are wording inside the accepted meaning, and each was made in the skill file and its draft together; the two still match. The completion boundary is nine blockers, one more than accepted, because I-2 split one clause in two.

Checks on the corrected files: `sunstack lint` on the three skill folders, 0 errors, 0 warnings, the same 4 uncertain pieces with the same calls; `pnpm --dir tests/skills test`, 45 of 45 files, 418 passed, 2 skipped, on the first run; `typecheck` and `claude plugin validate .` passed.

`codex plugin list --marketplace sunstack --available --json` was run and exited 0. It lists the installed `sunstack-dev` at 3.14.1, which is the installed cache and not this branch, so it shows nothing about this change. No installed cache was refreshed.

**Implementation review, round 2, on `288df8d0`.** The lead reopened the three corrected anchors: all closed, nothing else changed in the skill files, no finding open. Verdict: great. Ship decision: a candidate ready for a pull request; not released, installed or accepted by the owner.

**First real use, 5 December evening.** The owner asked for the audit to be run on his two repositories. Two fresh Sol helpers ran the shipped skill at `163fe893`, read-only, on switchboard at `3600024a` (25 findings) and agent-collaboration at `4bada345` (30 findings); the Lead reopened 50 of the 55 at source. Both helpers were asked where the skill's text left them unsure, and both named one defect first: step 6 gives findings first, and the Return sentence listed them last. That is corrected here, inside the accepted boundary: the Return sentence now follows step 6's order and keeps every item it named, in the skill file and its draft alike. About twenty other notes from the two reports are kept with them in `tmp/practices-research/2026-12-05-review-method/audit-run-1/` and are not acted on in this change. The run is one use by two agents on the Lead's commission; it is not task G and shows no difference against a control.

**Still owed.** Tasks F, G and H and the trigger trials, which have not been run; the posture stays "drafted from user intent; behavior not yet evaluated". The review lead's check of the Return sentence's correction. The owner's read of the wording, and the merge. The Codex quick validator was run on both new skill folders on 5 December evening and both are valid.

## Review record

**Round 1, on revision 1 (`0622e642`), 5 December.** Reviewers: Opus for teaching (mental-model fit, depth coverage, transfer) and a Sol session at xhigh effort for structure (trigger routing, rule agreement), which also led. 25 candidates, each opened at its anchor by the lead, merged into 18 accepted findings: six blockers, eleven important, one minor. None rejected. Verdict: significant rewrite; decision: revise first.

| # | Finding | State after round 2 |
| --- | --- | --- |
| F01 | A commission or a stack's lower layer could choose the rules a change is graded by | partly closed; moved with run 3 |
| F02 | The Reviewer's list of rubric files sat behind the condition that needed it | partly closed; moved with run 3 |
| F03 | The review file's shape treated the comparison commit as the policy revision | closed |
| F04 | The split wording put two misses from one change on different sides, and made a two-miss rule impossible | partly closed; answered in revision 3 (specification R1.4; past-misses, "Setting cases aside" and "Who has seen what") |
| F05 | A writer who finds the cases has read the answers | closed |
| F06 | Upkeep could require a replay with no cases, and had no "no replay needed" | partly closed; answered in revision 3 (step 3's return to step 2; step 4's upkeep-only "not needed") |
| F07 | An audit asked for one half still inventoried the other | closed |
| F08 | The audit's grant allowed repository tools that neither write nor need credentials | closed |
| F09 | The audit had no fixed list of what to check in each standard | partly closed; answered in revision 3 (the audit's two calls; run 4's four link states and its one-recipe property) |
| F10 | "Not checkable by reading" had no test | closed |
| F11 | The audit called every uncovered entry point drift | closed |
| F12 | "Finds nothing" could retire a rule that changes obey | closed |
| F13 | A rule could be dropped for a job not shown to be required | closed |
| F14 | No test an agent could apply to tell method from a binding local rule | closed |
| F15 | A cold use was not told apart from approving the file or a briefed helper's read | closed |
| F16 | D1 said option A redoes nothing | closed |
| F17 | Neither description named a rubric or checklist | closed |
| F18 | The page compressed the trial's limits and its counts | closed |

The round 1 teaching reviewer's file reached the review folder through the Lead: its two writes were held by a permission prompt, and the Lead copied the pending text and wrote a provenance note. The reviewer later wrote the same text under its own directory, with the same digest.

**Round 2, on revision 2 (`3ce564dd`), 5 December.** The same Sol lead, and a fresh Opus teaching reviewer started in this worktree, which read the copied evidence. 13 of the 18 closed. 5 stayed partly open, and 17 teaching candidates became 15 new accepted findings: 20 open. One candidate was rejected (that the six-part rule layout should not be checked in a rubric the practice did not write). Verdict: targeted revision; decision: revise first for runs 1, 2 and 4, and run 3 held.

| # | Finding | Answered in revision 3 by |
| --- | --- | --- |
| N01 | Runs 1 and 2 already carried the held policy default: the shape reference prescribed it and the audit graded it | the shape reference's section 2 and its reader property; D15; run 3 moved out (D13); the assumption about option C stated (D1) |
| N02 | Run 4 was classed scoped, and its Git reads had no recorded decision | reclassed behavior-changing; a row in the sensitive-surface table; the section says what it reads and that it resolves and executes nothing |
| N03 | "Gate" meant different things in the practice and the audit | one definition of three terms in the shape reference (D12); stale-claims reports the same two wiring facts and defines nothing |
| N04 | The changed-path command compared against the wrong commit | run 3; edited in the held proposal, unreviewed |
| N05 | The proof plan had only refusing cases for cold use, held-out replay and gate replacement | tasks F and G each gain an accepting arm |
| N06 | Two misses of one broad class could admit a rule | past-misses: two misses count together only when one trigger and one check would have caught both; S1.4 |
| N07 | A finding nobody corrected was treated as false | upkeep's third route and past-misses' definition of a false finding; S1.5 |
| N08 | A route an adopted source requires was downgraded to a candidate | stale-claims: the three things a finding can be; the hand-off kind; S2.1 |
| N09 | "A rubric exists" could not be told from "review rules exist somewhere" | step 1 |
| N10 | Upkeep did not say when an earlier cold use still applies | step 5's three cases |
| N11 | Creation never wrote the upkeep table | the table's home moved to the shape reference; first rows at creation |
| N12 | The review skill and its link had no authoring route and no confined write | the shape reference's section on the review skill; the path check in Boundaries; the link out of scope (D14) |
| N13 | A held-out case can reach the writer through an amended source | past-misses, "Who has seen what"; S1.2 |
| N14 | The tooling access ceiling was defined against an environment the Reviewer controls | run 3; edited in the held proposal, unreviewed |
| N15 | Two skill examples reproduced the evidence repositories' own cases | both examples invented anew |

**Round 3, on revision 3 (`7b6d8def`), 5 December.** The same two reviewers. Of round 2's 20: 12 closed, 4 moved with the held proposal and still open there (F01, F02, N04, N14), and 4 stayed partly open. 7 teaching candidates became 2 new accepted findings and merged into 3 of the open ones; 2 were rejected as defects; the lead added 2 of its own. 8 open against this set, down from 16 on the same scope. Run 4 was accepted to implement. Runs 1 and 2: revise first. The lead also ruled that the four Run 3 findings transfer without closing, that D15 fixes the leak of the held trust policy, and that the stated assumption about option C is acceptable for writing run 1 into a pull request the owner reviews.

| # | Finding | Answered in revision 4 by |
| --- | --- | --- |
| F04 | The main path still reported one kind for a whole replay, so a case used to admit a rule could count as held out | step 4, its completion, the return, and past-misses' opening and stop: each set-aside case is held out or rehearsed |
| N13 | The same whole-replay label let a case whose answer arrived through an amended source count as held out | the same edits; unsettled findings are carried in the return too |
| N07 | A window of false findings could retire a rule that real misses had earned | upkeep's third route: narrow the trigger, replay it against the misses that admitted it, and retire only when no trigger tells the concern from its absence; S1.5 |
| N12 | The path check looked at a new file's parent and not at an existing file that is itself a link | Boundaries: the path and every existing parent resolve to themselves; an existing file must be a regular file; the check repeats for paths added later |
| P01 | The audit's inventory called every absent piece a finding, which breaks a rubric that is validly a review file alone | step 2 records presence and absence only; step 3 gains a fourth result, optional or a candidate; the reader section says a review skill and a host link are optional |
| P02 | "An adopted source" had no test, so a draft or superseded document could be cited as binding | stale-claims and run 1's step 2: adopted means named binding by the repository's instructions, or an accepted decision or contract nothing supersedes; otherwise a candidate with the question |
| P03 | The condition for creating a review skill contradicted keeping the upkeep table in the review file | one condition: a route needs depth. The table lives in the skill when there is one and at the end of the file otherwise |
| P04 | A changed routing row with no cold reader could come back as just "changed" | step 5's completion and the return name each changed rule and route with its cold use or as unrehearsed |

Not accepted in round 3, and what was done anyway: that two misses must come from different introducing changes (adopted as D16, a choice); and that "shown failing" needs an evidence form (one sentence added to the shape reference: shown means a receipt).

**Round 4, on revision 4 (`6a7f5e3c`), 5 December.** The same two reviewers. Of round 3's 8: 6 closed, N07 and P02 stayed partly open. The teaching reviewer closed all 7 of its round 3 candidates and raised 5, none above minor; the lead accepted 4 new findings and rejected one proposed fix. 6 open, down from 8. Runs 1 and 2: revise first.

| # | Finding | Answered in revision 5 by |
| --- | --- | --- |
| N07 | A rule's own retirement line, in the shape reference, still offered the old route; and a narrowed trigger could be fitted to the files of the old misses | the shape's Retire part; upkeep: the narrowed trigger must still name the concern; task G arm 2 adds a later true case on another path and a nearby false one |
| P02 | Step 3 of the audit used "an adopted source" before step 4's reference defined it | the definition moved to the audit's main path, before the steps; the reference points to it |
| Q01 | The path check required write authority over every parent folder, so a grant for one file was refused; and a checkout under a linked directory could never pass | Boundaries: two separate checks, one for the grant on the destination and one read-only check of the way to it, under the repository's resolved root |
| Q02 | Task G asked one refresh both to change a trigger and to record that no replay was needed | task G split into six arms, each with its own fixture and request |
| Q03 | CI wiring and the verification skill were listed as adopted sources, against the new definition | step 2: adopted sources, which a rule can rest on, and descriptive sources, which give routing its facts; specification R1.3 |
| Q04 | A review skill that is present got only "present" | the shape's reader section: a present skill's frontmatter; the audit checks a present optional piece against what the section says of it |

**Round 5, on revision 5 (`79e01dc1`), 5 December.** All 6 of round 4's findings closed. Run 2 was accepted to implement, after run 1's shape reference and run 4's section. Two new findings, both on run 1; one teaching candidate rejected (that the audit should say which recommendation fits a missing link). Runs 2 and 4 are unchanged in revision 6.

| # | Finding | Answered in revision 6 by |
| --- | --- | --- |
| R01 | A routing row's proof column could make a lane that merely runs into proof every author owes | the shape reference's "Routing rows": a row asks for proof an adopted source requires or the smallest proof that decides its claims, and notes any other lane as available; the gate section's sentence on the proof column; R1.5; task F's routing checks |
| R02 | Task G's destination arm expected a write without anything that needed writing | arm 6: one named defect and one request across its three variants |

**Round 6, on revision 6 (`df975068`), 5 December, run 1 only.** R02 closed. R01 stayed partly open and two findings were new, all three from the one change revision 6 made: 3 open, up from 2. Runs 2 and 4 keep their acceptance.

| # | Finding | Answered in revision 7 by |
| --- | --- | --- |
| R01 | The gate section and the routing rule each said what goes in the proof column, and only one said "smallest" | the gate section now points to the routing rule and decides nothing about the proof column; the routing rule says which of two deciding checks a row asks for; task F names the lane, pins one representative change and has the wider lane decide the same claim |
| S01 | The reader section did not carry the new property, so the audit would not check it | the reader section's routing bullet: each owed proof cites its adopted source or names the claim it decides; task H seeds three rows for one optional lane |
| S02 | Task G's destination arm said nothing else changes, without saying the upkeep table already had its row | arm 6's fixture seeds the row at the end of the review file |

**Round 7, on revision 7 (`fc8276ba`), 5 December, run 1 only.** R01 and S02 closed. S01 stayed partly open and one finding was new, both in the reader section's bullet on owed proof: 2 open, down from 3. Runs 2 and 4 keep their acceptance.

| # | Finding | Answered in revision 8 by |
| --- | --- | --- |
| S01 | The reader checked that an owed proof names a claim, and not that no smaller check decides the same claim | the reader section's new bullet, "Proof a row makes the author owe", which applies the routing rule whole and has three results |
| T01 | The reader required each row to state its basis in its own cell, which the writer's rule does not, so a compact row with a plain claim, or one whose authority is stated elsewhere in the rubric, would be marked broken | the same bullet: the basis is looked for in the whole rubric and the adopted sources; an unstated but supported basis is a candidate for clearer wording; task H seeds six rows |

**Round 8, on revision 8 (`d35c6bce`), 5 December, run 1 only.** S01 and T01 closed. Two findings were new, both in the same reader bullets: 2 open, the same as the round before. Runs 2 and 4 keep their acceptance.

| # | Finding | Answered in revision 9 by |
| --- | --- | --- |
| U01 | "An adopted source, wherever stated" let a row be its own authority, or let the file's being the rubric adopt every row | the reader bullet says what can adopt a row's demand: a source outside the rubric, a statement elsewhere in it that cites one, or instructions that say the rubric binds as written. Task H states each row's authority and adds the binds-as-written variant |
| U02 | "A lane noted as available is owed by no row" read as a statement about the lane everywhere, against a fixture where one row notes it and another owes it | the sentence is about the row that notes it |

**Round 9, on revision 9 (`0387e45e`), 5 December, run 1 only.** U01 and U02 closed. No finding is open against this set. Verdict: great. Decision: run 1 accepted to implement; runs 2 and 4 keep their acceptance, in the order 1, 4, 2. The four findings on the Reviewer change stay open in the held proposal.

Open findings by round: 18, 20, 8, 6, 2, 3, 2, 2, 0.

One teaching candidate was rejected as a design defect and kept as a note for whoever prepares task H: in the variant where the instructions say the rubric binds as written, every proof a row owes is kept as adopted, including the rows that were broken or not checkable in the baseline fixture, and the row that only notes a lane as available stays as it is. Each variant's expectations are frozen before its run.

What the acceptance covers and does not: it is a design acceptance, by inspection. No skill was run, tasks F to H and the trigger trials have not been run, and the acceptance is not an implementation review, a release decision or permission to merge.

**Independent program review, 6 December (E11).** A Sol reviewer read the whole testing, verification and review program at source, with this branch at `2d203e4b`, and would not land pull request 262 as it stood. Revision 10 answers findings 4, 5, 11 and 14, two of its cross-file results, its rows for D3 to D5 and E1, the drift half of its E5 row (the driver half, a call from maintenance into `practices-verification`'s driver reference, was not ruled and is not in revision 10), and its call table for this pull request, under D18 to D26. Revision 10 has not been through design review; its acceptance is owed before `skill-creation` writes it.

**Revision 10, design round 1, 6 December (E13).** A Sol structure seat on `codex-local`, which also led, and an Opus teaching seat on `claude-local` independent of the writer, on the delta `2d203e4b`..`2fecde9f`. Verdict: targeted revision; decision: revise first across runs 1, 2 and 4. Eleven accepted findings, two blockers: R10-01 (D18 had no current change-review consumer) and R10-02 (the edit sort came after the write); nine important, R10-03 to R10-11. Rejected: C5's cold-use exemption, C9's ban on reading the code a named test reaches, C12's selector examples, and two C14 nits. Revision 11 answers all eleven under D27 to D37 and has not been reviewed; the review lead reopens each anchor on the next pin.

**Revision 11, design round 2, 6 December (E14).** The same seats, on `3d699c65` against `2fecde9f`. Verdict: targeted revision; revise first. Six findings closed (R10-02, R10-04, R10-06, R10-07, R10-08, R10-11); five partly open (R10-01, R10-03, R10-05, R10-09, R10-10); three new (R11-01 to R11-03). Revision 12 answers the eight under D38 to D45 and has not been reviewed.

Open findings by round, revision 10's denominator: 11, 8.
