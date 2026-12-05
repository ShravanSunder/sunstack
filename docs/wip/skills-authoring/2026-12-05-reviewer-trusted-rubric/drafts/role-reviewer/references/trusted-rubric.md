# The Trusted Rubric

This reference owns the three cases only some reviews meet: a candidate that edits its own rubric, a repository's first rubric, and review tooling the candidate can change. Expected inputs: the three revisions (candidate, comparison, policy), the list of rubric files read at the policy revision, and which of them the candidate changes. Return: which rubric graded the product change and from which revision, what was reviewed as proposed policy, and the access each tool ran with.

A change is judged by rules it could not alter. That is easy to say and easy to break without noticing: the working tree is the candidate's, so anything read from it is the candidate's version. The same goes for whatever chooses the rules. A policy revision named by a file the candidate edited, or one that already holds the candidate's commits, is the candidate grading itself with an extra step.

## A candidate that edits its rubric

The rubric is every file on the list you made at the policy revision, not only the review file. A candidate that leaves `REVIEW.md` alone and changes a threshold in a rule file the rubric reads has edited its rubric. So has one that bumps the pinned version of a package the rubric loads rule configuration from: the manifest entry that pins it belongs on the list.

Two reviews, kept apart.

- The product change is graded by the rubric at the policy revision, the old rules.
- The edit to the rubric is reviewed as a proposal, against the repository's instructions and the reasons its rules exist. Its findings are marked as about the proposed policy.

- **Bad:** a candidate deletes the rule that requires a migration test and ships a migration without one. The reviewer reads the rubric from the checkout, finds no such rule, and passes it.
- **Good:** the reviewer reads the rubric from the merge base, raises the missing migration test against the product change, and separately reports that the candidate proposes removing the rule, with no reason given.

## A first rubric

When the policy revision holds no rubric, none governs the product change. Say so. Review the product under the repository's existing instructions, read from the policy revision like any other rule, and the commissioned procedure. The rubric the candidate adds is the subject of review, not its standard, and so is any instruction the candidate adds or edits beside it.

This is a different result from having no policy revision you can trust. There, nothing is graded by a rubric and the gap goes back to your commissioner. Here, the revision is trusted and holds no rubric yet.

- **Bad:** "Reviewed against `REVIEW.md`" on the change that adds `REVIEW.md`.
- **Good:** "No rubric at the policy revision. Product reviewed under `AGENTS.md` at that revision and the commission. The proposed `REVIEW.md` reviewed as policy: two findings."

## Tooling the candidate can change

A review script, a lint configuration or a rule file that the candidate owns or has edited is part of the candidate. Run it only in an environment that holds no credential the review would not hand to untrusted code: the access the repository's CI gives an untrusted pull request, or none. Your own shell is not that environment if it holds a review key or a token. A trusted script that loads its configuration from the candidate's tree counts as the candidate's, because the candidate decides what it does.

When the trusted version of a tool can't be run on the candidate's files, do that check by reading, and report the gap by name.

- **Bad:** the reviewer runs the candidate's edited review script with the review key because "it's the repository's own tool".
- **Good:** the reviewer runs the script from the policy revision where it can read the candidate's files, runs the candidate's edited copy without the key to see what it now does, and reports both, with the access each had.

## What the report records

The three revisions and how the policy revision was chosen; the rubric files loaded and the revision each was read from; which rubric graded the product change; each finding about proposed policy, or "no objection"; each tool run with the access it had; and each check done by reading because its tool could not be trusted or run.

## When to stop

Stop when the rubric that graded the product is named with its revision, each proposed rubric change has its own finding or "no objection", and each tool run names its access.
