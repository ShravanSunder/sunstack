# Past Misses

This reference owns how real misses are found in a repository's history, how replay cases are chosen and set aside before a rule is written or changed, and how a replay against them is scored. Expected inputs: the repository, the commit it is read at, the window of history to search, and for upkeep the rule that will change. Return: the misses, each with its introducing change, its correction and the hunk that decided it; the replay cases, who found them and who holds them; and, after a replay, its score, with each set-aside case marked held out or rehearsed.

A review file written from imagination lists what its writer worries about. One written from misses lists what actually got through. The misses also give the only honest test of the file: cases it was not written from.

## What counts as a miss

A miss is a defect that reached the default branch and was corrected later, where you can point at the change that introduced it and the hunk that decided it. Three things that look like misses aren't:

- a refinement, where the first version met its contract and the second improved it;
- a correction with no traceable origin, where no introducing change can be named;
- a correction made before the change merged, which review or the author already caught.

## Finding them

Search the window's history for corrections: commits and merged changes whose titles or bodies say fix, revert, regression, repair, restore, broken or fails, and failed runs on the default branch where the repository keeps them. A title search misses corrections worded plainly, so say what the search was. For each candidate, find the introducing change with the history of the corrected lines, and record the symptom, the introducing change, the correction, and the hunk in the introducing change that a reviewer could have seen.

Classify each by the kind of failure, in the repository's own terms: a product rule, a fixture or harness, a workflow or release step, a proof that claimed more than it showed. These classes are for spreading cases across the split. They are too broad to admit a rule on, and they are not rule names.

## Setting cases aside

Before any rule is written, set some misses aside for the replay.

One constraint is fixed: group the misses by introducing change, and keep every miss from one change on the same side. The diff the writer drafts from would otherwise show the set-aside case.

How each kind of failure is spread is a choice, and the report states it, because it trades a rule against a test.

- A kind kept whole on the drafting side can show the two misses a rule from history needs. The replay then says nothing about that kind.
- A kind with one miss on each side shows the writer a single miss, which is a watch item unless an adopted source stands behind it. The replay then tests whether that watch item points a reviewer the right way.

What a rule may rest on is stated once, in the shape reference's "One local rule": an adopted source, or two qualifying misses. Each must be a miss by "What counts as a miss" above; this section says when two qualify together. Both must be on the drafting side, where the writer can see them. Two misses count together only when they come from different introducing changes, the same trigger matches both introducing diffs, and the same check would have caught both. One bad change that needed two corrections is one miss for this. Sharing a class is not enough: a null crash in a link handler and a parser regression are both product rules and no one check catches both. If a holder tells the writer that a set-aside case is the second such miss and a rule is admitted on that, the case has been used, and it no longer counts as held-out proof for that rule. Say so.

No share is required. When there are too few independent groups to set any aside, don't force a split: draft from all of them, and return the file with no replay and that gap.

## Who has seen what

Finding a miss means opening its correction, so whoever finds the cases has seen the answers. That gives two arrangements, and they are reported differently.

- **Held out.** Someone other than the rule writer finds the misses and keeps the corrections. The writer gets the drafting cases whole and, at the replay, only the introducing diffs of the rest. The score says what the file does on cases its writer never saw.
- **Rehearsal.** The writer found the cases. It still sets cases aside and doesn't reopen them while drafting, but it has seen their corrections. The replay shows how the frozen wording routes those diffs, and the report calls it a rehearsal on known cases and names the held-out replay as a gap.

A correction can also reach the writer through a source. If a set-aside correction changed a contract, a guide or a test the writer drafts from, the writer has seen its answer there. Count that case as seen, and say so. Don't draft from an older copy of the source to keep the case blind: the file is written from what is adopted now.

A held-out count holds only cases the writer had not seen by any of these routes and that no rule was admitted on. Report every other set-aside case apart, as rehearsed.

A rehearsal reported as a held-out score is the failure this section exists for.

## Cases for one rule

Upkeep that admits one rule, or changes one rule's trigger or check, chooses that rule's replay cases before the edit: the misses its source line names, any later miss the same rule would have caught, and a few clean changes its trigger matches. A rule that rests on an adopted source and has no miss behind it has only the clean changes. Its replay can show false findings and shows nothing about catching, and the report says so.

## Scoring a replay

For each set-aside miss, read only its introducing diff beside the frozen draft. Write down which routing row it matches and which check the file names, and only then open the correction.

- **Named the check:** the file's route and rule would have asked for the specific thing the correction supplied.
- **Partial:** the file points at the right area and names no check that would tell right from wrong.
- **Missed:** nothing in the file bears on it, or only the catch-all row does.

A watch item that bears on a set-aside miss scores partial at most: it names the area and no check.

Then replay changes with no later correction found in the window. A false finding is one the file would raise where the diff itself shows the rule's concern doesn't hold. An ordinary request for proof is not one. Neither is a finding you can't settle from the diff: "no later correction found" is what the window shows, not proof the change was clean, so record that finding as unsettled.

- **Bad report:** "The draft catches 9 of 9 known incidents." These were the cases it was written from.
- **Bad report:** "Held-out score: 4 of 8." The writer found all 17 cases and read every correction.
- **Good report:** "Rehearsal: the writer found the cases and had read their corrections. Frozen at digest `9f3e…`. Drafting cases: 9 of 9 named. Set aside: 4 named, 2 partial, 2 missed (one runner timeout, one checker with no rejecting case). Three changes with no later correction: no false finding, one unsettled. Excluded: one case sharing an introducing change with a drafting case. Gap: no held-out replay."

A missed case is not automatically a new rule. Ask what would have caught it: a rule here, a gate, a test, or nothing a review could see in the diff.

## When to stop

Stop when each miss has its introducing change, correction and deciding hunk; the replay cases were fixed before any rule was drafted or changed, or the reason none could be set aside is stated; and a replay, when one ran, reports its digest, its three counts with the cases, each set-aside case as held out or rehearsed, its false and unsettled findings, and what was excluded and why.
