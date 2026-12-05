# Generated Tests

This reference owns what the practice adds when a library draws a test's cases: which library and whose guide, the kinds of rule worth stating, counting what the run reached, case counts by lane, a component that doesn't repeat itself, and how such a test is reviewed. Where the expected answer comes from and which cases are pinned belong to the test principle, which the main path has already loaded.

Expected inputs: the rule, its source, and the boundary the test runs at. Return: the rule as stated, the outcomes the test must reach and by which source, how a missing one fails the test, the lane each part runs in, and what a separate reader returned when one was asked for.

## The library

Use the property-testing library the repository already has, and follow the repository's own instructions for it, including any skill those instructions name. Where the repository has none, choosing one is a question for whoever sets its standards; under the toolkit owner's standards the answer is Hegel where the language has it.

IF that library is Hegel, load `../../../vendored-skills/hegel/SKILL.md` (Hegel's own guide, carried unchanged: grounding a property in evidence, both directions, generators, scale, case counts, triage) and return each property with the evidence the guide has you ground it in, and the technique files you opened. That guide decides how a Hegel test is written, generated, run and triaged. The skill that sent you here decides which behaviors get a test, where each runs and which lane runs it, so:

- read the guide's "surface" as the behaviors you were sent here with and their sibling entry points, not the whole public interface;
- where it names the `hegel-review` checklist, use "Reviewing a generated test" below;
- fix a failure it has you fix only inside your assignment, and return any other as a finding.

The guide's second closing step asks for a separate agent that sees the code and its contract and not your tests, and returns the properties you missed. It applies when this change states a rule for generated cases that the suite didn't have, and not when you add a case to an existing rule. IF it applies, load `../../practices-delegation/SKILL.md` and return the helper's route and the properties it returned, each written as a test or dropped with its reason. When no helper can be started, return that step as not run, with the reason; don't report it as done.

## State a rule worth breaking

A rule that only says "it doesn't crash" or "the result is well formed" can fail only where the code loses control of its own data. Prefer a rule that fixes what the result means:

- **Never:** something that must not happen after any sequence, such as an action run without its approval.
- **Round trip:** encoding then decoding, saving then loading, or replaying a log gives back the same meaning.
- **Repeat:** doing the same operation twice has the effect of doing it once.
- **Relation:** a known change to the input changes the output in a known way.
- **Agreement:** the real thing and a small model of it, given the same operations, show the same results.
- **Progress, with its conditions:** once the stated condition holds (the fault has cleared, the peer is reachable), the stated result arrives within a stated bound. "Eventually" with no condition and no bound can't fail.

State the accepting side and the refusing side. A validator tested only on valid input has half a test.

## Count what the run reached

A generated run that never produced the hard case passes forever. Name the outcomes the test must reach and count each one right after the assertion that judges it. Keep two counts for each outcome: reached by a pinned case, and reached by generation. For each outcome say which it needs: reached at all, or reached by generation. The test fails when a needed count is zero at the end. A pinned case proves its own history and says nothing about what the generator explores, so it never fills in the generated count, and a test whose generated count is zero is not cited as generated coverage of that outcome. A count placed before an early return, or where a rule was selected and then rejected, credits runs that proved nothing.

## Case counts and lanes

Default case counts are small. Run rules over pure code in the thousands, since they cost little. A run that drives real storage, processes or a browser keeps a short deterministic part in the fast lane and its long run in the slow one. When the suite gets slow, raise counts where the input space is richest; don't lower them everywhere.

## A component that doesn't repeat itself

Shrinking and replay need the same input to give the same result. When a model, a network or the clock is in the loop, generate what that component could have produced (tool calls, messages, events) or replay recorded outputs. Live runs find new behavior and feed the recorded set. They don't gate a change.

## Reviewing a generated test

MUST load `../../../vendored-skills/hegel-review/SKILL.md` (twelve ways a property test goes weak, written for any property library: narrowed generators, fixed inputs, a missing direction, weakened oracles, silenced failures) and return each check the test fails, with the offending code and the smallest change that fixes it.

That list doesn't cover reach. Send a test back as well when it is cited for an outcome its generated run never reached, when a pinned case is counted as generated reach, or when a count sits before the assertion that judges it.

## When to stop

Stop when the rule is stated with both sides, each required outcome has its two counts and the one it needs fails the test at zero, and each part of the run has its lane. A review stops when each check the test fails is returned with its code.
