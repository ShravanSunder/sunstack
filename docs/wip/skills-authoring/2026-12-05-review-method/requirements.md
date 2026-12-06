# Requirements

## The change

Revision 14, 6 December 2026, after design review round 4 (E16), under the Lead's rulings D51 and D52 on the two findings still partly open, R10-10 and R11-01. Revision 14 ties review maintenance's source-read completion to what the run wrote or revised, carrying an unchanged claim it can't check as an open check that doesn't block `changed`; and has the audit establish its local-only guard on the reading host, in the option form `git --no-lazy-fetch`, before its first read, with the Lead's run of 6 December as evidence. Revision 13 follows.

Revision 13, 6 December 2026, after design review round 3 (E15), under the Lead's rulings D46 to D50, one per finding still open: R10-01, R10-10, R11-01 and R11-02 partly, and R12-01. Revision 13 corrects task H's legacy-label case and orders the reader's judgments on where rules are read; gives open checks a place in the completion and Return; makes local-only reading a precondition of the audit's first read, by `GIT_NO_LAZY_FETCH=1`; orders the audit re-entry in both maintenance practices; and replaces the blanket rule for edits to the section with the general landing rule. The interim gap stays as stated; the Lead takes it to the owner. Revision 12 follows.

Revision 12, 6 December 2026, after design review round 2 (E14), under the Lead's rulings D38 to D45, one per finding still open: R10-01, R10-03, R10-05, R10-09 and R10-10 partly, and R11-01 to R11-03. Revision 12 states the interim gap on where rules are read instead of claiming it closed; separates an edit's kind from where it may ride; puts the routing conditions in the writer's standard; bounds the verification upkeep's row selection; limits journey-dependent audit checks and carries "not checked" to both callers; puts the local-only read boundary in the audit's grant; moves audit re-entry to the main paths; and hands back creation on a product branch before replay. Revision 11 follows.

Revision 11, 6 December 2026, after design review round 1 of revision 10 (E13), under the Lead's rulings D27 to D37. Revision 11 keeps the section on where rules are read always present, carrying the owner's rule; sorts each edit before the first write on a product branch; tightens what lets a fact fix ride; binds the audit to the maintenance target's commit and journeys; extends the named-test read to verification upkeep; and gives the audit three outcomes for a rule's basis. Revision 10 follows.

Revision 10, 6 December 2026. Three runs, each on one skill, numbered 1, 2 and 4. They give a repository's review file a shared practice that writes it and keeps it true, add a read-only audit of a repository's rubric and verification skill, and give the verification layout a section an audit can read as its standard. Revision 10 answers an independent review of the whole program (E11) with the owner's answers of 6 December (E12): the shape reference states the owner's rule for where a review reads its rules, a stale fact and a changed requirement land differently, one sentence says what a rule may rest on, and both maintenance practices take their list of what is stale from the audit. Run 3 of revisions 1 and 2, the Reviewer role reading its rules from a commit a change cannot alter, is no longer in this set: it moved to a held proposal beside it, `../2026-12-05-reviewer-trusted-rubric/held-proposal.md`, and its successor is the review practice of the next pull request.

Two terms. A repository's **review file** is its root `REVIEW.md`. Its **rubric** is the review file together with everything it loads, including its review skill.

| Run | Skill | Kind | Class and claim |
| --- | --- | --- | --- |
| 1 | `sunstack-dev:practices-review-maintenance` | create | Behavior-changing. A new model-invocable skill: trigger, main path, three references. Revision 10 changes its description, two steps, three of its calls, and adds two calls (to the audit and to `audit-tests`). |
| 2 | `sunstack-dev:audit-verification-and-review` | create | Behavior-changing. A new model-invocable skill: trigger, main path, one reference. Revision 10 changes two kinds in its reference; its trigger, main path and read-only grant are unchanged. Revision 11 changes its main path in three places: the read grant names the past commits the pin reaches and the clone's branch names (D27, D32), a verification scope can be limited to named journeys (D36), and step 4's completion accepts "checked in step 3". Its trigger is unchanged, and it still executes nothing. |
| 4 | `sunstack-dev:practices-verification-maintenance` | update | Behavior-changing. Revision 9 added one section, "Checking a finished skill by reading", to `references/project-skill-layout.md`. Revision 10 goes further, and the earlier claim that no step changes no longer holds (D21, D22): step 3 loads the audit for its list of what is stale, `references/project-capability-maintenance.md` loses its own source comparison, the Claude link follows the layout's states in the writer's steps too, and three call targets take the portable form (D25). Its trigger is unchanged. |

Reusable behavior, one sentence each:

1. This skill helps an agent reliably write a repository's first review file from adopted sources and real misses, and keep it true, when a repository has no rubric or its rubric has drifted.
2. This skill helps an agent reliably say which claims in a repository's rubric and verification skill still hold, without changing or running anything, when someone asks whether they can be trusted.
3. (Run 4.) This skill's layout reference helps a reader who is not writing a verification skill tell which of its statements describe a finished skill and how each shows in a Git tree; and, from revision 10, this skill helps an agent keep a verification skill true by correcting what the audit found stale, without a second comparison of its own.

Existing owners of the behavior (searched in `plugins/sunstack-dev/skills`, `plugins/sunstack-workflow-v2/skills`, `plugins/skill-authoring/skills`):

- Creating and keeping a verification skill: `practices-verification-maintenance`. It is the model for run 1 and the standard run 2 audits against.
- Creating or keeping a review file: no skill. Two repositories have one, each with its own upkeep table.
- Assessing a rubric or a verification skill without editing it: no skill before this set. `practices-verification-maintenance`'s upkeep read and corrected in one pass; from revision 10 it takes the reading from the audit.
- Assessing named tests by reading: `audit-tests`, whose route for a few named tests skips its baseline run (`audit-tests/SKILL.md:14`). Revision 10 has review maintenance load it on that route only.
- Which commit a review's rules are read from: `role-reviewer/SKILL.md:30` says to check the target repository for `REVIEW.md` and repo-local review skills, and names no commit. The owner answered the rule on 6 December (answer 1 below). This set states it once, in the shape reference; how a reviewer finds that commit belongs to the review practice of the next pull request.

Baseline: branch `skills/review-method`, stacked on `skills/testing-and-verification` at `a7d6ac18` (pull request 261): `sunstack-dev` 3.15.0, `sunstack-workflow-v2` 0.18.0. This set changes `sunstack-dev` only.

## The need, and the success definition in the owner's words

Owner statements, typed by him (typos fixed, meaning kept).

4 December 2026, as recorded on the review page: review "probably" needs "a practices-review skill or setup skills", and if this works he will use it at work.

5 December 2026:

- "2. We need to audit repos' skills for verification and review methodology (1 or 2 skills)."
- On staging that as the next set: "Yes. You know the main repo is the agent-collaboration repo?"
- "You can get this done, and follow the same process for a separate PR for reviews and a separate stacked worktree?"

6 December 2026, his answers after the independent review of the whole program (E11), as the Lead put the questions to him:

1. On what a review promises about its rules: "A. Not from the change itself, and the source is named".
2. "Changes to agents.md, review.md skills, or baselines should always be a separate intentional PR, right". The Lead confirmed it as the default.
3. On whether a fix that only keeps a review file's facts true may ride with the change that made them untrue: "A. Yes; a change to what the rules require is still separate".
4. On a baseline that only tightens: "B. Yes, when the edit only makes the check stricter".
5. "The maintaining review instructions and maintaining verification need to audit and see if the skills and tests (depending on routing instructions to skills) make sense."
6. On counting rejected findings: "A. Yes, drop it; sample by hand when a rule seems noisy".
7. "Remember to follow the standards on how to reference practices and other skills; I had empirically validated it in a prior PR and changed my skills."

The same day he decided that a review method anyone can run will exist (the Lead's steer, D23). This set does not write it.

Success, as observable behavior:

1. An agent asked to give a repository its first review file writes routing and local rules from that repository's adopted sources and real past misses; sets some misses aside before drafting and replays the draft against them; reports the replay's score and which of those cases its writer had already seen; and returns the file as a draft until someone other than its writer has applied it to a real change.
2. An agent asked to keep a rubric true takes its list of what is stale from the audit at one commit, corrects what the sources settle, admits a rule only on the basis the shape reference defines (an adopted source or two qualifying misses), and retires one only with the evidence its route needs.
3. An agent asked to assess a repository's rubric, its verification skill or both reports, at one pinned commit, each requirement of their standards as kept, broken or not checkable by reading; each stale claim with the line that makes it and the code that contradicts it; and what only a run could show. It changes nothing, and executes nothing the repository owns.
4. Moved with run 3 to the held proposal.
5. No shared skill restates one repository's rules, and a review file restates no general method.
6. (Answer 5.) An agent maintaining a rubric or a verification skill runs the audit, at the commit of the branch it was asked to maintain and for the journeys in scope, for its list of what is stale; and, for the test files or cases a rubric's routing rows name as proof (rows that route to its journeys, for verification upkeep), reads those tests and the entry points they exercise through `audit-tests`' named-test route, without running them, and reports what each can catch and every row it did not examine, with why. (Revision 11: verification upkeep reads such rows too, D35, the Lead's reading of answer 5.)
7. (Answers 1 to 4.) A review file carries the owner's rule for where a review reads its rules, in one sentence taken from the shape reference, and adds only what is local within it (revision 11, D27; revision 10 had it state nothing); a fix that keeps a restated fact true may sit in the change that made it untrue, when that change caused it and who owes what is unchanged (D29); a change to what the rules require, or a baseline edit that loosens or can't be shown to tighten, is its own pull request, and on a product branch that is decided before anything is written (D28).

## Who reaches each skill, and when

- `practices-review-maintenance`: an agent unprompted, when asked to write, extend or refresh a repository's review file, review skill or review checklist; a Lead, when a repository entering the workflow has no rubric.
- `audit-verification-and-review`: an agent unprompted, when a person asks whether a repository's review rules, review checklist or verification skill are still right. It is the entry for the first pass over the agent-collaboration repository. From revision 10 it is also loaded by both maintenance practices, on upkeep, for one family at one commit. A request for an audit alone still reaches it directly, and it still runs nothing.
- `practices-verification-maintenance`: unchanged reach. Its new section is read by the audit, by path.
- `audit-tests`: unchanged reach; from revision 10 review maintenance also loads it, on its route for a few named tests, for the test files or cases a routing row names; from revision 11 verification maintenance does the same for review-file rows that route to its journeys in scope.

## Evidence

Every row is from a file opened on or before 5 December 2026. "Ledger" is `tmp/practices-research/2026-12-05-review-method/ledger.md` in this worktree, a research helper's extraction with path and line for each claim; the rows below were read in it by the Lead, and the Lead reopened the repository files behind rows E2 and E4 at their sources, and read rows E1 and E3 in the ledger only.

| # | What it shows | When and how | Source |
| --- | --- | --- | --- |
| E1 | Of the owner's repositories read at their default branch, two have a review file and review skill (codex-router, switchboard-public), six have at least one verification skill, and the rest have neither | read 5 Dec | ledger, "Inventory and provenance" |
| E2 | Both existing rubrics already say the rules are read at a trusted merge base, with everything they load, and that an edit to the rubric is reviewed separately. The shared Reviewer role says none of it | read 5 Dec | ledger, sections 1 and 3 |
| E3 | Both review files use the same three routing columns (changed path, what to read, proof the author reports), carry local blocking rules, an author's proof report, intended patterns that are not findings, and severity. One of them says how a rule is admitted; neither says how one retires | read 5 Dec | ledger, section 3 |
| E4 | A stale claim found by reading: one review file and its reference say "four local journeys" where the verification skill and the flow table at the same commit list five | read 5 Dec | ledger, section 5 |
| E5 | A written procedure produced a first review file for a third repository: 110 lines, seven routes, eight rules each with trigger, check, source, insufficient evidence and retirement. On 13 misses set aside before drafting it named the deciding check for 7, gave a partial cue for 3 and missed 3; on 4 changes with no later correction found it raised no false finding at source level, in a replay that read diffs only. One session found the cases, wrote the file and scored it, and knew the corrections, so this was a rehearsal and not a held-out score | run 4 Dec, by a helper | `rubric-pilot/report.md`, `REVIEW.candidate.md` |
| E6 | That pilot's report adds what the first sketch lacked: split before drafting by introducing change and failure kind; a holder other than the writer; a frozen digest; a cold run on a current change; existing instructions as authority for a first rubric; one miss is not enough for a permanent rule; retirement when a required gate rejects the same case | 4 Dec | `rubric-pilot/report.md` |
| E7 | `practices-verification-maintenance` already has the shape run 1 mirrors: identify owner and target; reconstruct from adopted sources; write or correct; exercise; triage; clean up; with "draft until driven on its real target" | read 5 Dec | that skill; ledger, section 2 |
| E8 | The Anthropic hosted reviewer reads its review file from the base branch, never from the pull request's own changes | research ledger of 4 Dec | `published-testing-skills/ledger.md` |
| E9 | Three changes in one repository took 20 correction commits; a reading of them estimates 15 to 25 percent fewer under grouping, a pre-handover rule or one generated test. Estimates from history; nobody tried them | 4 Dec, by a helper | `review-rounds/report.md` |
| E10 | The draft audit skill, run read-only by two fresh helpers on the two repositories that have rubrics. The request handed each helper the draft and resolved its two sibling loads; there was no control | run 5 Dec | `tmp/practices-research/2026-12-05-review-method/poc-audit/` (results recorded in the skill verification part) |
| E11 | An independent source review of the whole testing, verification and review program by a Sol reviewer, which would not land pull request 262 as it stood. The findings that touch this set: 4 (two owners select the policy revision), 5 (a product change caught between the upkeep finding and a separate-PR rule), 11 (audit and maintenance answer the same source questions, and disagree on what a rule may rest on), 14 (stored replay and rejected-finding counts); its cross-file results on the Claude link and on the practice naming the Reviewer as the only change-review owner; its rows for D3 to D5, E1 and E5; and its call-by-call table for this pull request. The Lead reopened the anchors of 4, 5 and 11; the revision 10 writer reopened those of 14 and of the cross-file results in this worktree, and all held | 6 Dec, source review only; no agent trial or run | `tmp/skill-writing/2026-12-06-program-review/context/program-review-sol.md` |
| E12 | The owner's seven answers above, and the Lead's rulings D18 to D26 that apply them | 6 Dec | `tmp/skill-writing/2026-12-06-program-review/steer-1.md` |
| E16 | Design review round 4, on revision 13 at `f3d915c1`: targeted revision, 5 → 2 open (R10-01, R11-02 and R12-01 closed; R10-10 and R11-01 partly open; no new finding). The Lead's rulings D51 and D52 answer them | 6 Dec, source review, same seats | `tmp/skill-reviews/2026-12-06-review-method-design-review-2/lead/verification-4.md`; `tmp/skill-writing/2026-12-06-program-review/steer-5.md` |
| E17 | The Lead's run of the local-only guard: Git 2.54.0, a two-commit partial clone made with a blob filter. `git --no-lazy-fetch` reading the missing blob failed with exit 128 and the count of missing objects stayed at 1; `git --no-lazy-fetch ls-tree` listed the tree; the same read without the option succeeded and the missing count fell to 0; `git --no-lazy-fetch rev-parse` exited 0. Not run: an older Git that lacks the option | 6 Dec, run by the Lead, reported in the steer; not observed by the writer | `tmp/skill-writing/2026-12-06-program-review/steer-5.md` |
| E15 | Design review round 3, on revision 12 at `0752ed46`: targeted revision, 8 → 5 open (R10-03, R10-05, R10-09 and R11-03 closed; R10-01, R10-10, R11-01 and R11-02 partly open; R12-01 new). The Lead's rulings D46 to D50 answer them | 6 Dec, source review, same seats | `tmp/skill-reviews/2026-12-06-review-method-design-review-2/lead/verification-3.md`; `tmp/skill-writing/2026-12-06-program-review/steer-4.md` |
| E14 | Design review round 2, on revision 11 at `3d699c65`: targeted revision, 11 → 8 open (six closed, R10-01, R10-03, R10-05, R10-09 and R10-10 partly open, R11-01 to R11-03 new). The Lead's rulings D38 to D45 answer them | 6 Dec, source review, same seats | `tmp/skill-reviews/2026-12-06-review-method-design-review-2/lead/verification-2.md`; `tmp/skill-writing/2026-12-06-program-review/steer-3.md` |
| E13 | Design review round 1 of revision 10: targeted revision, eleven accepted findings (R10-01 to R10-11), two of them blockers; candidate C5 rejected. The Lead's rulings D27 to D37 answer them | 6 Dec, source review by a Sol structure seat and an Opus teaching seat | `tmp/skill-reviews/2026-12-06-review-method-design-review-2/lead/verification-1.md`; `tmp/skill-writing/2026-12-06-program-review/steer-2.md` |

Unverified and open in this pull request (revision 12, D38). This pull request can't make today's Reviewer role establish its policy source independently: `role-reviewer/SKILL.md:30` loads a repository's review rules from the target repository and names no commit, and the review practice of the next pull request is what binds a review to the destination branch. Until it ships, a change that edits the "where the rules are read from" section itself, or its selector, is not caught by the review file alone: a reviewer who opens the file from the change reads the edited copy. The file says that a reviewer reads the section from the destination branch, not from the change. An edit to the section lands by the general rule (revision 13, D50, replacing revision 12's blanket sentence that every edit to it is a changed requirement): a change to the carried sentence, to a named destination or to a selector is a changed requirement in its own pull request, while an update to a listed loaded path, with the same rule source and the same obligation, is a kept fact that may ride when the change caused it. Nothing in this set claims more than that.

Hypotheses, not findings: that a review file written by this practice reduces correction rounds (E9 is an estimate), and that the pilot's score would hold with an independent scorer.

## Authoring basis

`user-directed intent` for all three runs. No failure of an agent following the current text was reproduced; E11 is a source review that found contradictions between files, not an observed agent failure. E5 and E10 are trials of drafts on real repositories, by helpers; they are named examples, not controlled comparisons. Proof posture: **drafted from user intent; behavior not yet evaluated**.

## Non-goals

- Writing the review practice anyone can run. The owner decided on 6 December that one will exist (D23); it is the next pull request's, and this set neither writes it nor names it as a neighbour.
- How a reviewer finds the policy revision: in a stack, after a landing, or when an input can't be bound. This set states the owner's rule once (D18); the mechanics are the review practice's.
- Sequencing a rule-only change ahead of dependent code, and classifying a mixed change by its other paths (finding 5's remainder). The review practice decides those when it judges a change; this set says only how a fix to a stale review file lands (D19).
- Trying a check before writing a rule (D3 of the review), a standing replay set (D4) and counting rejected findings (D5): see D24.
- (Revision 10 had a non-goal here, no `audit-tests` load from verification maintenance. Revision 11 removes it: D35 has verification upkeep read the review file's rows that route to its journeys and name tests, on the Lead's reading of answer 5.)
- A host link to a review skill, such as one under `.claude/skills`. Run 1 neither creates nor repairs one.
- Writing or changing any repository's review file or verification skill, including the agent-collaboration repository's. Running these skills there is work in that repository.
- Acting on findings as a set, and an author applying the review file before handing over (R5 and R6 of the review page). Both rest on estimates only.
- A predict-first step or a shared list of test shortcuts for the Reviewer (R3). `audit-tests` and the test principle now hold that material; the Reviewer already loads the principle for test findings.
- CI wiring, hooks, or a scheduled audit.
- Any change to what `practices-verification-maintenance` has a writer do beyond D21, D22 and D25: its source comparison moves to the audit, its Claude link follows the layout's states, and three call targets become portable. Its journeys, live pass, triage and cleanup are unchanged.
- Any change to frozen `sunstack-workflow-v1`.
