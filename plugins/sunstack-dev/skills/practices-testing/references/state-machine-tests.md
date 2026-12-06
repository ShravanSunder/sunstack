# State-Machine Tests

This reference owns a state-machine test for a behavior that earlier operations can change as a caller observes it, whether the code has an explicit state machine or is methods over stored state: a generated test that drives it through sequences of operations, whether the test is new or an existing one being extended. It covers what goes in the model, what a rule, a precondition and an invariant are, which runner to use, and the calls for it in Hegel. To extend an existing machine, such as with a new operation inside the lifecycle it owns, work from that machine and not from scratch: extend its model, and the rules, refusals, invariants and transition counts the change affects, from the contract; add each new transition to the machine's existing collector; keep the rules the change doesn't touch; and don't rebuild the model. Where the expected answer comes from, walking every short sequence and counting reach belong to the test principle's reference, and shaping the arguments a rule draws belongs to `generated-tests.md`; nothing here replaces a walk or a pinned case they call for. Expected inputs: the claim, its contract, the boundary the test runs at, and, for an extension, the existing machine. Return: the model and the contract lines it is written from; the rules, with the refusals among them; the invariants, and which run after every step; each transition the run must reach and from which source; and the boundary or boundaries it runs at. For an extension, return what the change added or altered in each of those, and that the rest of the machine stands.

## The code needs no state machine

A state-machine test models what a caller can observe. The code under test may be an explicit reducer. It may be four methods and a map, or a store behind a socket with no state type anywhere. The test is the same in each case: a small model of what the contract says a caller should see, with the real thing beside it. Don't copy the production structure into the model. A queue spread over three services is modeled as "requests pending, requests answered, requests cancelled".

Write the contract down before the test: for each operation, when it is accepted and what follows, when it is refused, and what a refusal leaves behind. Write what the contract says and nothing tidier. A condition may be a predicate over the state, such as a balance below a limit, and not one of a few named states. A repeated cancel may be accepted and change nothing. A refusal may leave an audit record. Assert "nothing changed" only where the contract promises it. That written contract is where the model comes from.

## The four parts

- **State.** One value for each case, built fresh in the test body: the real thing, or a handle to it, and the model. The library resets nothing it didn't build.
- **Rules.** One for each operation a caller can perform, called through the public interface. A rule draws its arguments, applies the operation to the real thing, and checks what came back and what it left (the result, the refusal, the effect, the state a caller can read) against what the model says. Then it updates the model.
- **Preconditions.** A rule may say there is nothing to act on now: no session exists to read, and the contract says nothing about the call. That step is skipped and never counted; what the runner does after a skip is the runner's own behavior. A precondition is never a filter for calls the product must refuse. Starting a session that has completed is a rule's business: make the call, and assert the refusal and what the contract says it leaves. Those calls are where defects are usually found.
- **Invariants.** What must hold whatever happened: the real thing's observable state equals the model's; no cancelled session has work running.

Where the contract depends on time and the clock can be controlled at the test's boundary, time is part of the model, and advancing the test-owned clock is a rule the runner draws and replays like any other; the run never waits on a real clock. Check the real thing before and after an expiry: the same read that served the entry before the bound refuses or misses it after. Where the claim depends on what owns the timing, keep that real.

A transition, here, is one operation from one state with the result the contract gives it. A refusal that leaves the state as it was is a transition, and so is an accepted call that changes nothing: "start on a completed session is refused and the session stays completed" is counted exactly as "start on a pending session runs it" is.

Count a transition only after the checks that judge it, the resulting state included. A count taken when the call was accepted credits a step whose effect was wrong.

The counts belong to the whole run, and the state belongs to one case. Each case builds a fresh real thing and a fresh model. The collector that holds the counts is made once, before the run, handed to every case, and read once, after the run has come back without a failure. A collector made inside a case would need every transition to turn up in that one case. One shared with another test borrows that test's visits. When a property fails, report that failure; the counts of a failed run include its shrinking and replays, and are not reach.

## Which runner

Use the library's own state-machine runner where it has one. Read what that runner does before relying on it: whether it draws each step with the state in hand or runs a list of commands generated up front, what it does with a step whose precondition fails, when it checks invariants, and how it shrinks. Hegel's draws each step with the state in hand, drops a step whose precondition fails, checks invariants between steps, and shrinks a failure by removing whole steps.

Where the library has none, draw a list of operations and apply them in a loop. Most libraries shrink such a list too. What you give up is drawing a step from the state the earlier steps produced, so each operation's precondition is checked as the loop reaches it, and an operation with nothing to act on is skipped and not counted. A call the contract refuses is not such an operation: it runs, and its refusal is checked. A list fixed before it runs gets no replacement for a skipped step, in a loop of your own or in a runner that generates its commands up front, so the count of a refusal the claim needs is the one to look at first.

Neither is the complete walk of every short sequence that the test principle asks for when the space is small; that walk stays. And neither replaces a pinned history. A history the claim depends on, such as a reply lost and then retried, runs every time as a written case. A rule that performs that whole history makes it likelier in generated runs and gets a generated count of its own; it is never the pin.

A shrunk failure reads as a short list of steps. Write it down as a pinned case with a name, together with what made it happen: the fixture, the clock, and any step the test held. The list of operations alone may not bring back a schedule, so call the case a reproduction only once you have seen it fail the same way.

## How Hegel runs a machine

Three facts change what you write. They are Hegel's; check each one in another library's documentation before relying on it.

- **A dropped step is not undone.** Whatever a rule did before its `assume` failed has happened. Check the precondition, and make every draw that can fail, before touching the model or the real thing. Taking a value out of a pool is such a change: the value stays out when the step is dropped afterwards. Where a later rule must come back to the same value, as a second start on a completed session does, draw it without removing it.
- **Invariants are sampled unless you say otherwise.** Each one is checked on the first and the last state, and between steps only now and then. Mark an invariant that must see every intermediate state to run after every step.
- **A case may leave a rule out.** Hegel chooses which rules a case uses and how often, and a weight is a hint. A rare transition can go unvisited through a whole run that passes. Count each transition the claim names, and fail the test at zero.

## One machine, several boundaries

Where the same contract holds at two boundaries, write the model, the rules and the invariants once and put the real calls behind a small adapter. The machine then runs in process, where it is cheap and takes thousands of steps, and against the real service, with fewer steps in the slow lane. Each run shows its own boundary: a green in-process run says nothing about the socket. Keep each boundary's counts apart, for the same reason: a refusal counted in process is not a refusal seen at the socket. What one boundary adds to the contract, such as what a transport owes on a dropped connection, is asserted at that boundary and kept out of the shared machine. At a real boundary every case still starts fresh, with a new instance, a reset store, or a new namespace on a shared service.

A machine is a poor tool for one exact interleaving. A runner that puts rules on several threads does not control the scheduler. Place a decisive interleaving with a step the test holds.

## A machine, and four runs of it

A session manager has create, start, finish and cancel; completed and cancelled are final, and its contract says a refused call leaves the session as it was. The test draws from four identifiers, so that operations land on sessions that exist. Each rule checks whether the call was accepted and what status it left, against the table, and only then counts that pair of operation and state, in one map made before the run and handed to every case. After the run, the test fails if any of the twenty pairs was never counted. Fifteen of the twenty are refusals.

- On correct code, with 200 cases of at most 30 steps, it passed. Every pair was counted; the rarest 7 times and the commonest 1,209.
- With a completed session made startable again, it failed and reported four steps: create, start, finish, start.
- With cancel accepted on a running session and the session left running, it failed and reported three steps: create, start, cancel. Checking only "was it accepted" would have passed this.
- With 2 cases instead of 200, the property held and the test still failed, on reach: six pairs were never counted.

## Hegel's calls

Use the library that `generated-tests.md` selects under "The library", and its own versioned documentation for its calls; this table chooses no library. Where that selection is Hegel, these are the names, read in its Rust crate at 0.52.6 and its TypeScript package at 0.4.10. Check them against the version the repository pins.

| | Rust | TypeScript |
| --- | --- | --- |
| Declare | `#[hegel::state_machine]` on the `impl` of the test's own state struct | a `hegel.stateful.StateMachine<State>` object: `{ rules, invariants }` |
| A rule | `#[rule] fn name(&mut self, tc: TestCase)`, drawing with `tc.draw(...)` and returning nothing | `name: (tc, state) => { ... }`, drawing with `tc.draw(...)`, which takes the generator alone |
| Nothing to act on | `tc.assume(condition)`, first in the rule | `tc.assume(condition)`, first in the rule |
| A value an earlier rule made | `hegel::stateful::pool(&tc)`, drawn with `values_reusable()` to leave it in or `values_consumed()` to take it out; or a small range of identifiers | `new hegel.stateful.Pool(tc)`, drawn with `valuesReusable()` or `valuesConsumed()`; or a small range of identifiers |
| An invariant | `#[invariant]` is sampled; `#[invariant(always_run)]` runs after every step | a function is sampled; `{ check, alwaysCheck: true }` runs after every step |
| Run | `hegel::stateful::machine(state).steps(n).run(tc)` in the property body: the function under `#[hegel::test]`, or the closure given to `hegel::Hegel::new` where counts are kept across the run | `hegel.stateful.run(tc, machine, state, { stepCount: n })` inside `hegel.test` |
| Counts across the run | `#[hegel::test]` leaves no place after the run. In a plain `#[test]`, make the counters first, run `hegel::Hegel::new(\|tc\| { ... }).settings(hegel::Settings::new().test_cases(n)).run()` with the machine run inside the closure, and assert on the counters after it | make the collector before `hegel.test(...)`, put it in each case's state, and check it after `hegel.test` returns, or after the awaited `hegel.testAsync` resolves |
| Steps and cases | at most 50 completed rules in a case unless set, or 50 rounds for a concurrent machine; cases with `#[hegel::test(test_cases = n)]` | at most 50 steps in a case unless set; cases with `{ testCases: n }` in the test's settings |
| A real asynchronous service | rules are synchronous. In the property body, in either form, the state owns one runtime for the case and blocks on it. Never do that inside a Tokio test: it nests runtimes | `await hegel.stateful.runAsync(...)` inside `hegel.testAsync`, which awaits each rule in turn |
| Rules on several threads | `#[hegel::concurrent_state_machine]` with `.run_concurrent(tc)`. One worker unless `max_concurrency` is raised; only rules in one group overlap; invariants run between rounds, never between two workers' actions. Say whether an overlap happened; the setting alone is not that | its stateful module has none |
| A failure, again | when the report prints a reproduce line, use the one it prints: `#[hegel::reproduce_failure("...")]` below `#[hegel::test]`, or `.reproduce_failure("...")` before `.run()` on a run built with `Hegel::new`. A reproduced failure is not a run of fresh cases, so its counts are not reach. `HEGEL_SEED` reruns the campaign, not the shrunk case | the report lists each step and its draws. `seed` in the settings reruns the campaign, not the shrunk case |

## When to stop

Stop when the model is written from the contract; each operation a caller can perform is a rule, the refused calls included, and so is advancing a controlled clock where the contract depends on time; each precondition comes before any change; the invariants that must see every step are marked; each transition the claim names, the refusals among them, is counted after the checks that judge it, in a collector that spans the run and is kept apart for each boundary, and fails the test at zero; a history the claim depends on is pinned; and each boundary the machine runs at is named with its lane. For an extension, stop when the existing model, and the rules, refusals, invariants and counts the change affects, are extended from the contract; each new transition, a refusal as much as a change of state, is counted in the machine's existing collector and fails the test at zero; the rules the change doesn't touch stand as they were; and the model was not rebuilt.
