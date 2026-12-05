---
name: practices-review-maintenance
description: "Use when creating or maintaining a repository's review file and review skill: its routing, its local rules and their upkeep. Not for reviewing a change (role-reviewer) or assessing what exists (audit-verification-and-review)."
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

2. **Gather what the rules will come from.** List the adopted sources: the repository's instructions, its specs and decision records, its contracts, its CI workflows as they are wired at the commit you read, and its verification skill. A rule is written from one of these or from a real miss, and from nothing else. IF the outcome is create, or a rule is to be admitted from history, load `references/past-misses.md` (finding corrections in history; pairing each with the change that introduced the defect; setting cases aside before any rule is written; scoring a replay) and return the misses, each with its introducing change, its correction and the hunk that decided it, the cases set aside, and who holds them.
   Completion: each source is named with its path and what it governs; an area with no source is named as that; for creation, the set-aside cases were fixed before any rule was drafted.

3. **Write or correct the file.** MUST load `references/review-file-shape.md` and return the file's sections, its routing table, and each local rule in its six parts: a handle, a trigger readable from a diff, the check, the source or miss behind it, what does not satisfy it, and when it retires. IF the outcome is maintain, load `references/review-file-upkeep.md` (the source pass; the upkeep table; admitting a rule; retiring one) and return the drift in each section with its anchors, the corrections made, and each rule admitted or retired with its basis. Route every path in the repository to what a reviewer reads at the base and the proof the author supplies, with a last row for any other path. Name only commands and jobs you read at their source, and call a job a gate only when its wiring runs it on a change before merge. One miss doesn't make a permanent blocking rule: it needs an adopted source behind it or a second miss of the same kind, and until then it is listed as a watch item. Leave out what a required gate already rejects. IF this run writes or changes a file, MUST load `../principle-write-for-the-reader/SKILL.md` before you finish it and return the file as a reviewer who has never seen the repository would read it.
   Completion: every rule has its six parts; every command, job and path in the changed files was read at its source; the file says which commit its rules are read from.

4. **Replay the file against history.** For creation, and whenever a rule's trigger or check changes, freeze the draft and record its digest. Then read the introducing diff of each set-aside miss against it, and write down the route it matched and the check the file names before you look at the correction. Score each: the file named the deciding check, gave a pertinent cue without it, or missed. Replay some changes with no later correction as well, and record any finding the file would raise that the history doesn't bear out. A miss the file doesn't catch is information; decide whether it warrants a rule by step 3's bar, and never add one rule per miss. Say who scored: a holder who didn't write the rules, or the writer.
   Completion: the frozen digest, the counts with their cases, the false findings on clean changes, and who scored are recorded; no set-aside case was read before the freeze.

5. **Get one cold use on a real change.** A rubric has been used when someone who didn't write it applied it to a current change under review. Ask your caller for that review, or for the route to commission one. A first rubric has nothing governing it: the repository is reviewed under its existing instructions while the new file is itself reviewed as proposed policy.
   Completion: the cold use is reported with what the reviewer needed and didn't find, or the file is returned as a draft with that gap.

6. **Reread and hand back.** Reread every file you changed. Keep the replay's evidence where your caller named, outside the review file. When nothing useful changed, make no commit or PR. Publishing a change belongs to your caller's delivery procedure, and merging it belongs to the user.
   Completion: every changed file was reread, and the evidence is at its named location.

## Return

Return to your caller:

- the outcome: for creation, a rubric with its cold use, or a draft with its gap; for upkeep, `clean`, `changed` or `blocked`, with what stopped it;
- the files created or changed, and the commit the rubric was read and written against;
- the sources each rule rests on, and the areas with no source;
- the replay: digest, counts, the cases behind them, false findings, and who scored;
- rules admitted, retired or held as watch items, each with its basis;
- candidates for a gate, conflicts left in place, and the evidence paths.

## Completion

Not done while a rubric is called ready that no one but its writer has used; a rule has neither a source nor a miss behind it; a rule's trigger can't be seen in a diff; a command, job or path in the file was never read at its source; a set-aside case was read before the draft was frozen; or a write landed outside the permitted paths or over existing review rules.
