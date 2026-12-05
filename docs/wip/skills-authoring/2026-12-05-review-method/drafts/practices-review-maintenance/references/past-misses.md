# Past Misses

This reference owns how real misses are found in a repository's history, how replay cases are chosen and set aside before a rule is written or changed, and how a replay against them is scored. Expected inputs: the repository, the commit it is read at, the window of history to search, and for upkeep the rule that will change. Return: the misses, each with its introducing change, its correction and the hunk that decided it; the replay cases, who found them and who holds them; and, after a replay, its score and what kind of replay it was.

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

Before any rule is written, set some misses aside for the replay.

One constraint is fixed: group the misses by introducing change, and keep every miss from one change on the same side. The diff the writer drafts from would otherwise show the set-aside case.

How each kind of failure is spread is a choice, and the report states it, because it trades a rule against a test.

- A kind kept whole on the drafting side can show the two misses a rule from history needs. The replay then says nothing about that kind.
- A kind with one miss on each side shows the writer a single miss, which is a watch item unless an adopted source stands behind it. The replay then tests whether that watch item points a reviewer the right way.

A rule is admitted on what the writer can see: two misses of a kind on the drafting side, or an adopted source. If a holder tells the writer that a set-aside case is the second of its kind and a rule is admitted on that, the case has been used, and it no longer counts as held-out proof for that rule. Say so.

No share is required. When there are too few independent groups to set any aside, don't force a split: draft from all of them, and return the file with no replay and that gap.

## Who has seen what

Finding a miss means opening its correction, so whoever finds the cases has seen the answers. That gives two arrangements, and they are reported differently.

- **Held out.** Someone other than the rule writer finds the misses and keeps the corrections. The writer gets the drafting cases whole and, at the replay, only the introducing diffs of the rest. The score says what the file does on cases its writer never saw.
- **Rehearsal.** The writer found the cases. It still sets cases aside and doesn't reopen them while drafting, but it has seen their corrections. The replay shows how the frozen wording routes those diffs, and the report calls it a rehearsal on known cases and names the held-out replay as a gap.

A rehearsal reported as a held-out score is the failure this section exists for.

## Cases for one rule

Upkeep that admits one rule, or changes one rule's trigger or check, chooses that rule's replay cases before the edit: the misses its source line names, any later miss of the same kind, and a few clean changes its trigger matches. A rule that rests on an adopted source and has no miss behind it has only the clean changes. Its replay can show false findings and shows nothing about catching, and the report says so.

## Scoring a replay

For each set-aside miss, read only its introducing diff beside the frozen draft. Write down which routing row it matches and which check the file names, and only then open the correction.

- **Named the check:** the file's route and rule would have asked for the specific thing the correction supplied.
- **Partial:** the file points at the right area and names no check that would tell right from wrong.
- **Missed:** nothing in the file bears on it, or only the catch-all row does.

A watch item that bears on a set-aside miss scores partial at most: it names the area and no check.

Then replay changes with no later correction found in the window. A finding the file would raise on one of these that the history doesn't bear out is a false finding. An ordinary request for proof is not. "No later correction found" is what the window shows; it is not proof the change was clean.

- **Bad report:** "The draft catches 13 of 13 known incidents." These were the cases it was written from.
- **Bad report:** "Held-out score: 7 of 13." The writer found all 26 cases and read every correction.
- **Good report:** "Rehearsal: the writer found the cases and had read their corrections. Frozen at digest `21bc…`. Drafting cases: 13 of 13 named. Set aside: 7 named, 3 partial, 3 missed (two hosted-runner timeouts, one checker with no rejecting case). Four changes with no later correction: no false finding. Excluded: one case sharing an introducing change with a drafting case. Gap: no held-out replay."

A missed case is not automatically a new rule. Ask what would have caught it: a rule here, a gate, a test, or nothing a review could see in the diff.

## When to stop

Stop when each miss has its introducing change, correction and deciding hunk; the replay cases were fixed before any rule was drafted or changed, or the reason none could be set aside is stated; and a replay, when one ran, reports its digest, its three counts with the cases, its false findings, what was excluded and why, and whether it was held out or a rehearsal.
