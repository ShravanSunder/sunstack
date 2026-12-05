# Past Misses

This reference owns how real misses are found in a repository's history, how some are set aside before any rule is written, and how a replay against them is scored. Expected inputs: the repository, the commit it is read at, and the window of history to search. Return: the misses, each with its introducing change, its correction and the hunk that decided it; the cases set aside and who holds them; and, after a replay, its score.

A review file written from imagination lists what its writer worries about. One written from misses lists what actually got through. The misses also give the only honest test of the file: cases it was not written from.

## What counts as a miss

A miss is a defect that reached the default branch and was corrected later, where you can point at the change that introduced it and the hunk that decided it. Three things that look like misses aren't:

- a refinement, where the first version met its contract and the second improved it;
- a correction with no traceable origin, where no introducing change can be named;
- a correction made before the change merged, which review or the author already caught.

## Finding them

Search the window's history for corrections: commits and merged changes whose titles or bodies say fix, revert, regression, repair, restore, broken or fails, and failed runs on the default branch where the repository keeps them. A title search misses corrections worded plainly, so say what the search was. For each candidate, find the introducing change with the history of the corrected lines, and record the symptom, the introducing change, the correction, and the hunk in the introducing change that a reviewer could have seen.

Classify each by the kind of failure, in the repository's own terms: a product rule, a fixture or harness, a workflow or release step, a proof that claimed more than it showed. The classes are for splitting and for spotting a second miss of one kind. They are not rule names.

## Setting cases aside

Before any rule is written, divide the misses in two. One half is for drafting. The other is set aside for the replay and is not read again until the draft is frozen. Split by introducing change and by kind of failure, so that two misses from one change, or all the misses of one kind, never sit on the same side.

The best holder of the set-aside cases is someone other than the rule writer, who keeps the corrections and gives the writer only the introducing diffs. When the writer holds both, the replay still shows something, and the report says the scorer knew the answers.

## Scoring a replay

For each set-aside miss, read only its introducing diff beside the frozen draft. Write down which routing row it matches and which check the file names, and only then open the correction.

- **Named the check:** the file's route and rule would have asked for the specific thing the correction supplied.
- **Partial:** the file points at the right area and names no check that would tell right from wrong.
- **Missed:** nothing in the file bears on it, or only the catch-all row does.

Then replay changes with no later correction found in the window. A finding the file would raise on one of these that the history doesn't bear out is a false finding. An ordinary request for proof is not.

- **Bad report:** "The draft catches 13 of 13 known incidents." These were the cases it was written from.
- **Good report:** "Frozen at digest `21bc…`. Drafting cases: 13 of 13 named. Set aside, scored by the writer, who knew the corrections: 7 named, 3 partial, 3 missed (two hosted-runner timeouts, one checker with no rejecting case). Four clean changes: no false finding. Excluded: one case sharing an introducing change with a drafting case."

A missed case is not automatically a new rule. Ask what would have caught it: a rule here, a gate, a test, or nothing a review could see in the diff.

## When to stop

Stop when each miss has its introducing change, correction and deciding hunk; the split was fixed before drafting; and a replay, when one ran, reports its digest, its three counts with the cases, its false findings, what was excluded and why, and who scored.
