---
name: principle-write-tests-that-can-fail
description: "Use when writing, changing, or keeping a test for a fix, a feature, or a refactor, or when a claim rests on tests passing."
disable-model-invocation: true
---

# Write Tests That Can Fail

Read this principle in full before applying it; your own full read earlier this session counts.

Tests are executable claims about behavior. A passing test claims the behavior is right, and that claim is worth something only if the test would have failed had the behavior been wrong. Many green tests can't fail: a mock answers before the real code runs, the expected value comes from the code under test, the assertion checks that a function was called rather than what came out, or the fixture never reaches the case. They cost CI time and review attention, and they look like proof. A test that can fail takes three decisions: what wrong behavior it must catch, where it has to run so that wrong behavior can make it fail, and which cases it runs.

## How to think it through

**Start from the scenario.** The input or event, and the outcome a user or caller observes: the returned value, the stored row, the message sent, the rendered text. Call the subject the way its consumer does and assert that outcome, not the internal calls that produced it. A payload at an external boundary is an outcome; the order of internal calls is not.

### The first hard call: what wrong behavior must this test catch?

**Name a concrete wrong implementation,** not "it works": the rate is applied twice, the loader never reads the variable, Escape leaves the preview open, malformed input is accepted. If you can't name one, the test is decoration. Then ask whether your assertion would fail for it. A quick probe catches the weakest tests: would this still pass if every function it calls returned `undefined`? Passing that probe doesn't mean the test catches the wrong behavior you named, so ask about that one directly.

**Take the expected value from somewhere independent:** the contract, a worked example, a literal, a reviewed table of cases, or a property the rule implies. The oracle is circular when the production code under test also computes the expected value, or when the subject never touches the value being asserted: a tax test whose expected value comes from the production tax helper stays green when the rate is wrong, while a literal from the tax table catches it. A reviewed fixture that encodes the contract is a fine oracle. A snapshot is the code's own output, so it is an oracle only once someone has checked it against the contract; regenerating it just to turn a red green, without checking the new output, is circular again. An oracle changes when its governing source changes, or when it is shown to have misread that source, with the source as evidence; an expectation edited only because a test went red is the failure the oracle exists to catch. And a wrong oracle is its own bug: it fails correct behavior, and someone "fixes" the code to match.

**Check the assertion in both directions.** Compare one named forbidden implementation with one materially different allowed implementation. The assertion must reject the first and let the second pass. For example, a contract that orders messages within each pane says nothing about order across panes, and incidental wording or timing is no requirement either. Keep exact equality when the contract promises exact contents or order. Loosening a contracted assertion to make a test pass is as wrong as imposing an order the contract never gave.

**Make the fixture reach the case, and test the rejections.** A branch-label test whose fixture has no commit can't show a label. When the claim includes rejecting bad input, each rejection is a scenario of its own.

### The second hard call: where does it have to run?

**The wrong behavior sets the floor: what must stay real.** Keep real the smallest thing responsible for it. "The pricing rule rounds wrong" needs only the rule. "The serialized event drops a field" needs the real serializer and the real consumer's validation, not a live socket; the transport stays real only when delivery, ordering, or recovery is the claim. "The transaction doesn't commit" needs the real database, and "the worker doesn't stop" the real worker. When the wrong behavior is a race, the interleaving must be real too; a test that runs the steps one after another has none, so hold one step open to force the bad order ([design for concurrency](../principle-design-for-concurrency/SKILL.md)). A double that replaces the interaction you are claiming leaves it unproven, however green the test.

**Above the floor, choose the cheapest honest layer.** Several layers can keep the same thing real; choose among them by speed, determinism, and how clearly a failure points at the cause. A focused test takes a detailed case at the fastest boundary that still keeps it honest, under 25 ms at p95 and ideally under 10. An integration test crosses a real boundary (serialization, storage, processes, protocols, components working together), under 250 ms at p95 and ideally under 100. An end-to-end journey covers what only the whole stack shows: startup wiring, cross-language composition, the WebView. Don't repeat every edge case at the top; when a journey finds a defect, add the cheaper regression below it. Cheapest never outranks honest, and no count of tests at any layer is a goal: a suite is the tests its claims need, wherever they have to run.

Take a scheduler that should enqueue a reminder when an event comes due. The due-date edge cases are pure policy: test them as a function with a controlled clock and literal times. "The consumer picks up the message and runs it" needs the real queue and consumer in an integration test. "The reminder job registers at startup" may need one journey from boot to execution. A fake queue proves neither of the last two, and routing every date case through the journey proves nothing more about dates.

**Mocks are assumptions.** Replace only what lies outside the behavior: a remote API, the clock, randomness. Give the double the real contract, including failure, timeout, and malformed replies, and know what it assumes. If nothing has checked those assumptions against the real dependency, or so much is mocked that the scenario no longer runs, move the test up to an integration or end-to-end test with the real components; until then, its green shows only that the code agrees with the double. An integration seam is also how you make failures happen that you otherwise couldn't, like an error from a provider's server. Wait on an event or a protocol signal, with a bound; never wait on the wall clock.

### The third hard call: which cases does it run?

**Choose the cases that tell the wrong behavior apart.** Once the expected answer comes from somewhere independent, cases are cheap, and how they are chosen decides what the test can catch: a case earns its place when the wrong behavior you named would fail it. Where the behavior is a rule over inputs or over sequences of operations, generated cases, each checked against the oracle, reach combinations that cases you chose by hand would miss. Where telling the named wrong behavior apart needs an expectation the contract doesn't give, such as a limit it never states, name that missing expectation and who owns it, keep any examples the contract does specify as evidence for those cases only, and leave the rule open as a gap. A known exact value the contract gives, a published example or a wire value, is enough for a claim about that value, and no wider rule is missing for it.

**Pin the exact limits and the known regressions.** The exact boundary, the known regression and the history the rule is about (a retry after a lost reply, a restart in the middle, a fault and then recovery) each run every time, as a written case. Generation explores around a pinned case and never stands in for it. "A thousand random cases will hit it" is a hope: a generator that never produces the hard sequence passes forever.

**Walk a space when the walk fits.** A reducer with a handful of states and kinds of event has few enough pairs to try all of them inside the time its lane allows. When the whole space doesn't fit, walk the short sequences, say where the walk stops and what lies beyond it, and generate past that; a bounded walk is never reported as the whole space. Expect the refusal and the effect of each step as well as the state it lands in; a walk that compares only states passes a wrong message and a swapped error.

**Count what ran.** A failing case, once shrunk, becomes a pinned case. Count each case the claim names after its assertion, with pinned and generated runs counted apart, and report the counts: a run that never reached a case shows nothing about it, whatever its total, and a pinned case says nothing about what the generator explored.

IF the claim is about sequences, state, or two parts working together over time, or any of its cases are walked or generated, load `references/oracles_and_generated_cases.md` (what can serve as an oracle; a model kept apart from the code; short sequences from several starting states; reach, and what earns it; a history across two parts; recovery) and return the oracle and why it is independent, the pinned cases, the walked domain or why none, and the reach each named case must show, with the source it is needed from or that any source will do.

### Then prove the test can fail

**See it fail for the intended reason before you trust it.** For a fix, a feature, or another change in behavior, write the test first and run it against the code as it is: it should fail for the reason you expect, and for a fix that red also shows the defect is real. Then implement until it passes. Don't write the fix first and remove it afterwards to manufacture the red; the test should come from the scenario, not from the code you just wrote. Read the failure before you count it. It must fail because of the wrong behavior you named (a wrong value, or the subject throwing or hanging), not a typo, an empty test discovery, a broken fixture, or an unrelated error. Judge the red by its cause, not by which line reported it: "The old reconnect code still resumes after repeated refusals, and that is what turns this test red; a missing test file would have proven nothing about reconnects." A refactor starts from its test too: before you change the code, write or identify a test that pins the behavior, break that behavior on purpose at the part that owns it, watch the test catch the break, and restore it. Then refactor and run the same test again; it passes before and after the change. The test comes after the code only for behavior that already shipped without one (a fix, or behavior that already works): run it with that fix removed, or break the behavior on purpose the same way. A deliberate break shows sensitivity only. Report runs in the order they happened. Without a red observed against the pre-fix code, a pre-existing defect and tests-first order stay unobserved; say so.

**Test the API you own,** not a workaround around it; reaching into internals (reflection around the official transaction API) while the real API stays untested proves only the workaround. **When no honest seam exists,** use the closest executable check, or improve the seam; a mocked test that can't fail is worse than none, because it looks like coverage.

**Count and coverage are not value.** Remove a test that adds no confidence, but only with a replacement, proof it's redundant, or proof its contract is dead.

## Example: the Ctrl-C the mock ate

A terminal app must ignore Ctrl-C while a dialog is open. The new component test passes on its first run, before any fix. The harness's mock terminal consumed Ctrl-C itself, so the component never saw the key, and the wrong behavior ("the dialog closes on Ctrl-C") could never fail this test. Injecting the raw key event at the component boundary, where the real app delivers it, made the test fail against the old code and pass after the fix.

IF you are reviewing someone else's tests against this principle, or you can't yet name the assertion or probe that would make your test fail for the wrong behavior you named, load `references/example_scenarios.md` (scenarios, simplest first: the test that slept; the rejection nobody tested; the formatter text; the red that wasn't; setup-red, green, break, restore; the tax helper on both sides; per-pane order versus global order; the wrong first responder; the expectation that moved with the code; the field the schema didn't know; the suite that ran everything through the browser; the run that never reached the boundary; the reset link that worked twice) and return the scenario that bears on your case with the assertion or probe its move gives your test, or that none matches, with the assertion or probe still to be found named as the open question.

## When it doesn't apply

A renamed constant or a formatting change needs no new scenario. A behavior already pinned by an honest test at the right seam doesn't need a second one. Throwaway exploration before an option is chosen doesn't need tests yet. And when a type or a lint rule can make the wrong behavior impossible, use it instead of a test that catches it ([types are communication](../principle-types-are-communication/SKILL.md)).

## Signs you skipped it

- A regression test that is green while the known defect is still present, because the harness handles the input before the subject sees it.
- Assertions only on `toHaveBeenCalled`, `toBeDefined`, or call order, with no observed result.
- An expected value computed by the code under test.
- A mock standing in for the very interaction the test is named after.
- A cross-boundary claim proven only by unit tests, or every edge case repeated end to end.
- A red reported when discovery found no target test, or setup failed before the scenario reached the subject.
- A test that fails on the bug but can't pass on a correct fix, because it deadlocks or waits on a step the fix removes.
- Only positive cases for a feature that is supposed to reject things.
- A test that sleeps before checking a background result instead of waiting for its completion signal.
- A generated or stateful test cited for a case its run never reached.
- An expectation changed only because a test went red, with no change to the contract and no evidence it had misread the contract.

When you judge whether the feature works through its real entry point, drive it there and look where the user would ([prove it works](../principle-prove-it-works/SKILL.md)); one automated real-path test can serve both. When you judge whether a passing run supports the conclusion drawn from it, match the run to that claim and its version ([verify before accepting](../principle-verify-before-accepting/SKILL.md)).
