---
name: audit-verification-and-review
description: "Use when asked to assess a repository's review file, review skill or verification skill: whether its rules and journeys are still true. Not for reviewing a change (role-reviewer) or for writing or fixing them."
---

# Audit: Verification and Review

A repository's rubric and its verification skill are instructions other agents follow without checking. They go stale quietly. The code gains a fifth journey and the file still says four; a rule's command no longer exists; a rule guards a case that a required check now rejects; a journey was never driven and reads as if it had been. An audit reads them at one pinned commit, beside the code they describe, and says for each claim it can check by reading whether the claim still holds. It names what only a run could show, and it changes nothing.

The **rubric** is the review file together with everything it loads. Each of the two things audited has a standard kept by the practice that writes it: `practices-review-maintenance` for a rubric, `practices-verification-maintenance` for a verification skill. The audit checks against those and against the code. It brings no criteria of its own.

You work under your request and its permissions. An audit is read-only toward the repository it audits: it runs no product, drives no journey, runs no repository tooling that writes or needs credentials, and edits none of its files. Reading Git objects at the pinned commit is how it reads, and the report goes where the request names. Correcting what it finds is the maintenance practices' work, under their own request.

## Workflow

1. **Fix the scope and pin the commit.** Name the repository, which of the rubric and the verification skills are in scope, and the commit you read: the default branch's, unless the request names another. Read every file at that commit with `git show` and `git ls-tree`, never from a working tree that can move. A second checkout of the same repository is a different thing; audit the one named. Completion: the repository, the commit and the scope are written down.

2. **Inventory what exists.** List the review file, the review skill and its references, each verification skill and its references, their links for other hosts, the entry-point commands and scripts they tell a reader to run, and the CI workflows they call gates. Tests and helpers they only cite are evidence to open later, not inventory. A missing piece is a finding, not an error: "no review file" or "no verification skill for this app" goes in the report with the practice that creates one. Completion: each piece is listed with its path and size, or as absent with the search that showed it.

3. **Check each piece against its standard.** IF a verification skill is in scope, load `../practices-verification-maintenance/references/project-skill-layout.md` (the canonical path and link; what the main file and each journey must hold; the journey index as the only inventory) and return each requirement as kept, broken or not checkable by reading, with the line. IF a rubric is in scope, load `../practices-review-maintenance/references/review-file-shape.md` (the sections; the routing table; the six parts of a local rule; what a rule is not for) and return the same for it. Take each reference's requirements and leave its write and creation procedures: decide a link's state from the tree at the pinned commit, not from a working tree. A repository's own convention governs where its instructions or an adopted document state it; a gap nobody wrote down is not a convention. Completion: every requirement of each standard in scope has one of the three results with its anchor.

4. **Check what the files claim against the code.** MUST load `references/stale-claims.md` (restated counts and lists; commands, paths and jobs; journeys against entry points; a gate that doesn't run before merge; a rule a required check already enforces; general method restated locally; the hand-off between review and verification) and return each stale or unsupported claim with both anchors: the line that makes the claim, and the code that contradicts it or the place the missing thing would be. Completion: each kind of claim in that reference was looked for, with a result or "none found" and the search behind it.

5. **Set apart what reading can't show.** Whether a journey works, whether a rule catches its miss and whether a gate rejects its case are shown by runs. Look for receipts where the repository says it keeps them. Report one as what it is: the run, its commit and what it covered; a summary of an older run is not a receipt for this commit. Where there is none, list the claim as unobserved, with the run that would settle it. Never run the product to fill the gap. Completion: every claim that rests on a run is marked observed, with its receipt and commit, or unobserved.

6. **Report.** Give findings worst first, ordered by what a reader of the files loses: a proof that can no longer decide anything; then an instruction that sends them to the wrong place or can't be followed; then shape and upkeep. Each finding has its anchor, the standard or code it breaks, the evidence, and one recommendation: correct it, with the maintenance practice that would; decide it, with the owner and the question; remove it; or leave it. Two of the repository's own files that disagree are reported as a conflict, not settled by picking one. Then give the unobserved list, and what you did not read. Completion: every finding carries those four things, and the report says what was not read.

## Return

Return the repository, commit and scope; the inventory, with what is absent; each standard's requirements with their results; the stale and unsupported claims with both anchors; the unobserved claims with the run each needs; and the findings in order with their recommendations. Say plainly that nothing was changed and nothing was run.

## Completion

Not done while a file was read from a moving checkout; a requirement or a kind of claim was skipped without a result; a finding lacks its second anchor or a recommendation; a claim that rests on a run is reported as true or false from reading; or anything in the audited repository was edited, run with credentials or driven.
