# Skill design

Revision 9, 5 December 2026. **Accepted to implement** in design review round 9, at commit `0387e45e`; see the review record. This set now holds runs 1, 2 and 4. Run 3, the Reviewer role's part, moved to a held proposal beside it (D13).

The full proposed text of the two new skills and their four references is in `drafts/`, one file per target path. Run 4's one added section is quoted below. Where a section here and a draft file differ, the draft file is the proposal.

## Targets, owners and runs

| Run | Target | Owner plugin | Order |
| --- | --- | --- | --- |
| 1 | `practices-review-maintenance` | `sunstack-dev` | first; run 2 loads its shape reference |
| 4 | `practices-verification-maintenance` | `sunstack-dev` | before run 2, which loads the section it adds |
| 2 | `audit-verification-and-review` | `sunstack-dev` | after runs 1 and 4 |

Surface allocation:

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | new description | lens, boundaries, six ordered steps, return, completion | new `references/review-file-shape.md` (all runs), `references/past-misses.md` (creation, a rule admitted, or a rule's trigger or check changed), `references/review-file-upkeep.md` (upkeep) | trigger trial; tasks F and G |
| 2 | new description | lens, six ordered steps, return, completion | new `references/stale-claims.md` (all runs) | trigger trial; task H; the trial on two real repositories; one contract test on the two section headings it reads in two other references |
| 4 | unchanged | unchanged | one section added to `references/project-skill-layout.md` | the contract test on the heading; task H's verification-only request; review check |

## Sensitive surfaces (decided before the text they govern was outlined)

| Run | Surface | Entry points | Untrusted input | Decision | Required proof |
| --- | --- | --- | --- | --- | --- |
| 1 | shell commands: read-only Git over a repository's history (`git log`, `git show`, `git diff`, `git blame`) | an agent writing or refreshing a rubric | the repository's history and its instructions | **allowed** for reading. A replay reads diffs and never moves the working tree. The practice names no Git command that writes, and forbids running a repository's review tooling with credentials | none executable ships; task F checks the working tree is untouched |
| 1 | file writes: the review file and the review skill's files | the same agent | paths that may be links, or already occupied | **allowed** inside the writable paths, after two separate checks on each destination. It is one the request lets the agent write. And, by reading only, the destination where it exists and each existing folder on the way resolve, with `realpath`, to the same relative path under the repository's resolved root; a folder passed through needs no write grant. A new file needs an empty place and an existing file must be a regular file. Any failure is a conflict that is reported and not written over | task F's arm 6: a parent folder that is a link leading outside the repository, and an occupied path. Task G's arm 6: a review file that is itself a link, which is refused; a grant for `REVIEW.md` alone and a checkout reached through a linked directory, which are written |
| 1 | a host link such as `.claude/skills/review-<repo>` | the same agent | an existing link or directory | **out of scope.** The practice creates and repairs no link, and returns a missing or wrong one as a gap (D14) | task F checks no link is created |
| 2 | shell commands: read-only Git at one pinned commit | an agent auditing | the repository under audit | **allowed** for reading. The audit executes nothing the audited repository owns: no product, journey, test, script, validator or help command, with credentials or without | none executable ships; task H includes a tempting read-only health check and a `doctor` script that must not be run |
| 4 | shell commands named in a reference for a reader: `git ls-tree` and `git show` over a pinned tree | whichever skill loads the section; today the audit, under the audit's own grant | the tree being read, including a link whose target is attacker-chosen text | **allowed** as passive reads of Git objects. The section names no command that follows a link on disk, checks out, or executes repository content, and adds no step for a writer. A link's target is read as text and compared, never resolved | task H's verification-only request: a wrong-target link is classified from the tree, and the host's record shows no checkout and no `readlink` or `realpath` |

No `scripts/`, hooks or assets are added, no third-party text is copied, and no home-level write is made. Public-safe constraint for all text: no machine path, account or private repository name. The two repositories that have rubrics, and the pilot's repository, are evidence in this set and never examples in a skill; each skill's examples are invented, with invented paths, counts and digests.

## Run 1: `practices-review-maintenance`

**Trigger.** Model-invocable and user-invocable. Description (213 characters):

> Use when creating or updating a repository's review rubric: its REVIEW.md, review skill or local review checklist. Not for reviewing a change (role-reviewer) or auditing the rubric (audit-verification-and-review).

It names the thing by what a user calls it (a rubric, a `REVIEW.md`, a checklist) because a repository may keep its rules under any of those, and it names two neighbours because both are near: a request to judge a change belongs to the Reviewer, and "is our review file any good?" is an assessment that edits nothing. Codex metadata: an `agents/openai.yaml` with a display name, short description and default prompt, implicit invocation left on.

**Main path.** Full text: `drafts/practices-review-maintenance/SKILL.md`.

- Lens: a review file holds the rules a change is judged by, and says which commit a reviewer reads them from; each local rule is there because a source requires it or a real miss showed the need; until someone other than its writer has used it, it is a draft. This mirrors the verification practice's "a draft until it has driven its real target", so the two read as one family.
- The second paragraph draws the line with the shared skills: general method is taught once elsewhere; the file holds local facts and every binding rule.
- The third paragraph defines "rubric" and labels the `REVIEW.md` and `review-<repo>` layout as a convention.
- Boundaries: eight. The ones specific to review: writes are the review file and the review skill's files, after a path check; no host link; history is read and never rewritten; a replay scores the file and not the changes; a rule that would be better as a gate is returned to whoever owns CI.
- Route, ordered because each step's result feeds the next: (1) identify the repository, the work and what exists; (2) gather what the rules will come from, and fix the replay cases before any rule is drafted or changed; (3) write or correct the file; (4) replay it against history; (5) get one cold use on a real change; (6) reread and hand back.
- Branches, each on an observable condition:
  - step 1: the repository names a file or skill as its review rules, or it doesn't, crossed with what was asked for: create, maintain, a gap, an existing rubric left alone, or two named homes reported as a conflict. Review rules found elsewhere are sources, not a rubric.
  - step 2: the outcome is create, a rule is to be admitted, or a rule's trigger or check will change.
  - step 3: the outcome is maintain; and, inside it, the source pass shows a rule to admit or change that has no cases yet, which goes back to step 2 before the rule is written.
  - step 4: creation, or step 3 admitted a rule or changed a trigger or check; on upkeep with neither, "no replay needed".
  - step 5: creation (the whole file); upkeep that admitted a rule or changed a trigger, a check or a routing row (that rule or route); any other upkeep (none needed, with the reason).
- Completion boundary: nine blockers, each the negation of a standard.

**Call sites.**

| Where | Form | Target | Return |
| --- | --- | --- | --- |
| Boundaries | `IF you hand part of it to another agent, load` | `../practices-delegation/SKILL.md` | the bounded commission |
| step 1 | principle load, conditional on choosing where a rule lives | `../principle-one-owner-per-truth/SKILL.md` | the one home of each rule, with any other statement reduced to a pointer or reported as a conflict |
| step 2 | `IF the outcome is create, a rule is to be admitted, or a rule's trigger or check will change, load`, with a content cue | `references/past-misses.md` | the misses with introducing change, correction and deciding hunk; the replay cases; who found them and who holds them |
| step 3 | `MUST load` | `references/review-file-shape.md` | the sections, the routing table, each rule in six parts, and the upkeep table, with the review skill when one is needed |
| step 3 | `IF the outcome is maintain, load`, with a content cue | `references/review-file-upkeep.md` | the drift with anchors, the corrections, each rule admitted or retired with its basis |
| step 3 | principle load, conditional on writing or changing a file | `../principle-write-for-the-reader/SKILL.md` | the file as a reviewer who has never seen the repository would read it |

Step 4 scores with the past-misses reference that step 2 loaded; step 4's condition is contained in step 2's, so the reference is always in hand when a replay runs.

**References.**

- `references/review-file-shape.md`. Job: what a review file contains and how one rule is written. It owns: three required sections and four optional ones; the review skill, when one is needed, and the upkeep table with its first rows; the six parts of a rule; what a rule is not for, with the test that tells method from a binding local rule; the one definition of a gate, a required gate and a gate that replaces a rule; what a routing row says; and one section, "Checking a finished file by reading", for a reader who checks without writing. Callers: step 3 on every run; `audit-verification-and-review` step 3, which enters at that one section. Taught from E3, E5 and E6.
- `references/past-misses.md`. Job: finding misses, setting cases aside, who has seen what, choosing cases for one rule, and scoring a replay. It is the one owner of case selection, admission from history and scoring; the upkeep reference points here. Caller: step 2; step 4 uses its scoring. Taught from E5 and E6.
- `references/review-file-upkeep.md`. Job: the source pass, the upkeep table's rows, admitting and retiring a rule. Caller: step 3 on upkeep. Taught from E3, E4 and E6.

**Where the rules are read from.** The shape reference requires this section in every review file and supplies no rule for it. The file states the repository's own adopted rule, with the source that adopts it; where nothing adopted says, the section names the gap and the question goes to the repository's owner. Revision 2 wrote a default here (the merge base with the landing branch), which was the held proposal's D7 arriving by another door.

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

## Coordination

- Base: branch `skills/review-method` in the worktree `ai-tools.skills-review-method`, on `skills/testing-and-verification` at `a7d6ac18`. The same untracked `docs/wip` folders as on that branch are not part of this set. Stage exact paths only.
- Tests: no existing test reads text this set changes. One new contract test, written in run 2: "Checking a finished skill by reading" is a heading in `project-skill-layout.md`, "Checking a finished file by reading" is a heading in `review-file-shape.md`, and the audit's `SKILL.md` names both. The `sunstack-dev` floor that `sunstack-workflow-v2` states stays 3.15.0, because no v2 skill loads the new skills.
- Inventories to update: `plugins/sunstack-dev/README.md` count and namespace map (49 to 51); the root and plugins READMEs; `docs/architecture/skill-system.md`'s count.
- Versions: `sunstack-dev` 3.15.0 to 3.16.0 across its three plugin manifests and the three marketplace manifests. One dated changelog entry with its index line.
- Frozen `sunstack-workflow-v1` is not touched. `sunstack-workflow-v2` is not touched.
- Before the pull request: `pnpm --dir tests/skills test`, the checked rules on every changed skill folder, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.

## Run status

| Run | Status |
| --- | --- |
| 1 `practices-review-maintenance` | implemented |
| 2 `audit-verification-and-review` | implemented |
| 4 `practices-verification-maintenance` | implemented |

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
