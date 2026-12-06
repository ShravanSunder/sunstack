# Generated Tests

This reference owns what the practice adds when a library draws a test's cases: which library and whose guide, the kinds of rule worth stating, draws that meet the rule, counting what the run reached, case counts by lane, a component that doesn't repeat itself, and how such a test is reviewed. Where the expected answer comes from and which cases are pinned belong to the test principle, which the main path has already loaded.

Expected inputs: the rule, its source, and the boundary the test runs at. Return: the rule as stated, how its draws are shaped to meet it, the outcomes the test must reach and by which source, how a missing one fails the test, the lane each part runs in, and what a separate reader returned when one was asked for.

## The library

Use the property-testing library the repository already has, and follow the repository's own instructions for it, including any skill those instructions name. Don't add a second library beside one that works. Where the repository has none, choosing one is a question for whoever sets its standards; under the toolkit owner's standards the answer is Hegel where the language has it.

IF that library is Hegel, load `../../../vendored-skills/hegel/SKILL.md` (Hegel's own guide, carried unchanged: stating a property in both directions, generators, shrinking, investigating a failure) and return each property with the contract line it rests on, and the technique files you opened. The guide supplies the mechanics: how a property is stated, generated, shrunk and investigated. It was written for testing a whole library from its public interface, and it is not the authority on anything else. Everything else stays where it was:

- **What is right.** The expected behavior comes from the governing design, plan or contract. What the guide counts as evidence from the code itself (a name, a signature, an assert, a sibling's behavior, an "ordinary expectation") is a lead to a property, not a ruling on what the code should do. When a property fails and the contract doesn't say which side is right, or you can't get a reproduction that decides it, return it as a gap to whoever owns the expectation. Don't change the product, or the expected value, to settle it.
- **What gets a property.** The behaviors you were sent here with, not the public interface. A sibling entry point gets its own property when it has code of its own to get wrong; siblings over one implementation are one behavior, tested by one property that draws which sibling it calls. Generate the settings and variants the claim covers, not every one the type has.
- **What it costs.** Which files the test goes in, which lane runs it, how many cases run in each lane, whether a scale probe runs and where, and what you run before handing back all follow the steps that sent you here and the plan. The guide's case counts are for the lane that can afford them.
- **What you may change.** Fix a failure only inside your assignment; return any other as a finding.

Where the guide names the `hegel-review` checklist, use "Reviewing a generated test" below.

The guide's second closing step asks for a separate agent that sees the code and its contract and not your tests, and returns the properties you missed. It applies when this change adds a rule for generated cases or changes what an existing one means, and not when you only add a case to a rule whose meaning is unchanged. IF it applies, load `../../practices-delegation/SKILL.md` and return the helper's route, with the file grant it worked under and how you checked that your tests were out of its reach. Brief the reader with the contract and code of the behaviors you were sent here with, and nothing wider. Write the properties it returns for those behaviors, or drop one with its reason; return the rest as candidates for whoever owns the plan, not as tests. It counts as a blind reading only when the reader could not open your tests: it was started fresh under a file grant that leaves them out, and a read of a test path from inside it was refused. A second checkout it could leave, or an instruction not to look, is not that. When you have no blind reading, because no helper could be started or because the one you used could have opened your tests, say the step did not run and why, and don't report the guide's closing steps as complete. A reading that wasn't blind can still be used; report it as an ordinary review.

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
- **Build a valid input instead of filtering for one.** Draw the parts and assemble what the code accepts. Drawing anything and discarding what fails a check spends the run on discards, and what survives is the simplest shape that passes.
- **For the refusing side, break a valid input in one place.** Arbitrary bytes are refused at the first check. An input that is right except for one field, one length or one ordering reaches the check the rule names.
- **Draw a later value from an earlier one.** An index into the list just drawn, an operation on an item the sequence already created, a second request that reuses the first one's key. Values drawn apart rarely refer to each other.
- **Let sizes cross the limits the rule names.** Empty, one, the limit and one past it. Bound a size for what it costs to build, never below the capacity the rule is about.
- **Draw the faults with the operations.** When the rule is about a partition, a crash or a lost reply, where the fault lands is an input like any other: draw it into the sequence.

Say beside a shaped draw what it is shaped for. A claim about every input keeps a draw that covers them: a round-trip rule for all text is not tested by ASCII alone, so a test shaped for one hard case sits beside the broad one and never replaces it. Shaping is chosen for the claim, before the run. Narrowing a draw because an input failed there hides the failure.

When a needed generated count is zero, repair the draw. Lowering the requirement, or pinning the case and counting it as generated, leaves the rule untested where it was.

## Count what the run reached

A generated run that never produced the hard case passes forever. Name the outcomes the test must reach and count each one right after the assertion that judges it. Keep two counts for each outcome: reached by a pinned case, and reached by generation. For each outcome say which it needs: reached at all, or reached by generation. The test fails when a needed count is zero at the end. A pinned case proves its own history and says nothing about what the generator explores, so it never fills in the generated count, and a test whose generated count is zero is not cited as generated coverage of that outcome. A count placed before an early return, or where a rule was selected and then rejected, credits runs that proved nothing.

## Case counts and lanes

Default case counts are small. Run rules over pure code in the thousands, since they cost little. A run that drives real storage, processes or a browser keeps a short deterministic part in the fast lane and its long run in the slow one. When the suite gets slow, raise counts where the input space is richest; don't lower them everywhere.

## A component that doesn't repeat itself

Shrinking and replay need the same input to give the same result. When a model, a network or the clock is in the loop, generate what that component could have produced (tool calls, messages, events) or replay recorded outputs. Live runs find new behavior and feed the recorded set. They don't gate a change.

## Reviewing a generated test

This section is entered twice: by whoever wrote a generated test, once it is written, and by a Verifier who is offered one. A Verifier reads this section only, and writes no test and starts no helper from it.

MUST load `../../../vendored-skills/hegel-review/SKILL.md` (twelve ways a property test goes weak, written for any property library: narrowed generators, fixed inputs, a missing direction, weakened oracles, silenced failures) and return each check the test fails, with the offending code and the smallest change that fixes it, or that it fails none. Apply it against the claim the test was approved for and the lane it actually runs in:

- a domain as narrow as the claim is not a narrowed generator; one narrowed after a failure there is;
- a pinned case kept beside generated ones is not fixed inputs in disguise; a "property" that only ever sees hand-picked values is;
- read its check on tests left out of the default run as a test that no lane runs. A long run on the repository's slow lane, with its short part on every change, passes;
- settings and variants outside the claim need not be generated.

That list doesn't cover reach. Send a test back as well when its draws can't meet its rule (identifiers that never repeat under a rule about duplicates, sizes that stop below a limit the rule names, or most draws discarded by a filter), when it is cited for an outcome its generated run never reached, when a pinned case is counted as generated reach, or when a count sits before the assertion that judges it.

## When to stop

Stop when the rule is stated with both sides, its draws are shaped for each outcome it needs, each required outcome has its two counts and the one it needs fails the test at zero, and each part of the run has its lane. A review stops when each check the test fails is returned with its code.
