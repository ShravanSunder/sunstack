# Write Tests That Can Fail: oracles and generated cases

This reference owns the depth for a claim about sequences, state, or two parts working together over time: what can serve as the expected answer, how to keep it apart from the code, which sequences to walk and which to generate, how to show the run reached the case, and how to test a history that crosses two parts. Where the test runs was settled by the second hard call; start from that boundary.

Expected inputs: the claim, its governing source, and the boundary the test runs at. Return: the oracle and why it is independent; the pinned cases; the walked domain with its bound, or why nothing is walked; and the reach each named case must show, with the source it is needed from or that any source will do.

## What can be the oracle

A walked or generated run needs an expected answer at every step it takes, and one literal written ahead can't supply that. A pinned history can carry its own expected steps, written from the contract. For the rest, three sources stay independent of the code:

- **A naive model.** The same rule written so plainly that it is obviously right, at any cost in speed: a list scanned from the front where the code keeps an index, or a plain map of key to value where the code keeps a log and a cache. It answers each operation, and the test compares.
- **A reference.** The implementation being replaced, or another system that already meets the contract, given the same operations.
- **A table from the contract.** For each state and event: the next state, the effect and the refusal, written from the specification.

Three sources are not independent:

- an answer computed by the code path whose defect the test must catch, such as a model that imports the code's own comparison function;
- the tested code's own state read back, such as a store's `get` checked against that store's internal map;
- a snapshot of the code's output that nobody checked against the contract.

A relation between two outputs of the code is a sound oracle when the contract states it: encoding then decoding gives the value back; applying a command twice leaves what applying it once left; feeding the input in two pieces gives what one piece gives. A relation can't see an error both outputs share, such as an encoder and a decoder that agree on the wrong byte order, so keep one pinned literal beside it.

Agreement with the previous implementation shows compatibility, not correctness: it carries the old defects forward as expectations. Use it when you replace something, with a written list of the differences that are intended, and judge the rule itself against a model or the contract.

- **Not enough alone:** a ledger test replays generated transfers and asserts that `ledger.balance(a)` equals the sum of `ledger.entries(a)`. Where the contract states that relation, the check is sound for it, and it catches a balance that drifts from its entries. It can't show that a transfer moved the money: both sides read the ledger's own entries, so a transfer that never wrote its debit passes.
- **Enough for the transfer rule:** the test keeps a plain map of account to balance, applies each transfer to it by the rule in the specification (refuse an overdraft, move the amount), and compares the balance, the refusal and the emitted event after every step. The relation check can stay beside it.

## Keep the model apart from the code

The model imports nothing from the code under test. Attach it through one adapter, which turns a model operation into a real call and the observed result back into the model's terms. A rewrite that keeps the behavior then changes the adapter and never the model. The model changes when the contract changes, and it is changed from the contract. A model edited to match what the new code does was describing the implementation.

Compare strictly. The model refuses exactly what the contract refuses: where the contract makes an insert into a present key an error, the model refuses it and doesn't overwrite; where the contract allows the overwrite, so does the model. Compare the refusal and the effect of each step (the error returned, the message sent) as well as the state it lands in. Two implementations can reach the same state while one of them sent the wrong message on the way.

## Walk the short sequences, generate the long ones

Many defects in stateful code show within two or three operations, given the right start. So pick several starting states (empty, one item, full, part-way through recovery) and walk every sequence of operations up to the length that fits the time the lane allows. State the bound in numbers: "every sequence of exactly three operations from four starting states, 4 × 6³ = 864 runs, asserting after each step, so the one-step and two-step histories are checked on the way". Past the bound, generate longer sequences and let the library shrink a failure. A shrunk failure becomes a pinned case with a name.

## Reach

A walked or generated run earns credit for a case only when it ran that case. For each case the claim names ("refused when full", "retry after a lost reply", "restart between a write and its acknowledgement"), count it right after the assertion that judges it. A case that names a history counts only when that history happened in one run: "drained after full" counts a drain only for a queue that the same sequence filled. Count apart the attempts that were rejected before the step that matters, and the ones that were skipped: ten thousand attempts of which 9,990 failed validation exercised validation. Report the counts with the result by source, pinned, walked and generated each apart, and say for each case which source the claim needs it from, or that any will do. The test fails when a case has a count of zero from the source its claim needs, or, where any will do, from every source. A pinned run never makes up for a generated count of zero, and a complete walk that runs and judges the case is credited as walked reach, never relabelled as generated.

- **Bad:** a campaign reports five thousand passing sequences for a queue's "full, then drained" rule. The generator's sizes stop below the queue's capacity, so no sequence ever filled it.
- **Good:** the test counts "reached full" after asserting the refusal. It counts "drained after full" only in a sequence that reached full earlier, after asserting the order of what came out. The claim needs generated reach for both. The report reads "full: 212 generated, 1 pinned; drained after full: 187 generated, 1 pinned", and a generated count of zero fails the test whatever the pinned count is.

## A history across two parts

Each part's own tests pass with the other part behaving as its author imagined. What only the two together show is the history between them: a reply that arrives after the caller gave up, a failure followed by a late success, a restart between a write and its acknowledgement, the same message delivered twice. Write the history down as steps and drive it with controlled time and a seam that can hold a message: hold the reply past the caller's timeout, release it, and assert what each part then believes. A real sleep makes the order a matter of luck.

- **Bad:** the client's test mocks the server as "returns success or times out", and the server's test never sees a retry. The double charge on "timeout, retry, then the first reply arrives" exists in neither test.
- **Good:** one test runs the real client and the real server over an in-process transport that can hold a reply. Send; hold the reply past the timeout; let the client retry; release both replies; assert one charge, and that the client reports success once.

## Recovery

"It eventually recovers" can't fail, because a failing run has only not waited long enough. State what recovery assumes and what it promises: once the fault has cleared and the part gets a chance to run (the peer is reachable again, one more tick of the scheduler), the result arrives within a stated number of steps or a stated span of controlled time. The test clears the fault, advances the controlled clock by that bound, and asserts. Where the contract promises nothing while the fault lasts, assert nothing about that stretch.

## When to stop

Stop when the oracle is named with the reason it is independent of the code; each pinned case is written; the walked domain has its bound, or you have said why nothing is walked; and each case the claim names has the reach it must show, counted after its assertion.
