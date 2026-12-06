# Generated Tests

This reference owns what the practice adds when a library draws a test's cases: which library, the kinds of rule worth stating, draws that meet the rule, counting what the run reached, case counts by lane, a component that doesn't repeat itself, and how such a test is reviewed. Where the expected answer comes from and which cases are pinned belong to the test principle, which the main path has already loaded.

Expected inputs: the rule, its source, and the boundary the test runs at. Return: the rule as stated, how its draws are shaped to meet it, the outcomes the test must reach and by which source, how a missing one fails the test, and the lane each part runs in.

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

## Draw inputs that meet the rule

A sound rule passes forever over inputs that never meet it. Shape what the library draws, before the run and for the claim, so that the hard cases are likely; the counts in the next section then show whether they came up.

- **Make coincidence likely when the rule is about it.** A rule about repeats, retries or two requests for one key needs the same key drawn twice. Identifiers drawn from a wide range almost never coincide, so a duplicate rule drawn that way runs without meeting a duplicate. Draw them from a handful of values, or let a later draw reuse an earlier one.
- **Build a valid input instead of filtering for one.** Draw the parts and assemble what the contract allows, from its documented rules or a grammar written from them. Never take "valid" from what the code accepts today: a validator that wrongly refuses a legal value would remove that value from the test. Drawing anything and discarding what fails a check spends the run on discards, and what survives is the simplest shape that passes.
- **For the refusing side, break a valid input in one place.** Arbitrary bytes are refused at the first check. An input that is right except for one field, one length or one ordering reaches the check the rule names. Assert that refusal, and not just any error.
- **Draw a later value from an earlier one.** An index into the list just drawn, an operation on an item the sequence already created, a second request that reuses the first one's key. Values drawn apart rarely refer to each other.
- **Let sizes cross the limits the rule names.** Empty, one, the limit and one past it. Bound a size for what it costs to build, never below the capacity the rule is about.
- **Draw the faults with the operations.** When the rule is about a partition, a crash or a lost reply, where the fault lands is an input like any other: draw it into the sequence. Where a simulator picks its schedule from a seed of its own, that seed is part of the input too: draw it, or fix it and record it, so that replaying a failing case replays its schedule. A fault placed by a step the test holds needs no seed.

Say beside a shaped draw what it is shaped for. A claim about every input keeps a draw that covers them: a round-trip rule for all text is not tested by ASCII alone, so a draw shaped for one hard case never displaces the broad one. Both can feed one test; a second test is kept only for what it alone supplies. Where the claim needs the shaped draw to reach an outcome, count that outcome for that draw; a split the claim doesn't ask for is for diagnosis and fails nothing. Shaping is chosen for the claim, before the run. Narrowing a draw because an input failed there hides the failure.

When a needed generated count is zero, find where the path broke before you change anything. Follow one case from its draw, to the history that draw produced, to the assertion that judges it. If the draws never produced the history, repair the draw. If they did and the harness never placed the fault, or the count sits in the wrong place, repair that. If the history ran and its assertion failed, judge that red as you would any other: the product may be wrong, or the assertion may ask for something the contract doesn't. Report which, with the contract line that decides it. In no case does lowering the requirement, or pinning the case and counting it as generated, test the rule.

## Count what the run reached

A generated run that never produced the hard case passes forever. Name the outcomes the test must reach and count each one right after the assertion that judges it. Keep each outcome's counts apart by source: reached by a pinned case, by a walk, and by generation. For each outcome say which source the claim needs it from, or that any will do. The test fails when a needed count is zero at the end. A pinned case proves its own history and says nothing about what the generator explores, so it never fills in the generated count, and a test whose generated count is zero is not cited as generated coverage of that outcome. A count placed before an early return, or where a rule was selected and then rejected, credits runs that proved nothing.

## Case counts and lanes

Default case counts are small. Run rules over pure code in the thousands, since they cost little. A run that drives real storage, processes or a browser keeps a short deterministic part in the fast lane and its long run in the slow one. When the suite gets slow, raise counts where the input space is richest; don't lower them everywhere.

## A component that doesn't repeat itself

Shrinking and replay need the same input to give the same result. When a model, a network or the clock is in the loop and is not what the claim is about, generate what that component could have produced (tool calls, messages, events) or replay recorded outputs. Live runs of such a component find new behavior and feed the recorded set. They don't gate a change. Where the claim is about the real transport, storage or operating system, that part stays real, as the test principle's floor requires; if it can't be made repeatable inside your grant, name the gap, and don't cite a replayed stand-in for it.

## Reviewing a generated test

Send a test back when it shows one of these:

- its input range was narrowed, or a class of value excluded, after a failure there;
- it is a fixed list of inputs dressed as a rule;
- its draws can't meet its rule: identifiers that never repeat under a rule about duplicates, or sizes that stop below a limit the rule names. A filter that discards most draws is a reason to look at what survives, at the counts and at the cost; it is not a defect by itself;
- it checks only the accepting side, or only that nothing crashed;
- it asserts shape or range where the value could be checked;
- a tolerance was added to an exact contract;
- it is cited for an outcome its generated run never reached, a pinned case is counted as generated reach, or a count sits before the assertion;
- a failing case was deleted, skipped or commented out with no finding behind it.

## When to stop

Stop when the rule is stated with both sides, its draws are shaped for each outcome it needs, each required outcome is counted by source and a zero from the source the claim needs fails the test, and each part of the run has its lane.
