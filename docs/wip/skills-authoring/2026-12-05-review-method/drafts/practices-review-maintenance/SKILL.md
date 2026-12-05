---
name: practices-review-maintenance
description: "Use when creating or updating a repository's review rubric: its REVIEW.md, review skill or local review checklist. Not for reviewing a change (role-reviewer) or auditing the rubric (audit-verification-and-review)."
---

# Practices: Review Maintenance

A repository's review file holds the rules a change is judged by, read from a commit the change can't alter. A reviewer opens it cold, routes the changed paths to what must be read and to the proof the author owes, and applies a short list of local rules. Each local rule is there because an adopted source requires it or a real miss showed the need. It has a trigger a reader can see in a diff, names its check and what does not satisfy it, and says when it can retire. This practice writes that file when the repository has none and keeps it true afterwards. Until someone other than its writer has used it on a real change, it is a draft with a named gap.

What is general about proving things (how a test is chosen, what makes one able to fail, how a delivery is observed) is taught in shared skills, and the review file doesn't restate it. The file holds this repository's facts and every rule its reviewers judge by, so that a review at a pinned commit needs nothing that can change underneath it.

The **rubric** is the review file together with everything it loads. Under the convention this practice writes, the review file is a root `REVIEW.md`, and the review skill is `.agents/skills/review-<repo>/`, which the file's routing loads in parts. A repository that already keeps its rules somewhere else keeps them there: follow its instructions for the path, and the rest of this practice applies.

## Boundaries

- Run this in your current request or assignment. Loading it confers no role and changes no one's responsibility or grant. A request that only asks what a rubric says authorizes no writes here.
- Write only the review file, the review skill and its Claude link, inside the paths your request or assignment covers. Product code, tests, CI workflows and the verification skill stay with their owners. A rule that would be better as a gate is returned as a candidate to whoever owns CI.
- Read history; never rewrite it. A replay reads diffs at named commits with `git show` and `git diff`. It doesn't move the working tree, and it never runs a repository's review tooling with credentials.
- Judging a change is the Reviewer's work. A replay here scores the file, not the changes it reads.
- Do the work yourself. IF you hand part of it to another agent, load `../practices-delegation/SKILL.md` and return the bounded commission.
- A later change to the code is a reason to ask for upkeep. It doesn't authorize a watcher, a scheduled edit or a PR loop.

## Workflow

1. **Identify the repository, the work and what exists.** From the request and the repository's instructions, establish the checkout, its default branch and the commit you read it at, whether creation or upkeep is asked for, the paths you may write, and where evidence goes. Look for review rules that already exist: a root review file, a review skill, a contributor document with review rules, a CI setting that acts as a rule. Then decide from what you found:
   - creation is asked for and no rubric exists: create;
   - upkeep is asked for and a rubric exists: maintain;
   - upkeep is asked for and none exists: return that gap and stop;
   - creation is asked for and one already exists: report it and stop, leaving it as it is.

   IF you are choosing where a rule lives, MUST load `../principle-one-owner-per-truth/SKILL.md` and return the one home of each rule, with any other place that states it reduced to a pointer or reported as a conflict.
   Completion: the outcome is create, maintain, or a returned gap or conflict with its paths; the commit read, the writable paths and the existing review material are named.

2. **Gather what the rules will come from.** List the adopted sources: the repository's instructions, its specs and decision records, its contracts, its CI workflows as they are wired at the commit you read, and its verification skill. A rule is written from one of these or from a real miss, and from nothing else. IF the outcome is create, a rule is to be admitted, or a rule's trigger or check will change, load `references/past-misses.md` (finding corrections in history; pairing each with the change that introduced the defect; setting cases aside before any rule is written; choosing cases for one rule; who has seen what; scoring a replay) and return the misses, each with its introducing change, its correction and the hunk that decided it, the replay cases, who found them and who holds them.
   Completion: each source is named with its path and what it governs; an area with no source is named as that; and the replay cases were fixed before any rule was drafted or changed, or the reason none could be set aside is stated.

3. **Write or correct the file.** MUST load `references/review-file-shape.md` and return the file's sections, its routing table, and each local rule in its six parts: a handle, a trigger readable from a diff, the check, the source or miss behind it, what does not satisfy it, and when it retires. IF the outcome is maintain, load `references/review-file-upkeep.md` (the source pass; the upkeep table; admitting a rule; retiring one) and return the drift in each section with its anchors, the corrections made, and each rule admitted or retired with its basis. Route every path in the repository to what a reviewer reads and the proof the author supplies, with a last row for any other path. Name only commands and jobs you read at their source. Call a job a gate only when its wiring runs it on a change before merge, and a required gate only when the host's settings or an adopted source also show that a change can't merge while it fails. One miss doesn't make a permanent blocking rule: it needs an adopted source behind it or a second miss of the same kind, and until then it is listed as a watch item. Leave out what a required gate is shown to reject; when its required status or its rejection of the case is unknown, keep the rule and name the gap. IF this run writes or changes a file, MUST load `../principle-write-for-the-reader/SKILL.md` before you finish it and return the file as a reviewer who has never seen the repository would read it.
   Completion: every rule has its six parts; every command, job and path in the changed files was read at its source; the file says how the policy revision is chosen.

4. **Replay the file against history.** For creation, and whenever step 3 admitted a rule or changed a rule's trigger or check, freeze the draft and record its digest. Then read the introducing diff of each replay case from step 2 against it, and write down the route it matched and the check the file names before you look at the correction. Score each as the past-misses reference from step 2 says: the file named the deciding check, gave a pertinent cue without it, or missed. Replay some changes with no later correction as well, and record any finding the file would raise that the history doesn't bear out. A miss the file doesn't catch is information; decide whether it warrants a rule by step 3's bar, and never add one rule per miss. Say which kind of replay it was: held out, where the writer never saw the set-aside corrections, or a rehearsal on cases the writer had already read. When no rule was admitted and no trigger or check changed, record that no replay was needed. When step 2 could set no case aside, record that none was possible and why.
   Completion: a replay ran, with its frozen digest, its counts with their cases, its false findings on clean changes and its kind, and no set-aside case was opened between the split and the freeze; or the replay is recorded as not needed or not possible, with the reason.

5. **Get one cold use on a real change.** A cold use is a rehearsal: a reviewer who took no part in writing the rubric, given the frozen draft and a current change and none of the writer's notes, routes the change's paths through it and says what it asked for, what they needed from it and couldn't find. A fresh helper counts when the file and the change are all it gets; one briefed with your account of the file does not. The rehearsal governs nothing. The change is still graded by whatever rules the repository already had, and a first rubric is itself reviewed as proposed policy under the repository's existing instructions. Reading the draft is not a use, and approving it as policy is not one either. Ask your caller for that rehearsal, or for the route to commission one, and record the reviewer, the change, the draft's digest and the routes exercised.
   Completion: the cold use is reported with its reviewer, change, digest and routes, and what the reviewer needed and didn't find; or the file is returned as a draft with that gap.

6. **Reread and hand back.** Reread every file you changed. Keep the replay's evidence where your caller named, outside the review file. When nothing useful changed, make no commit or PR. Publishing a change belongs to your caller's delivery procedure, and merging it belongs to the user.
   Completion: every changed file was reread, and the evidence is at its named location.

## Return

Return to your caller:

- the outcome: for creation, a rubric with its cold use, or a draft with its gap; for upkeep, `clean`, `changed` or `blocked`, with what stopped it;
- the files created or changed, and the commit the rubric was read and written against;
- the sources each rule rests on, and the areas with no source;
- the replay: its kind (held out or rehearsal), digest, counts, the cases behind them and false findings; or that none was needed or possible, with the reason;
- rules admitted, retired or held as watch items, each with its basis;
- candidates for a gate, conflicts left in place, and the evidence paths.

## Completion

Not done while a rubric is called ready that no one but its writer has used; a rule has neither a source nor a miss behind it; a rule's trigger can't be seen in a diff; a command, job or path in the file was never read at its source; a rule was left out or retired for a gate not shown to be required and to reject its case; a set-aside case was reopened before the draft was frozen; a rehearsal on cases the writer had read is reported as a held-out score; or a write landed outside the permitted paths or over existing review rules.
