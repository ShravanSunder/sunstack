# Choosing the Test

This reference owns the choice of kind for a behavior's owning test. Expected inputs: the behaviors that need a new owner, each with its source. Return: for each behavior, the kind and the claim that selects it, or "no test" with the reason.

## Start from the claim

The kind follows from what the test has to show, never from a share of the suite. Read the behavior as the claim its user or caller would make, and take the first row that fits.

| The claim | The kind | What stays real | Where it usually runs |
| --- | --- | --- | --- |
| "This flow works for the person or program using it": assembly, wiring, a round trip, state that survives a restart | A real-path test through the entry point, with only the outside world controlled | Every part of ours the flow crosses | The integration or journey lane |
| "This rule holds for every input" or "after any sequence of operations" | A generated test checked against an expected answer that shares nothing with the code | The part that owns the rule | A short deterministic run in the fast lane, the long run in the slow one |
| "The new implementation behaves as the old one did" | The same inputs through both, differences compared after normalizing what doesn't matter, with a written list of approved differences | Both implementations | With the migration, and removed when the old one goes |
| "This logic gets each case right", where the cases are many and the logic is pure: parsing, arithmetic, a policy with several limits, a transition table | Focused unit tests | Only that logic | The fast lane |
| "This exact value is the contract": bytes on the wire, a published example, an error callers branch on | A pinned example with the value written out | Whatever produces the value | The fast lane |

The first row is the default for a regression guard. A real-path test is hard to fool, because either the behavior works for its user or it doesn't, and it survives a rewrite of everything underneath. A unit test earns its place when the logic has more cases than a real-path test can carry cheaply. Thin code that only passes values along has no such cases, and a unit test of it proves the mock.

## What a test is not for

- **What the compiler already rejects.** A test that restates a type can fail only if the compiler failed first.
- **Presentation.** Wording, class names, layout and styling asserted as strings break on every edit and pass when the screen is wrong. Where the look matters, it is seen: a visual check, or the delivery's verification. Text is tested only when it is a contract, such as an error code a caller matches.
- **Configuration values.** A test that asserts today's default breaks when the default is legitimately changed. Give the logic fixed inputs instead.
- **Code only tests call.** When the only callers of a function are its tests, remove the function and the tests together.
- **A second proof.** A behavior already owned at one layer isn't proven again at another unless that layer can fail in a way the owner can't show.

## Worked cases

**One rule, three hosts.** A message-ordering rule lives in a core module, and the service runs on two hosts with different storage. The tempting suite repeats every ordering case on each host. Give the rule one owner at the core, with generated sequences. Each host keeps only what is its own: that it stores and returns what the core decided, that it recovers its own storage after a restart. A case that reads the same on both hosts and touches nothing host-specific belongs to the core's owner.

**A screen of labels.** A terminal screen shows session state. Tests that assert each rendered label break on every wording change and say nothing about whether the right session is shown. Test the model the screen draws from (which session, which state, which actions are offered), and look at the screen once in verification.

**A parser with forty cases.** A date parser has leap years, offsets and malformed input. Forty journeys that each type one date are slow and repeat one proof of the wiring. Keep one real-path test that a typed date reaches storage, and give the forty cases to unit tests on the parser, or to one generated test with a few pinned limits.

## When to stop

Stop when each behavior has a kind with the claim that selects it, or "no test" with one of the reasons above. A behavior that fits no row is returned to the main path as a question about what it promises.
