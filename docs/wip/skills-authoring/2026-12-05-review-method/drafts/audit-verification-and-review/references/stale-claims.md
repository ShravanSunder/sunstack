# Stale and Unsupported Claims

This reference owns the kinds of claim a rubric or a verification skill makes about its repository that can be checked by reading the code at the same commit, and how to report one. Expected inputs: the inventory, the scope and the pinned commit. Return: each stale or unsupported claim with the line that makes it and the code that contradicts it; "none found" with the search for each kind that came up empty; "not applicable" for a kind the scope excludes; and the candidates, apart from the findings.

Each kind below says what to compare. None is a finding until both sides are open: the line in the file, and the code, configuration or workflow it describes. For something missing, the second side is the place it would be: the index, the allowlist or the search that shows it absent.

A finding is a claim the files make that the code contradicts, or a requirement of a standard that the files break. Something the files never promised is not a finding. Where it looks worth having, such as an entry point nobody wrote a journey for, list it as a candidate for the owner and say that nothing requires it.

## The kinds

**A restated count or list.** "Four local journeys", "the twelve gates", a list of lanes. Find the code that defines the set and count it there. A file that restates a number goes stale the day the set changes; the lasting correction is to point at the definition.

**A command, path, script or flag.** Does it exist at this commit, spelled this way? Check the manifest that defines a script name, the file at the path, and the option in the tool's source or its tracked help text. Running the tool to ask is not reading, and an audit runs nothing the repository owns.

**A job called a gate.** Read the workflow's triggers and filters. A job that runs only after merge, on a schedule, on tags or on paths the change wouldn't touch does not gate a change. A job that is allowed to fail doesn't either. Whether a job is required by the host's branch settings can't be read from the repository; say that the wiring runs it and that its required status is unobserved.

**A journey against the app's entry points.** An entry point is something a user or a calling program invokes: a command, a route a client calls, a screen. A component behind one is not another. A journey for something the code no longer exposes is stale. An entry point with no journey is a finding only where the skill, the rubric or an adopted source says it is covered: a skill that says it verifies the whole CLI and has no journey for one command breaks its own claim. A verification skill holds the journeys someone asked for, so an uncovered entry point that nothing claims is a candidate, not drift.

**An expected result with no adopted source.** A journey's expected outcome, or a rule's check, should name where it comes from. One that names nothing, or names a document that doesn't say it, is unsupported, whatever the app does today.

**A rule a required check already enforces.** When a required gate rejects the case, the rule is carrying nothing, and its own retirement line may already be true. Reading shows the job's wiring and what it checks. It doesn't show that the host requires the job or that it fails on this case, so report the rule with the gate and list those two as unobserved. Don't judge from the gate's name; read what it rejects.

**A rule with no trigger a diff can show.** "Be careful with", "ensure that", a rule keyed to intent. Report the rule and what a reviewer would have to guess.

**General method restated locally.** A paragraph that teaches how to choose or write tests in general, repeated from shared guidance. It is not wrong on the day it is copied. Report it as a second home that can drift, and say which local facts in it must stay. A rule the repository adopted is not this, however general the practice it binds: "every bug fix ships with a failing test first", with a source behind it, is a local rule.

**The hand-off between review and verification.** Applies only when both families are in scope. The rubric's proof column names journeys, lanes or reports. Does each exist in the verification skill and the workflows? Does the rubric treat a draft or open journey as proof? A journey the rubric never routes to breaks nothing; list it as a candidate.

**Where the rules are read from.** Does the rubric say which commit a reviewer reads it at, and does that cover everything it loads? A rubric silent on this can be edited by the change it judges.

## A finding, badly and well

- **Bad:** "The review file is out of date in places and should be refreshed." Nothing to act on, nothing to check.
- **Bad:** "`REVIEW.md` says four journeys but there are probably more now." One side open, the other guessed.
- **Good:** "`REVIEW.md:43` says 'four local journeys'. `scripts/verify/flows.ts:34-41` at the same commit lists five: the fifth, machine login, was added without a change to the review file. Recommendation: correct, through review upkeep; point the line at the flow table."
- **Good, with nothing found:** "Commands: the eleven commands in the routing table were each found in `package.json` or the workflow that runs them; none missing."

Say what a finding does not show. The example above shows the file disagrees with the code. It does not show that the fifth journey works.

## When to stop

Stop when each kind above has findings with both anchors, a "none found" with its search, or a "not applicable" with the scope that excludes it; no finding rests on a guess about the other side; and nothing the files never promised is reported as a finding.
