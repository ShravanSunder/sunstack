# Requirements

## The change

Revision 2, 5 December 2026. Four runs, each on one skill. They give a repository's review file a shared practice that writes it and keeps it true, add a read-only audit of a repository's rubric and verification skill, give the verification layout a section an audit can read as its standard, and make the Reviewer role read its rules from a commit the change under review cannot alter. Runs 1, 2 and 4 may be written once this set is accepted. Run 3 is held on two owner decisions (D1 and D7 in the skill design).

Two terms. A repository's **review file** is its root `REVIEW.md`. Its **rubric** is the review file together with everything it loads, including its review skill.

| Run | Skill | Kind | Class and claim |
| --- | --- | --- | --- |
| 1 | `sunstack-dev:practices-review-maintenance` | create | Behavior-changing. A new model-invocable skill: trigger, main path, three references. |
| 2 | `sunstack-dev:audit-verification-and-review` | create | Behavior-changing. A new model-invocable skill: trigger, main path, one reference. |
| 3 | `sunstack-workflow-v2:role-reviewer` | update, **held** | Behavior-changing. Replaces the paragraph on repository review rules with two, adds one conditional reference, and changes one completion clause. Alters the main path and a call site. |
| 4 | `sunstack-dev:practices-verification-maintenance` | update | Scoped. Adds one section, "Checking a finished skill by reading", to `references/project-skill-layout.md`. One home, that reference; no trigger, call site, branch condition, check selection, schema, label set, security surface or ownership boundary is touched. |

Reusable behavior, one sentence each:

1. This skill helps an agent reliably write a repository's first review file from adopted sources and real misses, and keep it true, when a repository has no rubric or its rubric has drifted.
2. This skill helps an agent reliably say which claims in a repository's rubric and verification skill still hold, without changing or running anything, when someone asks whether they can be trusted.
3. This skill helps a Reviewer reliably judge a change by rules the change could not alter, when it reviews code or a diff in a repository that has review rules.
4. This skill's layout reference helps a reader who is not writing a verification skill tell which of its statements describe a finished skill and how each shows in a Git tree.

Existing owners of the behavior (searched in `plugins/sunstack-dev/skills`, `plugins/sunstack-workflow-v2/skills`, `plugins/skill-authoring/skills`):

- Creating and keeping a verification skill: `practices-verification-maintenance`. It is the model for run 1 and the standard run 2 audits against.
- Creating or keeping a review file: no skill. Two repositories have one, each with its own upkeep table.
- Assessing a rubric or a verification skill without editing it: no skill. `practices-verification-maintenance`'s upkeep reads and corrects in one pass.
- Which commit a review's rules are read from: `role-reviewer/SKILL.md:30` says to check the target repository for `REVIEW.md` and repo-local review skills. It names no commit. A search of the role's files and the Lead's reviewer reference for a merge base, a policy revision or a comparison commit finds nothing.

Baseline: branch `skills/review-method`, stacked on `skills/testing-and-verification` at `a7d6ac18` (pull request 261): `sunstack-dev` 3.15.0, `sunstack-workflow-v2` 0.18.0. Run 3 starts from run 1 of the parked set `docs/wip/skills-authoring/2026-12-04-oracle-first-tests-and-trusted-rubric/`, which was never reviewed.

## The need, and the success definition in the owner's words

Owner statements, typed by him (typos fixed, meaning kept).

4 December 2026, as recorded on the review page: review "probably" needs "a practices-review skill or setup skills", and if this works he will use it at work.

5 December 2026:

- "2. We need to audit repos' skills for verification and review methodology (1 or 2 skills)."
- On staging that as the next set: "Yes. You know the main repo is the agent-collaboration repo?"
- "You can get this done, and follow the same process for a separate PR for reviews and a separate stacked worktree?"

Success, as observable behavior:

1. An agent asked to give a repository its first review file writes routing and local rules from that repository's adopted sources and real past misses; sets some misses aside before drafting and replays the draft against them; reports the replay's score and whether its writer had already seen the answers; and returns the file as a draft until someone other than its writer has applied it to a real change.
2. An agent asked to keep a rubric true compares it with the repository at one commit, corrects what the sources settle, admits a rule only with an adopted source or a second miss behind it, and retires one only with the evidence its route needs.
3. An agent asked to assess a repository's rubric, its verification skill or both reports, at one pinned commit, each requirement of their standards as kept, broken or not checkable by reading; each stale claim with the line that makes it and the code that contradicts it; and what only a run could show. It changes nothing, and executes nothing the repository owns.
4. A Reviewer names the candidate, the commit it is compared against and the policy revision before reading any rule, checks that the policy revision holds none of the candidate's commits, reads the whole rubric from it, and reports the three.
5. No shared skill restates one repository's rules, and a review file restates no general method.

## Who reaches each skill, and when

- `practices-review-maintenance`: an agent unprompted, when asked to write, extend or refresh a repository's review file, review skill or review checklist; a Lead, when a repository entering the workflow has no rubric.
- `audit-verification-and-review`: an agent unprompted, when a person asks whether a repository's review rules, review checklist or verification skill are still right. It is the entry for the first pass over the agent-collaboration repository.
- `role-reviewer`: unchanged; commissioned by a role call.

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

Hypotheses, not findings: that a review file written by this practice reduces correction rounds (E9 is an estimate), and that the pilot's score would hold with an independent scorer.

## Authoring basis

`user-directed intent` for all three runs. No failure of an agent following the current text was reproduced. E5 and E10 are trials of drafts on real repositories, by helpers; they are named examples, not controlled comparisons. Proof posture: **drafted from user intent; behavior not yet evaluated**.

## Non-goals

- A review practice anyone can load outside the Reviewer role. The review page of 4 December left that to the owner (its options A, B and C); this set follows B, and the question stays his. See D1.
- Writing or changing any repository's review file or verification skill, including the agent-collaboration repository's. Running these skills there is work in that repository.
- Acting on findings as a set, and an author applying the review file before handing over (R5 and R6 of the review page). Both rest on estimates only.
- A predict-first step or a shared list of test shortcuts for the Reviewer (R3). `audit-tests` and the test principle now hold that material; the Reviewer already loads the principle for test findings.
- CI wiring, hooks, or a scheduled audit.
- Any change to what `practices-verification-maintenance` has a writer do. Run 4 adds one section for a reader and changes no step.
- Any change to frozen `sunstack-workflow-v1`.
