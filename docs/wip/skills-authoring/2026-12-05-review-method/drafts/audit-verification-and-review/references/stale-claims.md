# Stale and Unsupported Claims

This reference owns the kinds of claim a rubric or a verification skill makes about its repository that can be checked by reading the code at the same commit, and how to report one. Expected inputs: the inventory and the pinned commit. Return: each stale or unsupported claim with the line that makes it and the code that contradicts it, and "none found" with the search for each kind that came up empty.

Each kind below says what to compare. None is a finding until both sides are open: the line in the file, and the code, configuration or workflow it describes. For something missing, the second side is the place it would be: the index, the allowlist or the search that shows it absent.

## The kinds

**A restated count or list.** "Four local journeys", "the twelve gates", a list of lanes. Find the code that defines the set and count it there. A file that restates a number goes stale the day the set changes; the lasting correction is to point at the definition.

**A command, path, script or flag.** Does it exist at this commit, spelled this way? Check the manifest that defines a script name, the file at the path, and the option in the tool's source or its tracked help text. Running the tool to ask is not reading.

**A job called a gate.** Read the workflow's triggers and filters. A job that runs only after merge, on a schedule, on tags or on paths the change wouldn't touch does not gate a change. A job that is allowed to fail doesn't either. Whether a job is required by the host's branch settings can't be read from the repository; say that the wiring runs it and that its required status is unobserved.

**A journey against the app's entry points.** An entry point is something a user or a calling program invokes: a command, a route a client calls, a screen. A component behind one is not another. List the entry points the code exposes now and the journeys the verification skill indexes. An entry point with no journey and no stated reason, or a journey for something removed, is drift.

**An expected result with no adopted source.** A journey's expected outcome, or a rule's check, should name where it comes from. One that names nothing, or names a document that doesn't say it, is unsupported, whatever the app does today.

**A rule a required check already enforces.** When a required gate rejects the case, the rule is carrying nothing, and its own retirement line may already be true. Report it with the gate. Don't judge from the gate's name; read what it rejects.

**A rule with no trigger a diff can show.** "Be careful with", "ensure that", a rule keyed to intent. Report the rule and what a reviewer would have to guess.

**General method restated locally.** A paragraph that teaches how to choose or write tests in general, repeated from shared guidance. It is not wrong on the day it is copied. Report it as a second home that can drift, and say which local facts in it must stay.

**The hand-off between review and verification.** The rubric's proof column names journeys, lanes or reports. Does each exist in the verification skill and the workflows? Does the rubric treat a draft or open journey as proof? Does the verification skill list a journey the rubric never asks for on the paths that change it?

**Where the rules are read from.** Does the rubric say which commit a reviewer reads it at, and does that cover everything it loads? A rubric silent on this can be edited by the change it judges.

## A finding, badly and well

- **Bad:** "The review file is out of date in places and should be refreshed." Nothing to act on, nothing to check.
- **Bad:** "`REVIEW.md` says four journeys but there are probably more now." One side open, the other guessed.
- **Good:** "`REVIEW.md:43` says 'four local journeys'. `scripts/verify/flows.ts:34-41` at the same commit lists five: the fifth, machine login, was added without a change to the review file. Recommendation: correct, through review upkeep; point the line at the flow table."
- **Good, with nothing found:** "Commands: the eleven commands in the routing table were each found in `package.json` or the workflow that runs them; none missing."

Say what a finding does not show. The example above shows the file disagrees with the code. It does not show that the fifth journey works.

## When to stop

Stop when each kind above has findings with both anchors or a "none found" with its search, and no finding rests on a guess about the other side.
