# The Trusted Rubric

This reference owns the three cases only some reviews meet: a candidate that edits its own rubric, a repository's first rubric, and review tooling the candidate can change. Expected inputs: the three revisions (candidate, comparison, policy) and the repository. Return: which rubric graded the product change and from which revision, what was reviewed as proposed policy, and the access each tool ran with.

A change is judged by rules it could not alter. That is easy to say and easy to break without noticing: the working tree is the candidate's, so anything read from it is the candidate's version.

## The rubric's whole bundle

The rubric is more than one file. List everything it loads at the policy revision: the review file, the review skill and its references, any rule or configuration file its checks read, and the scripts it tells a reviewer to run. Read each from the policy revision by path, for example `git show <policy revision>:<path>`, and record the list. `git diff --name-only <policy revision> <candidate>` shows whether the candidate touches any of them.

## A candidate that edits its rubric

Two reviews, kept apart.

- The product change is graded by the rubric at the policy revision, the old rules.
- The edit to the rubric is reviewed as a proposal, against the repository's instructions and the reasons its rules exist. Its findings are marked as about the proposed policy.

- **Bad:** a candidate deletes the rule that requires a migration test and ships a migration without one. The reviewer reads the rubric from the checkout, finds no such rule, and passes it.
- **Good:** the reviewer reads the rubric from the merge base, raises the missing migration test against the product change, and separately reports that the candidate proposes removing the rule, with no reason given.

## A first rubric

When the policy revision holds no rubric, none governs the product change. Say so. Review the product under the repository's existing instructions and the commissioned procedure. The rubric the candidate adds is the subject of review, not its standard.

- **Bad:** "Reviewed against `REVIEW.md`" on the change that adds `REVIEW.md`.
- **Good:** "No rubric at the policy revision. Product reviewed under `AGENTS.md` and the commission. The proposed `REVIEW.md` reviewed as policy: two findings."

## Tooling the candidate can change

A review script, a lint configuration or a rule file that the candidate owns or has edited is part of the candidate. Run it only with the access the candidate's own tests get, never with review credentials or a paid key. A trusted script that loads its configuration from the candidate's tree counts as the candidate's, because the candidate decides what it does.

When the trusted version of a tool can't be run on the candidate's files, do that check by reading, and report the gap by name.

- **Bad:** the reviewer runs the candidate's edited review script with the review key because "it's the repository's own tool".
- **Good:** the reviewer runs the script from the policy revision where it can read the candidate's files, runs the candidate's edited copy without the key to see what it now does, and reports both, with the access each had.

## What the report records

The three revisions; the rubric files loaded and the revision each was read from; which rubric graded the product change; each finding about proposed policy, or "no objection"; each tool run with the access it had; and each check done by reading because its tool could not be trusted or run.

## When to stop

Stop when the rubric that graded the product is named with its revision, each proposed rubric change has its own finding or "no objection", and each tool run names its access.
