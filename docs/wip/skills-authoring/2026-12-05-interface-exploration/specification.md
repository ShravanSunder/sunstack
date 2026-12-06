# Specification

One run, on `practices-verification`. Each line is one obligation of the changed skill. Revision 2 renumbers nothing: R1, R4, R7, R9, R10, R11 and R13 are reworded after design review round 1, and R17 to R21 are new.

## What the skill must do

- R1 Step 2 selects the reference in three cases only: the assignment asks for exploration of a browser page or a terminal program; the wrong behavior depends on how several of a user's actions combine and no one scripted path decides it; or the agent is handed an exploration tool's trace or result to judge.
- R2 The reference sends three kinds of claim to the observation that decides each (a domain rule over many inputs, a fault at one moment, a path a user must complete) and does not let an exploration count as their proof.
- R3 The reference says exploration is never a check every change must pass unless the repository's own instructions make it one.
- R4 Before any run, replay or shrink, the reference has the agent settle and record four things: that its grant covers running the tool and writing where the run writes; that the browser profile or the program's working state is the run's own, never a person's profile, session or open instance; what the target can reach, each backend, path and network destination, and that each is disposable or the assignment allows the effect; and which tool. When any is unknown or unsafe it runs nothing and returns a setup gap.
- R5 The reference has the agent use the tool the repository has or the assignment names, fetch one only where the assignment covers that setup, and otherwise return the setup gap.
- R6 The reference has the agent pin the tool's version, the target's build, the exact specification, the full command with its options, the fixture's starting state and the viewport or terminal size, and give each run its own trace file and a time limit.
- R7 The reference has the agent write four things: what is observed, with the outcome a user can see kept apart from the tool's record of the action it actually took; the actions offered only when they are possible; one named property taken from the contract over the outcome; and a witness that fails unless the action the property is about was taken, and the state it is about was seen where the claim names one.
- R8 The reference says a tool's built-in checks are not the claim, and has the agent read what each one checks before relying on it.
- R9 Before a green run counts, the reference has the agent see the property fail on the wrong behavior the claim names, at the same place it observes, with the witness reached; it says a reversed property shows only that the tool reports a violation, and has the missing sensitivity named as a gap where that is all the grant allows.
- R10 On a violation the reference has the agent keep the original trace and never write over it; reset the fixture and replay with the same build, specification and options to a new file; check that the replay finished and took the same actions on the same controls; place the result as one of five (reproduced, not reproduced with the cause unknown, a different violation, divergence, unfinished); shrink only a copy, only after it reproduces, and replay the shrunk trace; and name a reproduced violation as the product's, the property's or the fixture's before anything is repaired.
- R11 On a green run the reference has the agent state the named properties, the sampled states and actions, the build, the budget and that the witness was reached; name what was not shown; and treat as unknown a run with no sampled states, the wrong target, an interruption or stall, or an unreached witness, whatever its exit status.
- R12 The reference says a green exploration stands in for none of a generated test of the rule beneath the interface, a test with a placed fault, a required journey, or a judgment of how the page looks.
- R13 The reference treats a trace as holding whatever was on screen: it stays in the evidence location the assignment names; a handback carries a description or an excerpt the agent has read and found free of secrets; and a kept command has any secret replaced by the name of its source.
- R14 The reference lists one tool's calls, Bombadil's, in one labelled table, with the version they were run at, and has the agent check them against the version in use.
- R15 `references/browser-observation.md` says an exploration tool that starts its own browser is a different route from driving the page yourself, and that what it has the agent pin about the page applies to that route too.
- R16 The reference says a specification written for one run is a probe, and that adopting one as a lasting journey is maintenance work under its own assignment.
- R17 Where one scripted action or an existing journey decides the claim, the reference keeps that as the deciding observation, and has any exploration added to it reported apart as extra sampling.
- R18 For a request that only says to explore, the reference has the agent find what the target promises, propose a short list of properties each with its source, and return the question where nothing says what must hold, never adopting the tool's built-in checks as the expectation.
- R19 The reference teaches no way to explore a target that needs a signed-in user: the agent uses a test identity only where the project's verification skill already supplies one and says how a tool receives it, and otherwise returns the gap.
- R20 For a trace judged against a changed build, the reference says being handed it authorizes no run, requires that it first reproduced on its own build, and reads four results: the same violation is not fixed; the same actions with no violation support the fix for that walk only; divergence decides nothing and the deciding check is named; a fresh green run is another sample.
- R21 Step 4 has an agent whose step 2 returned an exploration route run it as the reference has it, and take from the surface reference only what it has the agent pin, wait for and clean up; and the step 2 return says, for a claim another observation decides, what the agent may run of it under its grant and what goes back to its caller.

## Rules the skill teaches, each tried on two unfamiliar cases

| Rule | Case one: where it should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| A green run counts only after the property has failed on the named wrong behavior at the place it observes (R9) | An agent explores a mobile app with a different tool and a check "the cart total equals the sum of its lines". The rule has it run against a build whose total is wrong before it trusts a green run. It holds | An agent negates its check, sees red on the healthy build, and calls the check proven. The rule names no tool, and rejects this: the check was never shown the wrong total | passes |
| A property about what follows an action needs a witness that the action was taken (R7) | A check on a terminal editor says "after save, the modified mark is gone". The rule has the agent require that a save was taken. It holds | An agent's witness reads "a save was offered", and the run never took one. The rule names no budget or weight, and rejects the result: offered is not taken | passes |
| Exploration decides a claim only when the wrong behavior depends on how actions combine; a cheaper observation that decides it stays the deciding one (R1, R2, R17) | "The unread count equals the unread rows, whatever the user opens, marks or filters" on a mail page: the rule takes the route. It holds | An agent explores for ten minutes to check that one button opens one dialog, and reports the green run as the proof. The rule names no dialog, and rejects it: one scripted click decides that claim | passes |
| Only a finished replay of the kept trace, with the same actions on the same controls, says whether a violation reproduces (R10) | A team uses a different record-and-replay tool for a desktop program. The rule has them replay the recording and compare the actions before shrinking or filing it. It holds | A replay by raw screen position clicks a different button after a layout change and comes back green; the agent files "not reproducible". The rule names no layout, and rejects this: the actions were not the same | passes |
| Run nothing until what the target can reach is known and allowed (R4) | A terminal program that manages files is explored in a temporary directory, with its configuration pointed at that directory. It holds | An agent starts a fresh local copy of a page for the run, and the copy talks to the team's shared staging database. The rule never names staging, and rejects the run: one thing the target can reach is neither disposable nor allowed | passes |
| Exploration is not a check on every change unless the repository says so (R3) | A repository's own instructions run a ten-minute exploration every night. The rule leaves that alone. It holds | During a verification assignment an agent adds its exploration command to the repository's merge check. The rule names no CI system, and rejects it: the repository's instructions did not make it one, and step 4 keeps a probe in scratch | passes |
| A recorded walk that passes on a changed build supports the fix for that walk only (R20) | After a fix to a form, the old failing recording is replayed on the new build with the same actions and passes. The rule lets the agent say this walk no longer fails. It holds | An agent is handed the old trace, runs a fresh exploration on the new build, gets green and answers "fixed". The rule names no fix, and rejects it: a fresh walk is another sample | passes |

Bombadil appears in R14 and in one labelled section and table of the reference, as the tool whose calls were run. No rule above depends on it.

## Coverage of the success definition

| Success item | Carried by |
| --- | --- |
| 1 | R6, R7, R8, R9, R18 |
| 2 | R10, R20 |
| 3 | R11, R12, R2, R17 |
| 4 | R3, R4, R5, R19 |
