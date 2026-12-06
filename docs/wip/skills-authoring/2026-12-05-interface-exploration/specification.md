# Specification

One run, on `practices-verification`. Each line is one obligation of the changed skill.

## What the skill must do

- R1 Step 2 selects the exploration route only when the assignment asks for exploration of a browser page or a terminal program, or the claim is something that must hold whatever order a user acts in.
- R2 The reference sends three kinds of claim to the route that owns each (a domain rule over many inputs, a fault at one moment, a path a user must complete) and does not let an exploration count as their proof.
- R3 The reference says exploration is never a check every change must pass unless the repository's own instructions make it one.
- R4 The reference has the agent explore only a disposable instance it started or the assignment names, never a shared or production target or a person's browser profile, and says a tool's navigation limit is not network isolation.
- R5 The reference has the agent use the tool the repository has or the assignment names, fetch one only where the assignment covers that setup, and otherwise return the setup gap.
- R6 The reference has the agent pin the tool's version, the target's build, the fixture's starting state and the viewport or terminal size, and keep each run's trace and exact command.
- R7 The reference has the agent write four things: what a user can observe, the actions offered only when they are possible, one named property taken from the contract, and a witness that fails when the property's case never came up.
- R8 The reference says a tool's built-in checks are not the claim, and has the agent read what each one checks before relying on it.
- R9 The reference requires the property to fail once on purpose, on this target and through this tool, before a green run counts, and has that run reported as a deliberate sensitivity check.
- R10 On a violation the reference has the agent keep the original trace, replay it unchanged against the same target, tell apart a reproduction, a replay that passes and a replay that diverges, shrink only a copy and only after it reproduces, and name the violation as the product's, the property's or the fixture's before anything is repaired.
- R11 On a green run the reference has the agent state the named properties, the sampled states and actions, the build, the budget and that the witness was reached; name what was not shown; and treat a run with no sampled states, the wrong target or a failed start as not green.
- R12 The reference says a green exploration stands in for none of a generated test of the rule beneath the interface, a test with a placed fault, a required journey, or a judgment of how the page looks.
- R13 The reference treats a trace as holding whatever was on screen: it stays in the evidence location and only excerpts go into a report.
- R14 The reference lists one tool's calls, Bombadil's, in one labelled table, with the version they were read and run at, and has the agent check them against the version in use.
- R15 `references/browser-observation.md` says an exploration tool that starts its own browser is a different route from driving the page yourself, and that what it has the agent pin about the page applies to that route too.
- R16 The reference says a specification written for one run is a probe, and that adopting one as a lasting journey is maintenance work under its own assignment.

## Rules the skill teaches, each tried on two unfamiliar cases

| Rule | Case one: where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| A property that has never failed on this target, through this tool, has shown nothing yet (R9) | An agent explores a mobile app with a different tool and a check "the cart total equals the sum of its lines". The rule has it break the total once, in a fixture or by reversing the check, before it trusts a green run. It holds | An agent runs its property against the correct build five times, gets five greens, and calls the property proven. The rule names no count of runs, and still rejects this: none of the five was a failure | passes |
| A property about what follows a case needs a witness that the case came up (R7) | A check on a terminal editor says "after save, the modified mark is gone". The rule has the agent require that a save was seen. It holds | An agent sets a two-second budget on a slow page, so the rare action never comes up, and reports green. The rule names no budget, and rejects the result: the witness was not reached | passes |
| Exploration is the wrong route for a rule over many inputs, a fault at one moment, or a path a user must complete (R2) | A command-line tool's argument parser has a rule over every combination of flags. The rule sends that to a generated test at the parser. It holds | An agent cites a green exploration of a shop page as evidence that paying with a declined card shows the right error. The rule never names payments, and rejects it twice: a path the walk may never have reached, and a failure nothing placed | passes |
| Only a replay of the kept trace, against the same target, says whether a violation reproduces (R10) | A team uses a different record-and-replay tool for a desktop program. The rule has them replay the recording before shrinking or filing it. It holds | An agent sees a violation, starts a fresh exploration, gets green, and files the violation as a flake. The rule names no flake policy, and rejects this: a fresh walk is another sample | passes |
| Explore only a disposable target (R4) | A terminal program that manages files is explored in a temporary directory the agent made. It holds | An agent attaches the tool to the application a person already has open, because it is on the same machine. The rule never names attaching, and rejects it: that instance is not disposable and holds a person's session | passes |
| Exploration is not a check on every change unless the repository says so (R3) | A repository's own instructions run a ten-minute exploration every night. The rule leaves that alone. It holds | During a verification assignment an agent adds its exploration command to the repository's merge check. The rule names no CI system, and rejects it: the repository's instructions did not make it one, and step 4 keeps a probe in scratch | passes |

Bombadil appears in R14 and in one labelled section and table of the reference, as the tool whose calls were read and run. No rule above depends on it.

## Coverage of the success definition

| Success item | Carried by |
| --- | --- |
| 1 | R6, R7, R8, R9 |
| 2 | R10 |
| 3 | R11, R12, R2 |
| 4 | R3, R4, R5 |
