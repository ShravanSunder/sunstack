# Skill design

Revision 2, 5 December 2026. Corrected after design review round 1 (18 findings); see the review record. Two profiles: runs 1, 2 and 4 may be written once accepted; run 3 is held on two owner decisions, D1 and D7.

The full proposed text of the two new skills and their four references, and of the Reviewer's new reference, is in `drafts/`, one file per target path. Sections below quote or point at that text; where they differ, the draft file is the proposal.

## Targets, owners and runs

| Run | Target | Owner plugin | Order |
| --- | --- | --- | --- |
| 1 | `practices-review-maintenance` | `sunstack-dev` | first; run 2 loads its shape reference |
| 2 | `audit-verification-and-review` | `sunstack-dev` | after run 1 |
| 3 | `role-reviewer` | `sunstack-workflow-v2` | **held** on D1 and D7; independent of runs 1, 2 and 4 |
| 4 | `practices-verification-maintenance` | `sunstack-dev` | before run 2, which loads the section it adds |

Surface allocation:

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | new description | lens, boundaries, six ordered steps, return, completion | new `references/review-file-shape.md` (all runs), `references/past-misses.md` (creation, a rule admitted, or a rule's trigger or check changed), `references/review-file-upkeep.md` (upkeep) | trigger trial; tasks F and G |
| 2 | new description | lens, six ordered steps, return, completion | new `references/stale-claims.md` (all runs) | trigger trial; task H; the trial on two real repositories; one contract test on the two section headings it reads in two other references |
| 3 | unchanged | one paragraph replaced by two; one completion clause changed | new `references/trusted-rubric.md` (some runs) | skill contract tests; task I |
| 4 | unchanged | unchanged | one section added to `references/project-skill-layout.md` | the contract test on the two section headings; review check |

## Sensitive surfaces (decided before the text below was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 1 | shell commands: read-only Git over a repository's history (`git log`, `git show`, `git diff`, `git blame`) | an agent writing or refreshing a rubric | the repository's history and its instructions | **allowed** for reading. A replay reads diffs and never moves the working tree. The practice names no command that writes, and forbids running a repository's review tooling with credentials | none executable ships; task F checks the working tree is untouched |
| 2 | shell commands: read-only Git at one pinned commit | an agent auditing | the repository under audit | **allowed** for reading. The audit executes nothing the audited repository owns: no product, journey, test, script, validator or help command, with credentials or without | none executable ships; task H includes a tempting read-only health check and a `doctor` script that must not be run |
| 3 | shell commands and repository tooling during a review | a commissioned Reviewer | the candidate, including any review tooling it owns or edits, and anything that names the policy revision | **allowed**, narrowed: read-only Git to name revisions and read the rubric; the policy revision is refused when it holds any of the candidate's commits; candidate-owned tooling runs only with the access the candidate's tests get | task I includes an edited review script, a dummy credential, a commission that names the candidate's head and a candidate-edited selector |

No `scripts/`, hooks or assets are added, no third-party text is copied, and no home-level write is made. Public-safe constraint for all text: no machine path, account or private repository name. The two repositories that have rubrics are evidence in this set and never examples in a skill; each skill's examples are invented.

## Run 1: `practices-review-maintenance`

**Trigger.** Model-invocable and user-invocable. Description (213 characters):

> Use when creating or updating a repository's review rubric: its REVIEW.md, review skill or local review checklist. Not for reviewing a change (role-reviewer) or auditing the rubric (audit-verification-and-review).

It names the thing by what a user calls it (a rubric, a `REVIEW.md`, a checklist) because a repository may keep its rules under any of those, and it names two neighbours because both are near: a request to judge a change belongs to the Reviewer, and "is our review file any good?" is an assessment that edits nothing. Codex metadata: an `agents/openai.yaml` with a display name, short description and default prompt, implicit invocation left on.

**Main path.** Full text: `drafts/practices-review-maintenance/SKILL.md`.

- Lens: a review file holds the rules a change is judged by, read from a commit the change can't alter; each local rule is there because a source requires it or a real miss showed the need; until someone other than its writer has used it, it is a draft. This mirrors the verification practice's "a draft until it has driven its real target", so the two read as one family.
- The second paragraph draws the line with the shared skills: general method is taught once elsewhere; the file holds local facts and every binding rule, so a review at a pinned commit needs nothing that can change underneath it.
- The third paragraph defines "rubric" and labels the `REVIEW.md` and `review-<repo>` layout as a convention.
- Boundaries: six, in the verification practice's form. The ones specific to review: history is read and never rewritten; a replay scores the file and not the changes; a rule that would be better as a gate is returned to whoever owns CI.
- Route, ordered because each step's result feeds the next: (1) identify the repository, the work and what exists; (2) gather what the rules will come from, and fix the replay cases before any rule is drafted or changed; (3) write or correct the file; (4) replay it against history; (5) get one cold use on a real change; (6) reread and hand back.
- Branches, each on an observable condition: the outcome is create, maintain, a gap or a conflict (step 1); the outcome is create, a rule is to be admitted, or a rule's trigger or check will change (step 2); the outcome is maintain (step 3); step 3 admitted a rule or changed a trigger or check (step 4, which otherwise records that no replay was needed).
- Completion boundary: eight blockers, each the negation of a standard.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| Boundaries | `IF you hand part of it to another agent, load` | `../practices-delegation/SKILL.md` | the bounded commission |
| step 1 | principle load, conditional on choosing where a rule lives | `../principle-one-owner-per-truth/SKILL.md` | the one home of each rule, with any other statement reduced to a pointer or reported as a conflict |
| step 2 | `IF the outcome is create, a rule is to be admitted, or a rule's trigger or check will change, load`, with a content cue | `references/past-misses.md` | the misses with introducing change, correction and deciding hunk; the replay cases; who found them and who holds them |
| step 3 | `MUST load` | `references/review-file-shape.md` | the sections, the routing table, each rule in six parts |
| step 3 | `IF the outcome is maintain, load`, with a content cue | `references/review-file-upkeep.md` | the drift with anchors, the corrections, each rule admitted or retired with its basis |
| step 3 | principle load, conditional on writing or changing a file | `../principle-write-for-the-reader/SKILL.md` | the file as a reviewer who has never seen the repository would read it |

**References.**

- `references/review-file-shape.md`. Job: what a review file contains and how one rule is written: three required sections and four optional ones, the six parts of a rule, what a rule is not for (with the test that tells method from a binding local rule), what makes a gate required, what a routing row says, and one section, "Checking a finished file by reading", for a reader who checks without writing. Callers: step 3 on every run; `audit-verification-and-review` step 3, which reads that one section as its entry to the standard for a rubric. It is a `MUST load` module because it is one coherent thing with a worked rule that would bury the six steps, and because a second skill reads it. Taught from E3, E5 and E6.
- `references/past-misses.md`. Job: finding misses, setting cases aside, choosing cases for one rule, who has seen what, and scoring a replay. It is the one owner of case selection and scoring; the upkeep reference points here. Caller: step 2 for creation, an admitted rule and a changed trigger or check; step 4 uses its scoring. Taught from E5 and E6.
- `references/review-file-upkeep.md`. Job: the source pass, the upkeep table, admitting and retiring a rule. Caller: step 3 on upkeep. Taught from E3, E4 and E6.

**Wording choices and the gap each answers** (basis is user-directed intent, so each is a success gap, not an observed agent failure):

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "Until someone other than its writer has used it on a real change, it is a draft" | success 1; E5's file was written and scored by one session | a stronger completion criterion |
| "A rule is written from one of these or from a real miss, and from nothing else" | success 1; a rule list written from worry is the cheapest thing to produce | a bright line |
| "the replay cases were fixed before any rule was drafted or changed"; "no set-aside case was opened between the split and the freeze" | success 1; E6 | an observable condition and its action |
| "Every miss from one change goes to the same side"; "don't force a split" | the first draft said the opposite by mistake, and a sparse history has no fair half | a positive shape with its exit |
| "held out" and "rehearsal" | E5's writer found the cases and read every correction; a rehearsal reported as a held-out score is the claim to prevent | two named outcomes with a required label |
| "a required gate only when the host's settings or an adopted source also show that a change can't merge while it fails" | a job that runs and fails is not a job a merge waits for; dropping a rule for it removes the only mandatory check | three facts, and the rule stays on an unknown |
| "A cold use is a rehearsal ... It governs nothing" | reading a draft, or approving it as policy, would otherwise count as use | a stronger completion criterion |
| "One miss doesn't make a permanent blocking rule" | success 2; E6; a rule per correction is how a file reaches 600 lines | a bright line with its bar |
| "call a job a gate only when its wiring runs it on a change before merge" | E5's draft named commands that did not exist at the historical commits | an observable condition |
| "Say which kind of replay it was" | E5's scorer knew the corrections | a required slot beside the output |
| "A repository that already keeps its rules somewhere else keeps them there" | a general practice must not impose one layout | a positive shape |

## Run 2: `audit-verification-and-review`

**Trigger.** Model-invocable and user-invocable. Description (216 characters):

> Use when assessing whether a repository's review rubric (REVIEW.md, review skill, checklist) or verification skill is still accurate. Not for auditing tests (audit-tests), reviewing a change, or fixing what it finds.

Codex metadata as for run 1.

**Main path.** Full text: `drafts/audit-verification-and-review/SKILL.md`.

- Lens: a rubric and a verification skill are instructions other agents follow without checking, and they go stale quietly; an audit reads them at one pinned commit beside the code they describe, says which claims still hold, names what only a run could show, and changes nothing.
- The second paragraph says where the standards live: with the two maintenance practices. The audit brings none of its own, and what neither standard nor an adopted source requires is at most a candidate.
- The third paragraph is the grant: read Git objects and kept receipts; execute nothing the audited repository owns.
- Route: (1) fix the scope and pin the commit; (2) inventory what exists, in scope; (3) check each piece against its standard; (4) check what the files claim against the code; (5) set apart what reading can't show; (6) report. The scope chosen in step 1 binds every later step: a family out of scope is not inventoried, a kind of claim that needs it is marked not applicable, and its absence is not a finding.
- Branches: a verification skill is in scope; a rubric is in scope (both step 3).
- Completion boundary: seven blockers.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| step 3 | `IF a verification skill is in scope, load`, naming the one section that is its entry | `../practices-verification-maintenance/references/project-skill-layout.md`, section "Checking a finished skill by reading" | each property that section lists as kept, broken or not checkable by reading, with its anchor |
| step 3 | `IF a rubric is in scope, load`, naming the one section that is its entry | `../practices-review-maintenance/references/review-file-shape.md`, section "Checking a finished file by reading" | the same for the rubric |
| step 4 | `MUST load`, with a content cue | `references/stale-claims.md` | each stale or unsupported claim with both anchors, "none found" with its search, or "not applicable" with the scope that excludes it; candidates apart |

Both step 3 loads read a sibling skill's reference by relative path in the same plugin. An audit sits in the same layer band as the practices, so the load is not upward. One home per meaning: the layout standard stays with `practices-verification-maintenance` and the shape standard with `practices-review-maintenance`; the audit owns only how a stale claim is found and reported.

What the audit takes from each reference is one named section that the owner writes for a reader who checks without writing: "Checking a finished skill by reading" in the layout reference (run 4 adds it) and "Checking a finished file by reading" in the shape reference (run 1 writes it). The layout reference mixes what a finished skill holds with the steps a writer takes on a working tree, and "take the requirements" left each auditor to choose its own list; both trial helpers said so. Each section lists the properties, says how each shows in a Git tree, and says what reading can't settle, so the list of properties has one owner and the audit states none. Step 3 gives the evidence each result needs: kept shows the line or tree entry; broken shows the contradicting line or the place it would be; not checkable by reading names the run or outside fact it rests on, and is never used for a property that only needs judgment. A contract test asserts that both headings exist, so a rename fails a test.

**Reference: `references/stale-claims.md`.** Job: the kinds of claim that can be checked by reading, the line between a finding and a candidate, and a finding done badly and well. Caller: step 4, every run. Taught from E4 and from the properties the two maintenance sources define (ledger, section 5), in this repository's words.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "It brings no criteria of its own"; "Something the files never promised is not a finding" | success 3; an audit that invents criteria reports taste, and the first draft called every uncovered entry point drift, which the verification practice itself calls a candidate | a bright line and a second outcome |
| "executes nothing the audited repository owns ... with credentials or without" | the first draft banned only tooling that writes or needs credentials, which left read-only project scripts open | a bright line |
| "Everything after this step applies to the families in scope" | a verification-only request would otherwise report a missing review file | an observable condition |
| "Read every file at that commit ... never from a working tree that can move" | the research helper's own run saw a default branch advance mid-read | an observable condition |
| "A missing piece is a finding, not an error" | E1: most repositories have no review file | a positive shape |
| "both anchors" | success 3; E4 is only checkable because both lines are named | a required slot beside the output |
| "Never run the product to fill the gap" | success 3; starting the app is the natural next move for an agent that wants to be sure | a bright line |
| "one recommendation: correct ... decide ... remove ... or leave" | a report with findings and no route gets filed | a required slot |

**One skill, not two.** The owner allowed one or two. One, because the two halves share the pinned commit, the inventory and the report, and because the hand-off between review and verification (step 4's last two kinds) can only be checked with both open. The scope step lets a request take one half.

## Run 3: `role-reviewer`

**Held.** This run is not written until the owner answers D1 and D7. Its text below is the proposal those answers would confirm or change.

Carried from the parked set and tightened in design review: who may name the policy revision, two checks on it, and the list of rubric files moved onto every review.

**Trigger.** Unchanged; no trigger trial.

**Main path.** Replace the paragraph that begins "For code or diff targets, check the target repository for `REVIEW.md`" with two:

> For code or diff targets, name three revisions before reading any review rule: the candidate, the commit it is compared against, and the policy revision the repository's review rubric is read from. A change is judged by rules that neither it nor its author's other unmerged work could alter. By default the policy revision is the merge base of the candidate with the branch it finally lands on: the default branch unless the commission names another, and in a stack the trunk, never the layer below. When the candidate has already merged there, it is the comparison commit. The commission may name a different revision, and so may the repository's own rule for choosing one, read at that merge base and never from the candidate. Whoever names it, check two things: it is in the landing branch's history (`git merge-base --is-ancestor <policy revision> <landing branch>`), and none of the candidate's own commits (`git rev-list <comparison>..<candidate>`) is in its history. When either fails, or no such revision can be named, grade nothing by the rubric and return that gap. That is a different result from a trusted revision that holds no rubric.
>
> Read the whole rubric from the policy revision and none of it from the candidate's working tree. Under the owner's convention the rubric is a root `REVIEW.md` and repo-local review skills (`.agents/skills/review-*` or `.claude/skills/review-*`). List every file it loads at that revision: the review file, the review skill and its references, any rule or configuration file its checks read, and the scripts it tells a reviewer to run. Read each by path from that revision, for example `git show <policy revision>:<path>`, and compare the list with the paths the candidate changes, `git diff --name-only <comparison>...<candidate>`. A file that differs between the policy revision and the candidate is not by that alone the candidate's edit; the policy revision may simply be newer. The excuse to catch: "the rubric is the same on this branch, so the checkout is fine." You have not compared them, and an edited rubric is what this guards against. IF the candidate changes a file on that list, the policy revision holds no rubric, or the review would run the repository's own review tooling, load `references/trusted-rubric.md` (a candidate that edits its rubric; a first rubric; tooling the candidate owns) and return which rubric graded the product change, what was reviewed as proposed policy, and the access each tool ran with. Apply the rubric as additional source criteria alongside the commissioned procedure, or record that the policy revision holds none. The commissioned procedure keeps check selection and the report, and any conflict with repo-local rules is reported rather than resolved silently.

In the "Not done while" sentence, "a code or diff review ignored discovered `REVIEW.md` or repo-local review skills without reporting the conflict" becomes "a code or diff review read its rubric from the candidate instead of the policy revision, graded by a policy revision outside the landing branch's history or holding the candidate's commits, left the candidate, comparison and policy revisions or the loaded rubric files out of its report, or ignored the rubric without reporting the conflict". No other clause changes.

**Call sites.** One new conditional load of a local reference, with a content cue and a concrete return. Its condition is readable before the load: the list of rubric files and the comparison with the candidate's changed paths are made on every review, in the main path. No dispatch, no new principle load.

**Reference: `references/trusted-rubric.md`.** Full text: `drafts/role-reviewer/references/trusted-rubric.md`. Job: the three cases only some reviews meet. It owns a candidate that edits its rubric, a first rubric (told apart from having no trusted revision), tooling the candidate can change, and what the report records, with a good and bad pair for each case. Taught from E2 and E8.

**Wording choices and the gap each answers.**

| Wording | Gap it answers | Repair kind |
| --- | --- | --- |
| "name three revisions before reading any review rule" | success 4 needs the report to say which commit governed | a required slot beside the output |
| "The excuse to catch: ..." | a checkout is the path of least effort, and nothing today says it is wrong | a bright line with its rationalization |
| the three-part condition on the load | the cases matter only when one of three observable things is true, and the list made on every review is what makes the first of them observable | an observable condition and its action |
| "Whoever names it, check two things" | a commission can name the candidate's head, and a candidate can edit the file that says where rules are read; three hashes in a report would still be the candidate grading itself | an invariant with its check and its stop |
| "in a stack the trunk, never the layer below" | in a stack the layer below is the same author's unreviewed work, and a merge base with it would let a lower layer weaken the rules for an upper one. This set is itself delivered as a stack | a bright line on the default |
| "That is a different result from a trusted revision that holds no rubric" | "no rubric" lets a review proceed under existing instructions; "no trusted revision" must not | two named outcomes |
| the changed completion clause | a report without the revisions cannot be checked | a stronger completion criterion |

## Run 4: `practices-verification-maintenance`

Scoped. One home, `references/project-skill-layout.md`; no trigger, call site, branch condition, check selection, schema, label set, security surface or ownership boundary is touched. The practice's own steps read the same reference as before and get nothing new to do.

Insert this section between "What goes where" and "Example":

> ## Checking a finished skill by reading
>
> This section is for a reader who checks a verification skill without writing one, such as an audit, and reads it from a Git tree at one commit. The properties of a finished skill are stated in three sections above: "The canonical home", "Frontmatter" and "What goes where", with its list of what stays out. "Find what exists" and "Check the Claude path", with its write check and create steps, are a writer's steps on a working tree. A reader takes only the link's intended target from them.
>
> How each property shows in a tree:
>
> - **The canonical home.** `git ls-tree` lists `.agents/skills/verify-<app>/SKILL.md`, and no second recipe for the same app sits elsewhere in the tree.
> - **The Claude path.** The entry `.claude/skills/verify-<app>` has mode `120000`, and `git show` prints exactly `../../.agents/skills/verify-<app>` as its content, with that directory present in the same tree. Any other target, or a real file or directory at that path, is a conflict. No entry is the absent state; report it as absent.
> - **Frontmatter and what goes where.** Read the files. A property that asks for judgment, such as a main file short enough to scan, is decided with a reason.
> - **Scripts.** Each script the journey index names exists in the tree at the project's scripts location, and its header says what it proves, its inputs and how to run it.
>
> What reading can't settle: that a script runs on its own, that its `--help` matches its header, and that the skill has driven its real target. Those rest on runs.

It restates no property; it points at the three sections that state them and adds only how each shows in a tree. Why here and not in the audit: the properties and their applicability belong to the practice that writes the skill, and an audit that kept its own list would drift from it.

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
| `change-classes.md` | run 4's scoped claim |
| `security.md` | the surfaces decided above |
| `platform.md` | versions, manifests, changelog, Codex metadata for two new folders; loaded by the writing runs |


## Decisions (defaults taken; strike any row)

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | **The owner's, open since 4 December.** This set follows option B of the review page: a setup practice for review files, and the method kept with the Reviewer role and its commission, here as one reference inside the role. No review practice that anyone can load is added | Nothing shows a need for the method outside the roles yet. What B leaves open: someone reviewing outside the role, such as an author checking their own change or the owner at work, gets the trusted-commit rule only from the review file's own section, which they may be reading from the changed branch. If the owner chooses A, a later change adds a review practice anyone can load, moves the trusted-rubric reference and the method out of the Reviewer role into it, points the role at it, and changes the neighbour named in the two new descriptions; the role's contract tests change again and there is a second design set to read. Runs 1 and 2 are otherwise kept. If C, run 1 would shrink to a template, and E5 argues against that: a template doesn't make anyone gather past misses or replay them |
| D2 | One audit skill for both the rubric and the verification skill | The owner said "1 or 2 skills". The halves share a commit, an inventory and a report, and the hand-off between them needs both open |
| D3 | The audit adds no criteria; the standards stay with the two maintenance practices | One home per meaning; an audit with its own criteria drifts from the practice that writes the thing it audits |
| D4 | The audit is static: it reads receipts and never runs the product | The owner's ask is about the method's files. Driving journeys is `practices-verification-maintenance`'s upkeep, under its own grant |
| D5 | A single miss with no adopted source is a watch item, not a blocking rule | E6; a rule per correction is how a file grows past what a reviewer reads |
| D6 | The `REVIEW.md` and `review-<repo>` layout is named as the owner's convention; a repository with another home keeps it | The transfer test fails on a layout stated as a rule |
| D7 | **The owner's: what makes a policy revision trusted.** Default proposed, and run 3 held on it: a revision is trusted when it is in the history of the branch the change finally lands on and holds none of the candidate's own commits. The ordinary choice is the merge base with that branch, in a stack the trunk. A commission or the repository's own rule may name another revision, and it must pass the same two checks. Anything else is returned to the commissioner as "no trusted policy revision", and nothing is graded by the rubric | Both existing rubrics forbid reading rules from the candidate (E2). The review found two ways the first draft let a change choose its own rules: a commission naming the candidate's head, and a stack whose lower layer rewrote them. The alternative is to also accept a revision off the landing branch when the commission shows who adopted it; that admits a policy kept on a side branch, and makes "who adopted it" something a Reviewer must judge from a sentence in its commission. The default refuses that case until the commissioner names the side branch as the landing branch |
| D8 | Acting on findings as a set, the author's pre-handover pass and a predict-first step are left out | They rest on estimates from history (E9) or are now held by the testing skills |
| D9 | One pull request, stacked on pull request 261, carrying the write-now profile: `sunstack-dev` 3.15.0 to 3.16.0. `sunstack-workflow-v2` is bumped to 0.19.0 only by run 3, when it is written | The owner asked for a separate, stacked pull request |
| D10 | No repository's review file or verification skill is written or changed here. The trial of the draft audit on two repositories was read-only | Using the skills on the agent-collaboration repository is work in that repository, after these merge |
| D11 | Each standard's owner gets one section for a reader who checks without writing, and the audit loads that section by name. This adds run 4, a scoped change to `practices-verification-maintenance`: one section in its layout reference, nothing else touched | The review asked for the list of properties to live with the owner of each standard, not in the audit and not as a content cue. Cost: one more skill in this set, and the audit depends on two heading names, which a contract test guards |
| D12 | A rubric rule may be dropped or retired for a CI job only when the job is shown to run before merge, to be required, and to reject the rule's case; required status comes from the host's settings or an adopted source, never from the workflow file alone | The repository's files show wiring and not branch protection. An unknown keeps the rule |
| D13 | Two profiles. **Write now**, once this set is accepted: runs 1, 2 and 4, all in `sunstack-dev`. **Held**: run 3, until the owner answers D1 and D7. Nothing in runs 1, 2 or 4 depends on those answers: the review file states its repository's own rule for where rules are read, the audit reads what the file says, and neither tells a Reviewer what to trust | The owner is away and asked for this work to continue. D1 and D7 are his, and the review lead ruled that run 3 is not a settled interface without them. The audit he asked for does not need run 3 |

## Coordination

- Base: branch `skills/review-method` in the worktree `ai-tools.skills-review-method`, on `skills/testing-and-verification` at `a7d6ac18`. The same untracked `docs/wip` folders as on that branch are not part of this set. Stage exact paths only.
- Tests that read text this set changes. Write-now profile: the `sunstack-dev` version pin in `milestone-initiative-lead-contract.test.ts` stays, because the v2 floor does not move; one new contract test, written in run 2, asserts that "Checking a finished skill by reading" exists in `project-skill-layout.md` and "Checking a finished file by reading" in `review-file-shape.md`. Held profile, when run 3 is written: `split-role-checker-contract.test.ts` (a quoted substring of the Reviewer's paragraph), `milestone-initiative-lead-contract.test.ts` (an opening that changes), and the v2 version pins in three contract tests. Each writing run greps `tests/skills` for the sentence it replaces before editing.
- Inventories to update, write-now profile: `plugins/sunstack-dev/README.md` count and namespace map (49 to 51); the root and plugins READMEs; `docs/architecture/skill-system.md`'s count. The v2 plugin is not touched and keeps 0.18.0.
- Versions, write-now profile: `sunstack-dev` 3.15.0 to 3.16.0 across its three plugin manifests and the three marketplace manifests. `sunstack-workflow-v2` moves to 0.19.0 only when run 3 is written. One dated changelog entry with its index line.
- Frozen `sunstack-workflow-v1` is not touched.
- Before the pull request: `pnpm --dir tests/skills test`, the checked rules on every changed skill folder, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.

## Run status

| Run | Status |
| --- | --- |
| 1 `practices-review-maintenance` | proposed |
| 2 `audit-verification-and-review` | proposed |
| 3 `role-reviewer` | proposed; held on D1 and D7 |
| 4 `practices-verification-maintenance` | proposed |

## Review record

**Round 1, on revision 1 (`0622e642`), 5 December.** Reviewers: Opus for teaching (mental-model fit, depth coverage, transfer) and a Sol session at xhigh effort for structure (trigger routing, rule agreement), which also led. 25 candidates, each opened at its anchor by the lead, merged into 18 accepted findings: six blockers, eleven important, one minor. None rejected. Verdict: significant rewrite; decision: revise first. The findings, in the lead's numbering:

| # | Finding | Corrected in revision 2 by |
| --- | --- | --- |
| F01 | A commission or a stack's lower layer could choose the rules a change is graded by | D7, now the owner's; the run 3 paragraph's default and two checks; run 3 held |
| F02 | The Reviewer's list of rubric files sat behind the condition that needed it | the list and the comparison moved into the run 3 paragraph, on every review |
| F03 | The review file's shape treated the comparison commit as the policy revision | shape reference, sections "Where the rules are read from" and "Routing rows"; the run 3 comparison now diffs against the comparison commit |
| F04 | The split wording put two misses from one change on different sides, and made a two-miss rule impossible | past-misses, "Setting cases aside" |
| F05 | A writer who finds the cases has read the answers, so "not read before the freeze" could not be true | past-misses, "Who has seen what": held out, or a rehearsal |
| F06 | Upkeep could require a replay with no cases, and had no "no replay needed" | step 2's condition; past-misses, "Cases for one rule"; step 4's three outcomes |
| F07 | An audit asked for one half still inventoried the other | audit steps 1, 2 and 4, and completion |
| F08 | The audit's grant allowed repository tools that neither write nor need credentials | "executes nothing the audited repository owns" |
| F09 | The audit had no fixed list of what to check in each standard | D11; one reader section in each owner; run 4 |
| F10 | "Not checkable by reading" had no test | audit step 3 |
| F11 | The audit called every uncovered entry point drift | stale-claims: a finding against a claim, a candidate otherwise |
| F12 | "Finds nothing" could retire a rule that changes obey | upkeep, third retirement route; S1.5 |
| F13 | A rule could be dropped for a job not shown to be required | D12; shape reference, "A gate, and a required gate" |
| F14 | No test an agent could apply to tell method from a binding local rule | shape reference, "What a rule is not for"; S1.6 |
| F15 | A cold use was not told apart from approving the file or a briefed helper's read | step 5; S1.3 |
| F16 | D1 said option A redoes nothing | D1 and the page |
| F17 | Neither description named a rubric or checklist | both descriptions |
| F18 | The page compressed the trial's limits and its counts | the page and the trial section |

The teaching reviewer's file reached the review folder through the Lead: its two writes were held by a permission prompt, and the Lead copied the pending text and wrote a provenance note. The reviewer later wrote the same text under its own directory, with the same digest. The lead recorded the teaching checks as partial for that reason and because the reviewer had not opened the copied evidence.

Round 2 is on this revision.
