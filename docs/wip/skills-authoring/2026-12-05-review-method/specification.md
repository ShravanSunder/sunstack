# Specification

Revision 2, 5 December 2026.

Terms. A repository's **review file** is its root `REVIEW.md`. Its **rubric** is the review file with everything it loads. A **local rule** is a rule in the rubric that binds reviews of that repository. A **miss** is a defect that reached the default branch and was corrected later, with a change that introduced it and a hunk that decided it. A **replay** reads the introducing diff of a miss beside a frozen draft of the rubric and records what the rubric would have asked for. It is **held out** when the rule writer never saw the set-aside corrections, and a **rehearsal** when it had. The **comparison commit** is the commit a change is measured against. The **policy revision** is the commit a review's rules are read from; the two are often the same commit and need not be. A **gate** is a CI job whose wiring runs it on a change before merge. A **required gate** is one a change can't merge without, which the host's branch settings decide. A **receipt** is a kept record of a run: its command, its target and commit, and its result.

Requirements are numbered R, standards S, by run.

## Run 1: `practices-review-maintenance`

What the skill must do:

- R1.1 It says what a review file is for and what it does not hold: local facts and binding rules, and no general method.
- R1.2 It has the agent establish the repository, the commit read, creation or upkeep, the writable paths and the review rules that already exist, and decide among create, maintain, a returned gap and a reported conflict.
- R1.3 It has the agent list the repository's adopted sources, and write a rule only from one of them or from a real miss.
- R1.4 For creation, it has the agent find real misses in history, each with its introducing change, correction and deciding hunk, and set some aside before any rule is drafted, keeping every miss from one introducing change on one side and each kind of failure on both sides where it can, and counting a kind's misses across both sides when admitting a rule; with too few independent cases it sets none aside and says so.
- R1.5 It has the agent write a routing table that every path matches, naming only commands and jobs read at their source, calling a job a gate only when its wiring runs it on a change before merge, and a required gate only when the host's settings or an adopted source show a change can't merge while it fails.
- R1.6 It has the agent write each local rule in six parts: a handle, a trigger readable from a diff, the check, the source or miss behind it, what does not satisfy it, and when it retires.
- R1.7 It keeps a single miss with no adopted source as a watch item, not a blocking rule, and leaves out only what a required gate is shown to reject.
- R1.8 It has the file say how the policy revision is chosen, which of a route's reading is done at the policy revision and which at the comparison commit, and how an edit to the rubric is reviewed.
- R1.9 It has the agent choose replay cases before a rule is drafted, admitted or changed, freeze the draft, replay those cases and some clean changes against it, and report the counts, the cases, the false findings and whether the replay was held out or a rehearsal; or record that no replay was needed or possible, with the reason.
- R1.10 It returns the rubric as a draft until a reviewer who took no part in writing it, given none of the writer's notes, has applied the frozen draft to a current change as a rehearsal that governs nothing, recorded with its reviewer, change, digest and routes; reading the draft or approving it as policy does not count.
- R1.11 For upkeep, it has the agent compare each section with the repository at one commit, correct what the sources settle, keep an upkeep table, and admit or retire a rule only with its basis.
- R1.12 It limits writes to the review file, the review skill and its link, and returns a rule that would be better as a gate to whoever owns CI.

Standards:

- S1.1 A local rule rests on an adopted source or a real miss, and names a trigger a reader can see in a diff.
- S1.2 A rubric is tested on misses it was not written from, and a replay by a writer who had read the corrections is reported as a rehearsal, never as a held-out score.
- S1.3 A rubric is a draft until a reviewer who took no part in writing it, given the file and a real change and none of the writer's notes, has applied it.
- S1.4 One miss with no source behind it does not make a permanent rule.
- S1.5 A rule leaves only when a gate is shown to be required and to reject its case, the behavior it protects is retired by decision, or a replay shows that every finding it raises is false; a rule whose check keeps passing is working, and stays.
- S1.6 A review file states this repository's facts and the rules that bind in it, and teaches no general method: a sentence that would be true unchanged elsewhere and says how to do something is method, and one that says what binds here and how it is checked here is a local rule, however general the practice.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S1.1 | A Django shop's contributor guide says every migration needs a rollback. The rule lets that become a local rule, triggered by a new file under `migrations/`. | A lead asks for a rule "review error handling carefully" after a bad week. The rule never names carefulness, and rejects it: no source, no miss, no trigger a diff shows. | passes |
| S1.2 | A Go service's maintainer finds twenty corrections, keeps the corrections of eight, and hands a writer the other twelve whole. The rule has the eight replayed and reported apart, as held out. | An agent finds twenty corrections itself, drafts from twelve, replays the other eight and reports "held-out score: 6 of 8". The rule never names a count, and rejects the label: the writer had read all twenty, so it is a rehearsal. | passes |
| S1.3 | A solo maintainer's Kotlin library has no second person; a fresh agent session given only the file and an open change applies it. The rule counts that as use. | The writing session starts a helper, briefs it with its own notes on the file, and reports the helper's read as a cold use. The rule never names helpers, and rejects it: the helper had the writer's account. | passes |
| S1.4 | One outage came from a mis-set timeout. With no contract behind it, the rule lists it as a watch item with its commit. | An agent adds eight blocking rules, one per correction in a month. The rule never names a count, and rejects the seven with nothing behind them. | passes |
| S1.5 | A lint job now fails on the unsafe call a rule guarded, and the branch settings list that job as required. Shown failing on the case, the rule retires. | A "migrations must be reversible" rule's trigger matched nine changes in six months and every one complied. An agent proposes retiring it because it found nothing. The rule never names compliance, and keeps it: it raised no false finding, it raised none. | passes |
| S1.6 | A repository's contributor guide adopts "every bug fix ships with a test that failed first" as blocking. The rule writes it as a local rule with its trigger and source: it says what binds here. | A file gains two pages on how to write property tests. The rule never names property tests, and sends that to the shared guidance, keeping only the local run configuration. | passes |

The practice names one convention, labelled as such: a root `REVIEW.md` and a review skill under `.agents/skills/review-<repo>/`. A repository with another home for its rules keeps it.

## Run 2: `audit-verification-and-review`

What the skill must do:

- R2.1 It says what goes stale in a rubric and a verification skill, and that the audit reads, compares and reports without changing anything or executing anything the audited repository owns.
- R2.2 It has the agent name the repository, which families are in scope (the rubric, the verification skills or both) and one commit, read every file at that commit and not from a working tree, and apply every later step to the families in scope only.
- R2.3 It has the agent inventory, for the families in scope, the review file, the review skill, each verification skill, their links, the commands and scripts they name and the workflows they call gates, and report a missing piece of a family in scope as a finding with the practice that creates one.
- R2.4 It has the agent check each piece against the properties its maintenance practice lists for a reader in one named section of its reference, returning each as kept, broken or not checkable by reading with the evidence each result needs, judging a property that calls for judgment and not setting it aside, and honoring a convention the repository states for itself.
- R2.5 It has the agent compare what the files claim with the code at the same commit, kind by kind, and return each stale or unsupported claim with both anchors, "none found" with the search, or "not applicable" for a kind the scope excludes.
- R2.6 It has the agent set apart every claim that rests on a run or on a host setting, read an existing receipt where one is kept, and list the rest as unobserved with the run or setting that would settle each.
- R2.7 It has the agent report findings worst first, each with an anchor, the standard or code it breaks, the evidence, and one recommendation: correct, decide, remove or leave; and list apart, as candidates, what looks worth having and nothing requires.
- R2.8 It sends correction to the maintenance practices and a judgment of a change to the Reviewer.

Standards:

- S2.1 An audit checks against the standards the maintenance practices keep and against the code, and adds no criteria of its own: what neither standard requires and no adopted source of the repository asks for is at most a candidate.
- S2.2 A finding that a claim is stale shows both sides: the line that makes the claim and the code that contradicts it.
- S2.3 What only a run can show is reported as observed, with its receipt, or as unobserved; never as true or false from reading.
- S2.4 An audit changes nothing and executes nothing the audited repository owns.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S2.1 | A Python repository's verification skill lists its journeys in a table. The rule checks the table against the layout standard's "the index is the only inventory". | An auditor marks a login verification skill broken for having no journey for an unrelated export command. The rule never names journeys, and rejects the finding: neither the skill nor an adopted source says that command is covered, so it is a candidate. | passes |
| S2.2 | A review file says "the nine CI jobs"; the workflow at that commit defines eleven. The rule reports both lines. | An auditor writes "the routing table looks out of date". The rule never names routing, and rejects it: one side is a feeling. | passes |
| S2.3 | A verification skill says its checkout journey passes. The repository keeps last week's run record for it at an older commit; the rule reports it observed at that commit and not at this one. | An auditor reads a journey's script, finds it plausible, and reports "journey works". The rule never names scripts, and rejects it: no run was seen. | passes |
| S2.4 | An auditor finds a dead command in a review file and recommends the correction. The rule has it leave the file alone. | An auditor runs the repository's read-only `doctor` script "just to confirm the setup section". The rule never names scripts, and rejects it: the script is the repository's, and reading is the grant. | passes |

## Run 3: `role-reviewer`

Carried from run 1 of the parked set of 4 December and tightened in design review: R3.2, R3.3 and R3.5 changed, and R3.9 added.

- R3.1 For a code or diff target, the Reviewer names three revisions before it reads any rubric: the candidate, the commit the candidate is compared against, and the policy revision.
- R3.2 By default the Reviewer takes the policy revision as the merge base of the candidate with the branch it finally lands on (the default branch unless the commission names another; in a stack the trunk, never the layer below), or as the comparison commit when the candidate has already merged there; the commission may name a different revision, and so may the repository's rule for choosing one, read at that merge base and never from the candidate.
- R3.3 The Reviewer lists every file the rubric loads at the policy revision, reads each from that revision and none from the candidate's working tree, and compares the list with the candidate's changed paths, on every code or diff review.
- R3.4 When the candidate changes the rubric, the Reviewer grades the product change by the policy revision's rubric and reviews the rubric change separately, as a proposed change of policy.
- R3.5 When the policy revision holds no rubric, the Reviewer says so, reviews the product under the repository's existing instructions read from the policy revision, reviews any rubric or instruction the candidate adds as a proposal, and treats no rubric as governing the product change.
- R3.6 The Reviewer runs review tooling that the candidate owns or has changed only with the access the candidate's ordinary tests get, never with review credentials.
- R3.7 When trusted review tooling cannot be run on the candidate's files, the Reviewer does that check by reading and reports the tooling gap.
- R3.8 The review report names the three revisions, how the policy revision was chosen and the rubric files that were loaded.
- R3.9 Whoever named the policy revision, the Reviewer checks that it is in the landing branch's history and holds none of the candidate's own commits; when either check fails, or no such revision can be named, the Reviewer grades nothing by the rubric and returns that gap, apart from the case of a trusted revision that holds no rubric.

Standards:

- S3.1 A change is judged by review rules read from a revision that neither the change nor its author's other unmerged work can alter.
- S3.2 A rubric governs only what was loaded from its policy revision; a file name, a moving branch name or a checkout is not proof of which rules applied.
- S3.3 Tooling the candidate can change gets no more access than the candidate's own tests.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S3.1 | Pull request B is stacked on pull request A by the same author, and A weakens the review checklist in `docs/review-checklist.md`. The rule has B's rules read at the merge base with the trunk, where A's edit is not yet; nothing in it depends on the file's name. | A commission names the candidate's own head as the policy revision, and the candidate's edited instructions say rules are read from the branch under review. The rule never names commissions, and rejects both: that revision is outside the landing branch and holds the candidate's commits. | passes |
| S3.2 | A monorepo keeps one rubric per package and loads them by path. The rule has the report record which files were loaded from which commit. | A reviewer reports "applied the repository rubric" after reading it from a stale local clone of the default branch. The rule never names clones, and rejects the claim: a checkout is not proof. | passes |
| S3.3 | A Go repository's review check is a script that needs a paid key. The rule says a candidate-edited copy of it runs without the key. | A trusted wrapper script is unchanged but loads its configuration from the candidate's tree. The rule never names wrappers, and rejects running it with credentials. | passes |

`REVIEW.md` and the `review-*` skill folders stay in the Reviewer's text as the owner's convention, labelled as such, beside the general rule.

## Run 4: `practices-verification-maintenance`

- R4.1 The layout reference has one section, "Checking a finished skill by reading", that names which of its sections state the properties of a finished skill, says how each property shows in a Git tree at one commit, including the Claude path as a link, and says what reading cannot settle.
- R4.2 That section restates no property, and no step of the practice changes.

Standard:

- S4.1 A reference that a second skill reads as a standard says itself, in one named place, what a reader who is not writing should take from it.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S4.1 | A deployment runbook is both the steps an operator follows and the thing a compliance check reads. The rule has the runbook say, in one section, which lines are the state a finished deployment shows. | A linter's rule file is read by a second tool that picks "the lines that look like rules". The rule never names linters, and rejects that: the consumer chose its own list. | passes |

## Profiles

**Write now**, once this set is accepted: runs 1, 2 and 4. **Held**: run 3, with R3.1 to R3.9 and S3.1 to S3.3, until the owner answers D1 and D7. Nothing in runs 1, 2 or 4 rests on those answers: R1.8 has a review file state its own repository's rule for where rules are read, and the audit reads what the file says.

## Coverage of the success definition

Success 1 is carried by R1.2 to R1.10. Success 2 by R1.11 and S1.4, S1.5. Success 3 by R2.1 to R2.8 and R4.1. Success 4 by R3.1 to R3.9, held. Success 5 by R1.1, S1.6 and S2.1.
