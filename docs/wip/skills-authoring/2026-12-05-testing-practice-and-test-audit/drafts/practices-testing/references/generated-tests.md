# Generated Tests

This reference owns what the practice adds for a test whose inputs a library draws: the library and its own skill, the kinds of rule worth stating, making an unreached outcome fail, case counts by lane, a non-deterministic component, and how such a test is reviewed. Where the expected answer comes from, which cases are pinned and how reach is counted belong to the test principle, which the main path has already loaded.

Expected inputs: the rule, its source, and the boundary the test runs at. Return: the rule as stated, the outcomes the run must reach, how a missing one fails the test, and the lane each part runs in.

## The library, and its own skill

Use the property-testing library the repository already has. Where it has none and the language has a Hegel library, Hegel is the owner's adopted choice; any other new library is a question for the owner.

IF the library publishes its own agent skill and the host lists it (for Hegel, `hegel`), load that skill and return the rules it adds for stating properties and choosing inputs. Its review of the code by a separate agent that sees the contract and not the tests is done by a helper your grant allows; where the grant allows none, say so in the return, so the reviewer of your tests does that pass before opening them.

## State a rule worth breaking

A rule that only says "it doesn't crash" or "the result is well formed" can fail only where the code loses control of its own data. Prefer a rule that fixes what the result means:

- **Never:** something that must not happen after any sequence, such as an action run without its approval.
- **Round trip:** encoding then decoding, saving then loading, or replaying a log gives back the same meaning.
- **Repeat:** doing the same operation twice has the effect of doing it once.
- **Relation:** a known change to the input changes the output in a known way, such as splitting a stream differently and decoding the same messages.
- **Agreement:** the real thing and a small model of it, given the same operations, show the same results.

State the accepting side and the refusing side. A validator tested only on valid input has half a test.

## An unreached outcome fails the test

A generated run that never produced the hard case passes forever. Name the outcomes the run must reach, count each one right after the assertion that judges it, and make the test fail when a count is zero at the end. A count placed before an early return, or where a rule was selected and then rejected, credits runs that proved nothing. When generation can't reach an outcome, write the one history that does and keep generating around it.

## Case counts and lanes

Default case counts are small. Run pure rules in the thousands, since they cost little. A run that drives real storage, processes or a browser keeps a short deterministic part in the fast lane and its long run in the slow one. When the suite gets slow, raise counts where the input space is richest; don't lower them everywhere.

## A component that doesn't repeat itself

Shrinking and replay need the same input to give the same result. When a model, a network or the clock is in the loop, generate what that component could have produced (tool calls, messages, events) or replay recorded outputs. Live runs find new behavior and feed the recorded set. They don't gate a change.

## Reviewing a generated test

Send a test back when it shows one of these:

- its input range was narrowed, or a class of value excluded, after a failure there;
- it is a fixed list of inputs dressed as a rule;
- it checks only the accepting side, or only that nothing crashed;
- it asserts shape or range where the value could be checked;
- a tolerance was added to an exact contract;
- it is cited for an outcome its run never reached, or its counts sit before the assertion;
- a failing case was deleted, skipped or commented out with no finding behind it.

IF the host lists the library's own review skill (for Hegel, `hegel-review`), load it and return each of its checks that fails, with the line.

## When to stop

Stop when the rule is stated with both sides, each required outcome has a count that fails the test at zero, and each part of the run has its lane.
