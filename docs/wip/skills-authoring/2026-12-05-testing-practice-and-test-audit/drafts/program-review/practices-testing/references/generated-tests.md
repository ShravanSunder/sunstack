# Generated Tests

This reference owns what the practice adds when a library draws a test's cases: which library and whose guide, the kinds of rule worth stating, draws that meet the rule, where the reach counters sit, case counts by lane, a component that doesn't repeat itself, and how such a test is reviewed. Where the expected answer comes from, which cases are pinned, and what reach each named case must show belong to the test principle and its oracles reference, which the main path loaded at step 3 for any walked or generated case.

Expected inputs: the rule, its source, the boundary the test runs at, and the reach each named case must show from the principle. Return: the rule as stated, how its draws are shaped to meet each outcome that reach requires, where each count sits and how a missing one fails the test, the lane each part runs in, and, for a test written with Hegel, what the separate reader returned or why its reading did not run.

## The library

The library follows whose standards the repository is on, which its instructions say, and you follow those instructions for it, including any skill they name.

- **A repository on its own standards** uses the property-testing library its instructions name, or the one it already has where they name none. A new generated test goes in that library, and no second library is added beside it.
- **A repository on the toolkit owner's standards** follows the library item in those standards: which library a new generated test uses, what happens to tests already in another library, and what a hand-written pin may be while the library is missing. IF you have not read that item in this session, load `../../domain-code-standards/SKILL.md` (its Tests item on a claim that needs generated cases) and return the library a new generated test uses here and the setup or pin constraint that applies.

What this practice adds, on either, when the library a claim needs is not set up: add it only when your assignment covers that setup; otherwise return the gap to whoever sets the repository's standards, and don't report the rule as tested by examples alone.

IF that library is Hegel, load `../../../vendored-skills/hegel/SKILL.md` (Hegel's own guide, carried unchanged: stating a property in both directions, generators, shrinking, investigating a failure) and return each property with the contract line it rests on, and the technique files you opened. The guide supplies the mechanics: how a property is stated, generated, shrunk and investigated. It was written for testing a whole library from its public interface, and it is not the authority on anything else. Everything else stays where it was:

- **What is right.** The expected behavior comes from the governing design, plan or contract. What the guide counts as evidence from the code itself (a name, a signature, an assert, a sibling's behavior, an "ordinary expectation") is a lead to a property, not a ruling on what the code should do. When a property fails and the contract doesn't say which side is right, or you can't get a reproduction that decides it, return it as a gap to whoever owns the expectation. Don't change the product, or the expected value, to settle it.
- **What gets a property.** The behaviors you were sent here with, not the public interface. A sibling entry point gets its own property when it has code of its own to get wrong; siblings over one implementation are one behavior, tested by one property that draws which sibling it calls. Generate the settings and variants the claim covers, not every one the type has.
- **What it costs.** Which files the test goes in, which lane runs it, how many cases run in each lane, whether a scale probe runs and where, and what you run before handing back all follow the steps that sent you here and the plan. The guide's case counts are for the lane that can afford them.
- **What you may change.** Fix a failure only inside your assignment; return any other as a finding.
- **One lifecycle, one property.** One generated lifecycle, with the transition and invariant checks that belong to it, is one property, so the guide's one property per test does not split a state machine into a test per transition. Unrelated contracts in one test are still separate properties.

Where the guide names the `hegel-review` checklist, use "Reviewing a generated test" below.

The guide's second closing step asks for a separate agent that sees the code and its contract and not your tests, and returns the properties you missed. It applies to every job in which you write or change a Hegel test, as the guide asks: a case added to a rule whose meaning is unchanged gets it as much as a new rule does. IF you write or change a Hegel test, a pin added to an unchanged rule included, load `../../practices-delegation/SKILL.md` and return the separate reader's route, the file grant it worked under and the read of a test path it refused, or the exact gap when no route could keep your tests out of its reach. Brief the reader with the contract and code of the behaviors you were sent here with, and nothing wider. Write the properties it returns for those behaviors, or drop one with its reason; return the rest as candidates for whoever owns the plan, not as tests. It counts as a blind reading only when the reader could not open your tests: it was started fresh under a file grant that leaves them out, and a read of a test path from inside it was refused. A second checkout it could leave, or an instruction not to look, is not that. When you have no blind reading, because no helper could be started or because the one you used could have opened your tests, say the step did not run and why, and don't report the guide's closing steps as complete. A reading that wasn't blind can still be used; report it as an ordinary review. Whether a missing blind reading keeps a delivery open is decided by the agreed proof procedure, not here.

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

A sound rule passes forever over inputs that never meet it. Shape what the library draws, before the run and for the claim, so that the hard cases are likely; the counters in the next section then show whether they came up.

- **Make coincidence likely when the rule is about it.** A rule about repeats, retries or two requests for one key needs the same key drawn twice. Identifiers drawn from a wide range almost never coincide, so a duplicate rule drawn that way runs without meeting a duplicate. Draw them from a handful of values, or let a later draw reuse an earlier one.
- **Build a valid input instead of filtering for one.** Draw the parts and assemble what the contract allows, from its documented rules or a grammar written from them. Never take "valid" from what the code accepts today: a validator that wrongly refuses a legal value would remove that value from the test. Drawing anything and discarding what fails a check spends the run on discards, and what survives is the simplest shape that passes.
- **For the refusing side, break a valid input in one place.** Arbitrary bytes are refused at the first check. An input that is right except for one field, one length or one ordering reaches the check the rule names. Assert that refusal, and not just any error.
- **Draw a later value from an earlier one.** An index into the list just drawn, an operation on an item the sequence already created, a second request that reuses the first one's key. Values drawn apart rarely refer to each other.
- **Let sizes cross the limits the rule names.** Empty, one, the limit and one past it. Bound a size for what it costs to build, never below the capacity the rule is about.
- **Draw the faults with the operations.** When the rule is about a partition, a crash or a lost reply, where the fault lands is an input like any other: draw it into the sequence. Where a simulator picks its schedule from a seed of its own, that seed is part of the input too: draw it, or fix it and record it, so that replaying a failing case replays its schedule. A fault placed by a step the test holds needs no seed.

Say beside a shaped draw what it is shaped for. A claim about every input keeps a draw that covers them: a round-trip rule for all text is not tested by ASCII alone, so a draw shaped for one hard case never displaces the broad one. Both can feed one test; a second test is kept only for what it alone supplies. Where the claim needs the shaped draw to reach an outcome, count that outcome for that draw; a split the claim doesn't ask for is for diagnosis and fails nothing. Shaping is chosen for the claim, before the run. Narrowing a draw because an input failed there hides the failure.

When a needed generated count is zero, find where the path broke before you change anything. Follow one case from its draw, to the history that draw produced, to the assertion that judges it. If the draws never produced the history, repair the draw. If they did and the harness never placed the fault, or the count sits in the wrong place, repair that. If the history ran and its assertion failed, judge that red as you would any other: the product may be wrong, or the assertion may ask for something the contract doesn't. Report which, with the contract line that decides it. In no case does lowering the requirement, or pinning the case and counting it as generated, test the rule.

## Where the reach counters sit

Which outcomes a run must reach, from which source, and why a pinned case never fills a generated count are the principle's reach, already loaded. This section places the counters that show it. Put each outcome's counter right after the assertion that judges it, in the same run. Keep one counter per source, pinned, walked and generated, so the report can show each apart. At the end of the run, fail the test when a count the claim needs from a source is zero. A counter placed before an early return, or where a rule was selected and then rejected, credits runs that proved nothing.

## Case counts and lanes

Default case counts are small. Run rules over pure code in the thousands, since they cost little. A run that drives real storage, processes or a browser runs where the repository's standards put a test that keeps those real; its short deterministic part runs there on every change where the repository routes it so, and its long run on the lane those standards give it. A fast-lane slot is for a cheaper test at a different boundary, not for a short slice of this run. When the suite gets slow, raise counts where the input space is richest; don't lower them everywhere.

## A component that doesn't repeat itself

Shrinking and replay need the same input to give the same result. When a model, a network or the clock is in the loop and is not what the claim is about, generate what that component could have produced (tool calls, messages, events) or replay recorded outputs. Live runs of such a component find new behavior and feed the recorded set. They don't gate a change. Where the claim is about the real transport, storage or operating system, that part stays real, as the test principle's floor requires; if it can't be made repeatable inside your grant, name the gap, and don't cite a replayed stand-in for it.

## Reviewing a generated test

This section is entered twice: by whoever wrote a generated test, once it is written, and by whoever checks a generated test offered as proof, through `offered-tests.md`. The second reads this section only, and writes no test and starts no helper from it.

MUST load `../../../vendored-skills/hegel-review/SKILL.md` (twelve ways a property test goes weak, written for any property library: narrowed generators, fixed inputs, a missing direction, weakened oracles, silenced failures) and return each check the test fails, with the offending code and the smallest change that fixes it, or that it fails none. Apply it against the claim the test was approved for and the lane it actually runs in:

- a domain as narrow as the claim is not a narrowed generator; one narrowed after a failure there is;
- a pinned case kept beside generated ones is not fixed inputs in disguise; a "property" that only ever sees hand-picked values is;
- a generated sequence is the case input even when its operations take fixed arguments, so a state-machine test whose runner draws the sequence is not fixed inputs; a hand-picked script of operations is;
- one generated lifecycle with its related transition and invariant checks is one property, not several in one test; a test that checks unrelated contracts is still sent back;
- read its check on tests left out of the default run as a test that no lane runs. A long run on the lane the repository's standards give it, with its short part on every change where the repository routes it so, passes;
- settings and variants outside the claim need not be generated.

That list doesn't cover draws or reach. Send a test back as well when its draws can't meet its rule: identifiers that never repeat under a rule about duplicates, or sizes that stop below a limit the rule names. A filter that discards most draws is a reason to look at what survives, at the counts and at the cost; it is not a defect by itself. Send it back too when it is cited for an outcome its generated run never reached, when a pinned case is counted as generated reach, or when a count sits before the assertion that judges it.

## When to stop

Stop when the rule is stated with both sides, its draws are shaped for each outcome the principle's reach requires, each required outcome has its counter by source after its assertion and a zero from the source the claim needs fails the test, each part of the run has its lane, and, for a test written with Hegel, the separate reading is returned or reported as not run with its reason. A review stops when each check the test fails is returned with its code, or the test fails none.
