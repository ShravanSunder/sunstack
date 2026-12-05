# Generated Tests

This reference owns what the practice adds when a library draws a test's cases: which library, the kinds of rule worth stating, counting what the run reached, case counts by lane, a component that doesn't repeat itself, and how such a test is reviewed. Where the expected answer comes from and which cases are pinned belong to the test principle, which the main path has already loaded.

Expected inputs: the rule, its source, and the boundary the test runs at. Return: the rule as stated, the outcomes the test must reach and by which source, how a missing one fails the test, and the lane each part runs in.

## The library

Use the property-testing library the repository already has, and follow the repository's own instructions for it, including any skill those instructions name. Where the repository has none, choosing one is a question for whoever sets its standards; under the toolkit owner's standards the answer is Hegel where the language has it.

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

## A second reader for the rules

The cases you didn't think to generate are the ones you didn't think of when writing the code. Where your grant allows a helper, have it read the contract and the code, without your tests, and list the rules the contract implies; write the ones you lack. Where it allows none, report that this pass was not run. A later review of your tests is a different check and doesn't stand in for it.

## Reviewing a generated test

Send a test back when it shows one of these:

- its input range was narrowed, or a class of value excluded, after a failure there;
- it is a fixed list of inputs dressed as a rule;
- it checks only the accepting side, or only that nothing crashed;
- it asserts shape or range where the value could be checked;
- a tolerance was added to an exact contract;
- it is cited for an outcome its generated run never reached, a pinned case is counted as generated reach, or a count sits before the assertion;
- a failing case was deleted, skipped or commented out with no finding behind it.

## When to stop

Stop when the rule is stated with both sides, each required outcome has its two counts and the one it needs fails the test at zero, and each part of the run has its lane.
