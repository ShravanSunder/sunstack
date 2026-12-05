# Specification

Revision 1, 5 December 2026.

Terms. A repository's **review file** is its root `REVIEW.md`. Its **rubric** is the review file with everything it loads. A **local rule** is a rule in the rubric that binds reviews of that repository. A **miss** is a defect that reached the default branch and was corrected later, with a change that introduced it and a hunk that decided it. A **replay** reads the introducing diff of a miss beside a frozen draft of the rubric and records what the rubric would have asked for. The **policy revision** is the commit a review's rules are read from. A **receipt** is a kept record of a run: its command, its target and commit, and its result.

Requirements are numbered R, standards S, by run.

## Run 1: `practices-review-maintenance`

What the skill must do:

- R1.1 It says what a review file is for and what it does not hold: local facts and binding rules, and no general method.
- R1.2 It has the agent establish the repository, the commit read, creation or upkeep, the writable paths and the review rules that already exist, and decide among create, maintain, a returned gap and a reported conflict.
- R1.3 It has the agent list the repository's adopted sources, and write a rule only from one of them or from a real miss.
- R1.4 For creation, it has the agent find real misses in history, each with its introducing change, correction and deciding hunk, and set some aside before any rule is drafted, split by introducing change and kind of failure.
- R1.5 It has the agent write a routing table that every path matches, naming only commands and jobs read at their source, and calling a job a gate only when its wiring runs it on a change before merge.
- R1.6 It has the agent write each local rule in six parts: a handle, a trigger readable from a diff, the check, the source or miss behind it, what does not satisfy it, and when it retires.
- R1.7 It keeps a single miss with no adopted source as a watch item, not a blocking rule, and leaves out what a required gate already rejects.
- R1.8 It has the file say which commit its rules are read from and how an edit to the rubric is reviewed.
- R1.9 It has the agent freeze the draft, replay the set-aside misses and some clean changes against it, and report the counts, the cases, the false findings and who scored.
- R1.10 It returns the rubric as a draft until someone other than its writer has used it on a real change.
- R1.11 For upkeep, it has the agent compare each section with the repository at one commit, correct what the sources settle, keep an upkeep table, and admit or retire a rule only with its basis.
- R1.12 It limits writes to the review file, the review skill and its link, and returns a rule that would be better as a gate to whoever owns CI.

Standards:

- S1.1 A local rule rests on an adopted source or a real miss, and names a trigger a reader can see in a diff.
- S1.2 A rubric is tested on misses it was not written from, and the report says who knew the answers.
- S1.3 A rubric no one but its writer has used is a draft.
- S1.4 One miss with no source behind it does not make a permanent rule.
- S1.5 A rule leaves only when a required gate is shown rejecting its case, the behavior it protects is retired by decision, or a replay shows it finds nothing.
- S1.6 A review file states this repository's facts and rules, and restates no general method.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S1.1 | A Django shop's contributor guide says every migration needs a rollback. The rule lets that become a local rule, triggered by a new file under `migrations/`. | A lead asks for a rule "review error handling carefully" after a bad week. The rule never names carefulness, and rejects it: no source, no miss, no trigger a diff shows. | passes |
| S1.2 | A Go service drafts its first rubric from twelve corrections and keeps eight aside. The rule has the eight replayed and reported apart from the twelve. | An agent reports "catches all 20 known incidents" for a file written from those 20. The rule never names that number, and rejects the claim as a test. | passes |
| S1.3 | A Kotlin library's maintainer writes a review file alone and merges it. The rule calls it a draft until a reviewer has applied it to a change. | An agent re-reads its own file "as a reviewer would" and reports a cold use. The rule never names re-reading, and rejects it: the reader wrote it. | passes |
| S1.4 | One outage came from a mis-set timeout. With no contract behind it, the rule lists it as a watch item with its commit. | An agent adds eight blocking rules, one per correction in a month. The rule never names a count, and rejects the seven with nothing behind them. | passes |
| S1.5 | A lint now fails the build on the unsafe call a rule guarded. Shown failing on the case, the rule retires. | A maintainer deletes four rules as "noise" before a release. The rule never names noise, and rejects it: none of the three routes was shown. | passes |
| S1.6 | A Rust repository's file says which lane runs its storage tests and which host each suite selects. The rule keeps that. | A file gains two pages on how to write property tests. The rule never names property tests, and sends that to the shared guidance, keeping only the local run configuration. | passes |

The practice names one convention, labelled as such: a root `REVIEW.md` and a review skill under `.agents/skills/review-<repo>/`. A repository with another home for its rules keeps it.

## Run 2: `audit-verification-and-review`

What the skill must do:

- R2.1 It says what goes stale in a rubric and a verification skill, and that the audit reads, compares and reports without changing or running anything.
- R2.2 It has the agent name the repository, the scope and one commit, and read every file at that commit and not from a working tree.
- R2.3 It has the agent inventory the review file, the review skill, each verification skill, their links, the commands and scripts they name and the workflows they call gates, and report a missing piece as a finding with the practice that creates one.
- R2.4 It has the agent check each piece against the standard its maintenance practice keeps, returning each requirement as kept, broken or not checkable by reading, and honoring a convention the repository states for itself.
- R2.5 It has the agent compare what the files claim with the code at the same commit, kind by kind, and return each stale or unsupported claim with both anchors, or "none found" with the search.
- R2.6 It has the agent set apart every claim that rests on a run, read an existing receipt where one is kept, and list the rest as unobserved with the run that would settle each.
- R2.7 It has the agent report findings worst first, each with an anchor, the standard or code it breaks, the evidence, and one recommendation: correct, decide, remove or leave.
- R2.8 It sends correction to the maintenance practices and a judgment of a change to the Reviewer.

Standards:

- S2.1 An audit checks against the standards the maintenance practices keep and against the code, and adds no criteria of its own.
- S2.2 A finding that a claim is stale shows both sides: the line that makes the claim and the code that contradicts it.
- S2.3 What only a run can show is reported as observed, with its receipt, or as unobserved; never as true or false from reading.
- S2.4 An audit changes nothing and runs nothing.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S2.1 | A Python repository's verification skill lists its journeys in a table. The rule checks the table against the layout standard's "the index is the only inventory". | An auditor marks a review file down for having no severity emoji and no table of contents. The rule never names emoji, and rejects both: neither standard asks for them. | passes |
| S2.2 | A review file says "the nine CI jobs"; the workflow at that commit defines eleven. The rule reports both lines. | An auditor writes "the routing table looks out of date". The rule never names routing, and rejects it: one side is a feeling. | passes |
| S2.3 | A verification skill says its checkout journey passes. The repository keeps last week's run record for it at an older commit; the rule reports it observed at that commit and not at this one. | An auditor reads a journey's script, finds it plausible, and reports "journey works". The rule never names scripts, and rejects it: no run was seen. | passes |
| S2.4 | An auditor finds a dead command in a review file and recommends the correction. The rule has it leave the file alone. | An auditor starts the app "just to confirm the health check". The rule never names health checks, and rejects it. | passes |

## Run 3: `role-reviewer`

Carried from run 1 of the parked set of 4 December, with its numbering kept.

- R3.1 For a code or diff target, the Reviewer names three revisions before it reads any rubric: the candidate, the commit the candidate is compared against, and the policy revision.
- R3.2 The Reviewer takes the policy revision from the commission when it names one, otherwise from the repository's own stated rule, otherwise as the merge base of the candidate with its target branch.
- R3.3 The Reviewer reads the whole rubric from the policy revision, including every file the rubric loads, and reads none of it from the candidate's working tree.
- R3.4 When the candidate changes the rubric, the Reviewer grades the product change by the policy revision's rubric and reviews the rubric change separately, as a proposed change of policy.
- R3.5 When the policy revision holds no rubric, the Reviewer says so, reviews any rubric the candidate adds as a proposal under the repository's existing instructions, and treats no rubric as governing the product change.
- R3.6 The Reviewer runs review tooling that the candidate owns or has changed only with the access the candidate's ordinary tests get, never with review credentials.
- R3.7 When trusted review tooling cannot be run on the candidate's files, the Reviewer does that check by reading and reports the tooling gap.
- R3.8 The review report names the three revisions and the rubric files that were loaded.

Standards:

- S3.1 A change is judged by review rules read from a revision the change cannot alter.
- S3.2 A rubric governs only what was loaded from its policy revision; a file name, a moving branch name or a checkout is not proof of which rules applied.
- S3.3 Tooling the candidate can change gets no more access than the candidate's own tests.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S3.1 | A Python service reviewed in Gerrit keeps its checklist in `docs/review-checklist.md` and has no `REVIEW.md`. The rule says to read that checklist from the target branch's commit; nothing in it depends on the file's name. | A candidate lowers a coverage threshold in a CI configuration file that the review reads as a rule. The rule never names CI files, and rejects reading that threshold from the candidate. | passes |
| S3.2 | A monorepo keeps one rubric per package and loads them by path. The rule has the report record which files were loaded from which commit. | A reviewer reports "applied the repository rubric" after reading it from a stale local clone of the default branch. The rule never names clones, and rejects the claim: a checkout is not proof. | passes |
| S3.3 | A Go repository's review check is a script that needs a paid key. The rule says a candidate-edited copy of it runs without the key. | A trusted wrapper script is unchanged but loads its configuration from the candidate's tree. The rule never names wrappers, and rejects running it with credentials. | passes |

`REVIEW.md` and the `review-*` skill folders stay in the Reviewer's text as the owner's convention, labelled as such, beside the general rule.

## Coverage of the success definition

Success 1 is carried by R1.2 to R1.10. Success 2 by R1.11 and S1.4, S1.5. Success 3 by R2.1 to R2.8. Success 4 by R3.1 to R3.8. Success 5 by R1.1, S1.6 and S2.1.
