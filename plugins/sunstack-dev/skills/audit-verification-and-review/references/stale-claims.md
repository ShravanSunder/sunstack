# Stale and Unsupported Claims

This reference owns the kinds of claim a rubric or a verification skill makes about its repository that can be checked by reading the code at the same commit, and how to report one. Expected inputs: the inventory, the scope and the pinned commit. Return: each stale or unsupported claim with the line that makes it and the code that contradicts it; "none found" with the search for each kind that came up empty; "not applicable" for a kind the scope excludes; and the candidates, apart from the findings.

Each kind below says what to compare. None is a finding until both sides are open: the line in the file, and the code, configuration or workflow it describes. For something missing, the second side is the place it would be: the index, the allowlist or the search that shows it absent.

A finding is one of three things: a claim the files make that the code contradicts; a requirement of a standard that the files break; or something an adopted source of the repository requires of these files that they lack, reported with that source and the line that shows it is adopted. The main path says what makes a source adopted, and what to do when you can't tell. Anything else is not a finding. Where it looks worth having, such as an entry point nobody wrote a journey for and nothing says must have one, list it as a candidate for the owner and say that nothing requires it.

## The kinds

**A restated count or list.** "The three export formats", "the twelve gates", a list of lanes. Find the code that defines the set and count it there. A file that restates a number goes stale the day the set changes; the lasting correction is to point at the definition.

**A command, path, script or flag.** Does it exist at this commit, spelled this way? Check the manifest that defines a script name, the file at the path, and the option in the tool's source or its tracked help text. Running the tool to ask is not reading, and an audit runs nothing the repository owns.

**A job called a gate.** Read the workflow's triggers, path filters and failure handling, and report what they show: whether the job runs on a change to these paths before merge, and whether its failure fails the run. A file that calls a job a gate when it runs only after merge, on a schedule or on tags, or when it is marked to continue or only warn on failure, makes a claim the wiring contradicts. Whether a job is required by the host's branch settings can't be read from the repository; say what the wiring shows and that its required status is unobserved.

**A journey against the app's entry points.** An entry point is something a user or a calling program invokes: a command, a route a client calls, a screen. A component behind one is not another. A journey for something the code no longer exposes is stale. An entry point with no journey is a finding only where the skill, the rubric or an adopted source says it is covered: a skill that says it verifies the whole CLI and has no journey for one command breaks its own claim. A verification skill holds the journeys someone asked for, so an uncovered entry point that nothing claims is a candidate, not drift. When the scope is limited to some journeys, compare those journeys only, and return a claim of whole-app coverage as not checked, as the main path's step 1 says.

**An expected result with no adopted source.** A journey's expected outcome should name the adopted source it comes from. One that names nothing, or names a document that doesn't say it, is unsupported, whatever the app does today. A local rule's basis is not judged here. What a rule may rest on is stated once, in the review shape reference's "One local rule", and step 3 checks each rule against it through that reference's reader section, which has three results: supported, unsupported, and not checked where the deciding record can't be read.

**A rule a gate may have replaced.** When a job rejects the case a rule guards, the rule may be carrying nothing, and its own retirement line may already be true. Reading shows the job's wiring and what it checks. It doesn't show that the host requires the job or that it fails on this case, so report the rule with the job and list those two as unobserved. Don't judge from the job's name; read what it rejects.

**A rule with no trigger a diff can show.** "Be careful with", "ensure that", a rule keyed to intent. Report the rule and what a reviewer would have to guess.

**General method restated locally.** A paragraph that teaches how to choose or write tests in general, repeated from shared guidance. It is not wrong on the day it is copied. Report it as a second home that can drift, and say which local facts in it must stay. A rule the repository adopted is not this, however general the practice it binds: "every bug fix ships with a failing test first", with a source behind it, is a local rule.

**The hand-off between review and verification.** Applies only when both families are in scope. The rubric's proof column names journeys, lanes or reports. Whether each journey a row owes is in the verification skill's journey index is checked in step 3, through the review shape reference's reader section, which also covers a rubric audited alone; here, check that each lane or report a row names exists in the workflows. Does the rubric treat a draft or open journey as proof? A journey the rubric never routes to is a finding when the rubric itself or an adopted source says changes on those paths must ask for it, reported with that line. When nothing says so, it is a candidate.

**Where the rules are read from.** Not a kind of its own here. The rule is stated once, in the review shape reference's section 2, and step 3 checks a rubric's section against it through that reference's reader section, which also says how a named branch is checked and at which commit the loaded paths are read. Record this kind as "checked in step 3".

## A finding, badly and well

- **Bad:** "The review file is out of date in places and should be refreshed." Nothing to act on, nothing to check.
- **Bad:** "`REVIEW.md` says three export formats but there are probably more now." One side open, the other guessed.
- **Good:** "`REVIEW.md:58` says 'the three export formats'. `src/export/formats.ts:12-19` at the same commit registers four: the fourth, Parquet, was added without a change to the review file. Recommendation: correct, through review upkeep; point the line at the registry."
- **Good, with nothing found:** "Commands: the eleven commands in the routing table were each found in `package.json` or the workflow that runs them; none missing."

Say what a finding does not show. The example above shows the file disagrees with the code. It does not show that the fourth format exports correctly.

## When to stop

Stop when each kind above has findings with both anchors, a "none found" with its search, a "not applicable" with the scope that excludes it, or, for where the rules are read from, "checked in step 3"; and when a kind could be settled only in part, such as a whole-app claim under a journey-limited scope, it names the part checked with its result and returns the rest as not checked with what it needs, never implying that the unexamined part passed; no finding rests on a guess about the other side; and every finding is one of the three things a finding can be.
