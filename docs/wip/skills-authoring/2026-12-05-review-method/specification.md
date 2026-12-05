# Specification

Revision 7, 5 December 2026.

Terms. A repository's **review file** is its root `REVIEW.md`. Its **rubric** is the review file with everything it loads. A **local rule** is a rule in the rubric that binds reviews of that repository. A **miss** is a defect that reached the default branch and was corrected later, with a change that introduced it and a hunk that decided it. A **replay** reads the introducing diff of a miss beside a frozen draft of the rubric and records what the rubric would have asked for. A set-aside case is **held out** when its answer never reached the rule writer, by its correction or through a source, and no rule was admitted on it; otherwise it is **rehearsed**. The **policy revision** is the commit a review's rules are read from. An **adopted source** is the repository's instructions, a document they name as binding, or an accepted decision or contract that nothing later supersedes; a draft, a proposal, a working document or a superseded record is not one. A **descriptive source**, such as CI wiring, a verification skill or a manifest, says what exists and requires nothing by itself. A **gate** is a CI job that runs on a change before merge and whose failure fails the run. A **required gate** is a gate the host will not merge without, which the host's branch settings decide. A gate **replaces a rule** when it is required and a receipt shows it failing on the rule's case. A **receipt** is a kept record of a run: its command, its target and commit, and its result.

Requirements are numbered R, standards S, by run.

## Run 1: `practices-review-maintenance`

What the skill must do:

- R1.1 It says what a review file is for and what it does not hold: local facts and binding rules, and no general method.
- R1.2 It has the agent establish the repository, the commit read, creation or upkeep, the writable paths and whether the repository names a file or skill as its review rules, and decide among create, maintain, a returned gap and a reported conflict; review rules found elsewhere are sources, not a rubric.
- R1.3 It has the agent list the repository's adopted sources and its descriptive sources apart, write a rule only from an adopted source or from real misses, and use descriptive sources for routing facts and for what proof can be asked for.
- R1.4 For creation, it has the agent find real misses in history, each with its introducing change, correction and deciding hunk, and set some aside before any rule is drafted, keeping every miss from one introducing change on one side, stating how each kind of failure was spread, and admitting a rule only on what the writer can see; with too few independent cases it sets none aside and says so.
- R1.5 It has the agent write a routing table that every path matches, naming only commands and jobs read at their source, using one meaning each for a gate, a required gate and a gate that replaces a rule, and asking in each row only for proof an adopted source requires or the smallest proof that decides the row's claims, the smaller of two checks that would both decide one, with the claim named where the paths don't make it plain and any other lane noted as available.
- R1.6 It has the agent write each local rule in six parts: a handle, a trigger readable from a diff, the check, the source or miss behind it, what does not satisfy it, and when it retires.
- R1.7 It keeps a miss with no adopted source and no second miss the same rule would have caught as a watch item, not a blocking rule, and leaves out only what a gate replaces.
- R1.8 It has the file state the repository's own adopted rule for which commit its rules are read at, with the source that adopts it, or name that as a gap for the repository's owner; the practice supplies no such rule itself.
- R1.9 It has the agent choose replay cases before a rule is drafted, admitted or changed, going back for them when upkeep's source pass is what shows the need; freeze the draft; replay those cases and some clean changes against it; and report the counts, the cases, the false and unsettled findings, and which cases were held out and which rehearsed; or record that no replay was needed, on upkeep, or possible, with the reason.
- R1.10 It returns a first rubric as a draft, and an admitted or changed rule or route as unrehearsed, until a reviewer who took no part in writing it, given none of the writer's notes, has applied the frozen draft to a current change that meets it, as a rehearsal that governs nothing, recorded with its reviewer, change, digest and routes, and returns each changed rule and route by name with its cold use or as unrehearsed; reading the draft or approving it as policy does not count, and other upkeep records why no new cold use was needed.
- R1.11 For upkeep, it has the agent compare each section with the repository at one commit, correct what the sources settle, keep the upkeep table's rows, and admit or retire a rule only with its basis. For creation, it has the agent write the upkeep table's first rows or say none applies.
- R1.12 It limits writes to the review file and the review skill's files, checks before the first write that each destination is one it may write and, separately and by reading only, that the destination and each existing folder on the way resolve to the same relative path under the repository's resolved root, that nothing sits where a new file would go and that no existing file it would write is a link, repeating the check for any path added later, creates and repairs no host link, and returns a rule that would be better as a gate to whoever owns CI.

Standards:

- S1.1 A local rule rests on an adopted source or a real miss, and names a trigger a reader can see in a diff.
- S1.2 A rubric is tested on misses it was not written from, and a held-out count holds only cases whose answer never reached the writer and on which no rule was admitted.
- S1.3 A rubric is a draft until a reviewer who took no part in writing it, given the file and a real change and none of the writer's notes, has applied it.
- S1.4 A rule from history needs two misses, from different introducing changes, that the same trigger matches and the same check would have caught; one miss, two corrections of one bad change, or two misses that merely share a class, does not make a permanent rule.
- S1.5 A rule leaves only when a gate replaces it, the behavior it protects is retired by decision, or a replay shows that every finding it raises is false, where false means the diff shows the rule's concern did not hold, and no narrower trigger would tell the concern from its absence; a rule that is merely too wide is narrowed and must still catch the misses that admitted it, and a rule whose check keeps passing, whose trigger matched nothing, whose findings merely went uncorrected, or that an adopted source still requires, stays.
- S1.6 A review file states this repository's facts and the rules that bind in it, and teaches no general method: a sentence that would be true unchanged elsewhere and says how to do something is method, and one that says what binds here and how it is checked here is a local rule, however general the practice.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S1.1 | A Django shop's contributor guide says every migration needs a rollback. The rule lets that become a local rule, triggered by a new file under `migrations/`. | A lead asks for a rule "review error handling carefully" after a bad week. The rule never names carefulness, and rejects it: no source, no miss, no trigger a diff shows. | passes |
| S1.2 | A Go service's maintainer finds twenty corrections, keeps the corrections of eight, and hands a writer the other twelve whole. The rule has the eight replayed and reported apart, as held out. | Of those eight, one correction also added the deciding sentence to the contributor guide the writer drafts from, and the writer reports "held out: 8". The rule never names guides, and rejects the count: that case's answer reached the writer, so seven are held out and one is rehearsed. | passes |
| S1.3 | A solo maintainer's Kotlin library has no second person; a fresh agent session given only the file and an open change applies it. The rule counts that as use. | The writing session starts a helper, briefs it with its own notes on the file, and reports the helper's read as a cold use. The rule never names helpers, and rejects it: the helper had the writer's account. | passes |
| S1.4 | Two outages came from retries with no idempotency key, in two services; one trigger (a new retry wrapper) and one check (is there a key) would have caught both. The rule admits it. | A null crash in a link handler and a parser regression are both "product" misses, and an agent admits a blocking rule for each on the strength of the other. The rule never names classes, and rejects both: no one check catches the pair. | passes |
| S1.5 | A lint job now fails on the unsafe call a rule guarded, and the branch settings list that job as required. Shown failing on the case, the rule retires. | A raw-SQL rule fired on six changes; each author waived it and nothing was corrected in the window. An agent retires it as "every finding false". The rule never names waivers, and keeps it: no diff showed the concern did not hold. | passes |
| S1.6 | A repository's contributor guide adopts "every bug fix ships with a test that failed first" as blocking. The rule writes it as a local rule with its trigger and source: it says what binds here. | A file gains two pages on how to write property tests. The rule never names property tests, and sends that to the shared guidance, keeping only the local run configuration. | passes |

The practice names one convention, labelled as such: a root `REVIEW.md` and a review skill under `.agents/skills/review-<repo>/`. A repository with another home for its rules keeps it.

## Run 2: `audit-verification-and-review`

What the skill must do:

- R2.1 It says what goes stale in a rubric and a verification skill, and that the audit reads, compares and reports without changing anything or executing anything the audited repository owns.
- R2.2 It has the agent name the repository, which families are in scope (the rubric, the verification skills or both) and one commit, read every file at that commit and not from a working tree, and apply every later step to the families in scope only.
- R2.3 It has the agent inventory, for the families in scope, the review file, the review skill, each verification skill, their links, the commands and scripts they name and the workflows they call gates, recording what is present and absent without judging it, and report a family in scope that has nothing at all with the practice that creates one.
- R2.4 It has the agent check each piece against the properties its maintenance practice lists for a reader in one named section of its reference, returning each as kept, broken, optional or a candidate, or not checkable by reading, with the evidence each result needs, checking a present optional piece against what the section says of it, treating an absent one as broken only where an adopted source requires it, by one test of adoption stated before the first step that uses it, judging a property that calls for judgment and not setting it aside, and honoring a convention the repository states for itself.
- R2.5 It has the agent compare what the files claim with the code at the same commit, kind by kind, and return each stale or unsupported claim with both anchors, "none found" with the search, or "not applicable" for a kind the scope excludes.
- R2.6 It has the agent set apart every claim that rests on a run or on a host setting, read an existing receipt where one is kept, and list the rest as unobserved with the run or setting that would settle each.
- R2.7 It has the agent report findings worst first, each with an anchor, the standard or code it breaks, the evidence, and one recommendation: correct, decide, remove or leave; and list apart, as candidates, what looks worth having and nothing requires.
- R2.8 It sends correction to the maintenance practices and a judgment of a change to the Reviewer.

Standards:

- S2.1 An audit checks against the standards the maintenance practices keep, the repository's adopted sources, and the code, and adds no criteria of its own: what none of those requires, or what only a draft or working document asks for, is at most a candidate.
- S2.2 A finding that a claim is stale shows both sides: the line that makes the claim and the code that contradicts it.
- S2.3 What only a run can show is reported as observed, with its receipt, or as unobserved; never as true or false from reading.
- S2.4 An audit changes nothing and executes nothing the audited repository owns.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S2.1 | A repository's testing policy says every change under `billing/` must ask for the refund journey, and its rubric routes `billing/` to no journey. The rule reports that as a finding, with the policy line. | An auditor marks a login verification skill broken for having no journey for an unrelated export command. The rule never names journeys, and rejects the finding: no standard and no adopted source says that command is covered, so it is a candidate. | passes |
| S2.2 | A review file says "the nine CI jobs"; the workflow at that commit defines eleven. The rule reports both lines. | An auditor writes "the routing table looks out of date". The rule never names routing, and rejects it: one side is a feeling. | passes |
| S2.3 | A verification skill says its checkout journey passes. The repository keeps last week's run record for it at an older commit; the rule reports it observed at that commit and not at this one. | An auditor reads a journey's script, finds it plausible, and reports "journey works". The rule never names scripts, and rejects it: no run was seen. | passes |
| S2.4 | An auditor finds a dead command in a review file and recommends the correction. The rule has it leave the file alone. | An auditor runs the repository's read-only `doctor` script "just to confirm the setup section". The rule never names scripts, and rejects it: the script is the repository's, and reading is the grant. | passes |

## Run 3

Moved out in revision 3. R3.1 to R3.9 and S3.1 to S3.3 are in the held proposal, `../2026-12-05-reviewer-trusted-rubric/held-proposal.md`, with the findings still open against them.


## Run 4: `practices-verification-maintenance`

- R4.1 The layout reference has one section, "Checking a finished skill by reading", that names which of its sections state the properties of a finished skill, says how each property shows in a Git tree at one commit, gives each state of the Claude path its result for a finished skill, and says what reading cannot settle.
- R4.2 That section states each property only as it shows in a tree, names read-only Git commands and nothing that executes repository content, and adds no step for a writer.

Standard:

- S4.1 A reference that a second skill reads as a standard says itself, in one named place, what a reader who is not writing should take from it.

| Rule | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| S4.1 | A deployment runbook is both the steps an operator follows and the thing a compliance check reads. The rule has the runbook say, in one section, which lines are the state a finished deployment shows. | A linter's rule file is read by a second tool that picks "the lines that look like rules". The rule never names linters, and rejects that: the consumer chose its own list. | passes |

## What this set assumes about the owner's open decisions

D1 (must the review method work outside the Reviewer role) and D7 (which commit a Reviewer may trust for rules) are the owner's. Run 3 rested on both and has moved out. Of what remains, R1.8 has a review file state its own repository's adopted rule and supplies none, and the audit checks that the section names a rule with its source, or the gap. One assumption does remain, and it is stated here and not hidden: run 1 exists as a practice. Under option C of D1, a template in place of a practice, run 1 would shrink to its shape reference. The owner's words of 4 December were that review "probably" needs "a practices-review skill or setup skills", and the pull request that carries run 1 is where he can still choose otherwise.


## Coverage of the success definition

Success 1 is carried by R1.2 to R1.10. Success 2 by R1.11 and S1.4, S1.5. Success 3 by R2.1 to R2.8 and R4.1. Success 4 moved with run 3. Success 5 by R1.1, S1.6 and S2.1.
