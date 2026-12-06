# State-Machine Tests

This reference owns how to build a test that drives something stateful through sequences of operations a library chooses: what goes in the model, what a rule, a precondition and an invariant are, what the library decides for you, and the calls for it in Hegel. Where the expected answer comes from, walking short sequences and counting reach belong to the test principle's reference, and shaping draws belongs to `generated-tests.md`; the main path has loaded both. Expected inputs: the claim, its contract, and the boundary the test runs at. Return: the model and the contract lines it is written from; the rules, with the refusals among them; the invariants, and which run after every step; each transition the run must reach; and the boundary or boundaries it runs at.

## The code needs no state machine

A state-machine test models what a caller can observe. The code under test may be an explicit reducer. It may be four methods and a map, or a store behind a socket with no state type anywhere. The test is the same in each case: a small model of what the contract says a caller should see, with the real thing beside it. Don't copy the production structure into the model. A queue spread over three services is modeled as "requests pending, requests answered, requests cancelled".

Write the contract as a table before the test: for each operation, the states it is accepted in and what follows, and that every other combination is refused and changes nothing. That table is where the model comes from.

## The four parts

- **State.** One value for each case, built fresh in the test body: the real thing, or a handle to it, and the model. The library resets nothing it didn't build.
- **Rules.** One for each operation a caller can perform, called through the public interface. A rule draws its arguments, applies the operation to the real thing, and checks what came back (the result, the refusal, the effect) against what the model says it should be. Then it updates the model.
- **Preconditions.** A rule may say there is nothing to act on now: no session exists to read. The library drops that step and picks another. A precondition is never a filter for calls the product must refuse. Starting a session that has completed is a rule's business: make the call, and assert the refusal and that nothing changed. Those calls are where defects are usually found.
- **Invariants.** What must hold whatever happened: the real thing's observable state equals the model's; no cancelled session has work running.

Three facts about how a library runs these change what you write:

- **A dropped step is not undone.** Whatever a rule did before its precondition failed has happened. Check the precondition, and make every draw that can fail, before touching the model or the real thing.
- **Invariants are sampled unless you say otherwise.** Hegel checks each one on the first and the last state, and between steps only now and then. Mark an invariant that must see every intermediate state to run after every step.
- **A case may leave a rule out.** The library chooses which rules a case uses and how often, and a weight is a hint. A rare transition can go unvisited through a whole run that passes. Count each transition the claim names after its assertion, and fail the test at zero.

## What you no longer write

The library chooses the rules, their order and their arguments. When a case fails it removes steps and simplifies arguments until a short sequence still fails. A loop that draws a list of operations and walks it rebuilds that by hand, without the shrinking.

A history the claim depends on, such as a reply lost and then retried, is still pinned, or built as one rule that performs the whole history. No budget guarantees the library assembles it.

A shrunk failure reads as a short list of steps. Keep it as a pinned case with a name.

## One machine, several boundaries

The model, the rules and the invariants describe the contract, and the contract is the same at every boundary. Put the real calls behind a small adapter. Then the same machine runs in process, where it is cheap and takes thousands of steps, and against the real service, with fewer steps in the slow lane. Each run shows its own boundary: a green in-process run says nothing about the socket. At a real boundary every case still starts fresh, with a new instance, a reset store, or a new namespace on a shared service.

A machine is a poor tool for one exact interleaving. A library that runs rules on several threads does not control the scheduler. Place a decisive interleaving with a step the test holds.

## A machine that ran

A session manager has create, start, finish and cancel; completed and cancelled are final. The test draws from four identifiers, so that operations land on sessions that exist. Each rule compares "was it accepted" with the table and counts the outcome. One invariant, checked after every step, compares every session's status with the model.

On correct code, 200 cases of 30 steps passed and reached all twenty pairs of operation and state. Cancelling a completed session was reached 14 times, and creating a session that already exists 1,076 times. Without the counts nobody would know the rare pair was reached at all. With a defect planted, so that a completed session could be started again, the run failed and reported four steps: create, start, finish, start.

## Hegel's calls

Use the repository's property library, and its own documentation for the calls. Where that library is Hegel, these are the names, read in its Rust crate at 0.52.6 and its TypeScript package at 0.4.10. Check them against the version the repository pins.

| | Rust | TypeScript |
| --- | --- | --- |
| Declare | `#[hegel::state_machine]` on the `impl` of the test's own state struct | a `hegel.stateful.StateMachine<State>` object: `{ rules, invariants }` |
| A rule | `#[rule] fn name(&mut self, tc: TestCase)`, drawing with `tc.draw(...)` and returning nothing | `name: (tc, state) => { ... }`, drawing with `tc.draw(...)` |
| Nothing to act on | `tc.assume(condition)`, first in the rule | `tc.assume(condition)`, first in the rule |
| A value an earlier rule made | `hegel::stateful::pool(&tc)`, or a small range of identifiers | `new hegel.stateful.Pool(tc)`, or a small range of identifiers |
| An invariant | `#[invariant]` is sampled; `#[invariant(always_run)]` runs after every step | a function is sampled; `{ check, alwaysCheck: true }` runs after every step |
| Run | `hegel::stateful::machine(state).steps(n).run(tc)` inside `#[hegel::test]` | `hegel.stateful.run(tc, machine, state, { stepCount: n })` inside `hegel.test` |
| Steps and cases | 50 steps unless set; cases with `#[hegel::test(test_cases = n)]` | 50 steps unless set; cases with `{ testCases: n }` in the test's settings |
| A real asynchronous service | rules are synchronous, so the state owns a runtime and blocks on it | `await hegel.stateful.runAsync(...)` inside `hegel.testAsync`, which awaits each rule |
| Rules on several threads | `#[hegel::concurrent_state_machine]` with `.run_concurrent(tc)`; invariants run between rounds, never between two threads' actions | its stateful module has none |
| Run a failure again | paste the printed `#[hegel::reproduce_failure("...")]` below `#[hegel::test]` | set `seed` in the test's settings; the report lists each step and its draws |

## When to stop

Stop when the model is written from the contract's table; each operation a caller can perform is a rule, the refused calls included; each precondition comes before any change; the invariants that must see every step are marked; each transition the claim names is counted after its assertion and fails the test at zero; and each boundary the machine runs at is named with its lane.
