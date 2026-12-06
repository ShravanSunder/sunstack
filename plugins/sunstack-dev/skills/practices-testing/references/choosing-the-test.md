# Choosing the Test

This reference owns three choices that together make a test, the choice between a state-machine test, a property and an example, and what a test is not for. Expected inputs: the behaviors that need a new or changed case, each with the wrong behavior, boundary and expected answer the test principle returned. Return: for each behavior, where its test runs, where its cases come from and what it is compared with, or "no test" with the reason.

The three choices are separate. A test through the real entry point can draw its cases from a generator and compare an old implementation with a new one, all at once. Make each choice by what the claim needs, never by a share of the suite.

## Where it runs

The test principle decides this: the cheapest boundary at which the wrong behavior is still real.

- A failure of wiring, assembly, a round trip or state across a restart is real only on the real path, so its test goes through the entry point with only the outside world controlled.
- A failure of logic (parsing, arithmetic, a policy with several limits, a transition table) is real in the logic alone, so its cases run there.
- A failure that needs a fault at one moment (a partition during delivery, a crash between a write and its acknowledgement, a reply that arrives after the caller gave up) is real only when the fault lands at that moment. Place it with something the test controls: a seam that holds a message or a step until the test releases it, or, when many schedules are to be explored, a simulated network and clock whose schedule comes from a seed, so that a failing schedule runs again. A real network and a sleep place it by luck. Keep real whatever owns the failure. A simulation shows how the parts behave under the faults it models, and nothing about the real transport, the operating system, or storage it doesn't model. When the claim is that committed data survives a crash, the storage stays real, or the claim comes back as a gap.
- A journey fitting a behavior is no reason to put every rule's cases in it. When a journey finds a defect, the fast regression goes beneath it.

Thin code that only passes values along has no logic cases, and a unit test of it proves the mock.

## Where its cases come from

Start from the rule. Ask two questions, in this order:

1. **Can earlier operations change what a caller observes from this behavior?** An explicit state machine, or methods over stored state: a session, a queue, a store, a cache whose freshness or eviction the contract promises. Then its owning test is a state-machine test, unless one of the complete answers below covers the whole claim: a model written from the contract, driven through sequences of operations a library draws. A memoized pure function, or a call that only passes values through, is not stateful in this sense, whatever it stores inside: test its rule.
2. **Otherwise, is it a rule over inputs?** Then its owning test is a property, unless one of the complete answers below covers the whole claim: the rule, stated on its accepting and refusing sides, checked over drawn inputs.

Three answers are complete without a generator, each in its own right and not as a fallback for a rule that could have been generated. Each is complete only when it covers the whole claim named for the behavior; what makes a case set complete is the claim, not the kind of case:

- **A space small enough to walk in full.** Every input, or every state and operation pair, fits inside the lane's time; the walk is the test, and you say what the space is and its bound. A walk of every state and operation pair covers a claim about those pairs, each transition with its refusal and effect. It does not cover a claim about longer histories those pairs can't show, such as "drained after full" or a retry after a restart: name the bound, and keep generated sequences for what lies beyond it.
- **One exact history the claim depends on.** A single required schedule or reproduction, pinned as a written case with what made it happen, when that one history is the whole claim. One refusal history doesn't stand for a lifecycle whose other orders the claim also covers.
- **One fixed fact the contract gives.** A published example or an exact wire value, complete for a claim about that value. It doesn't stand for a wider rule the same contract states, such as every frame its parser must accept; that rule still gets its property, with the published value pinned beside it.

A case added to an existing complete walk, such as a new row in a table that already covers every input, stays part of that walk: name the walk and its bound, and it is walked, not a pin.

A behavior is the test principle's gap only when telling its named wrong behavior apart needs an expectation the contract doesn't give, such as a limit it never states: name that missing expectation and its owner. A value the contract fixes is not that gap; for a claim about that value it is the third complete answer above.

These questions choose the test for a behavior that needs a new owner, or has a rule and no test that states it; a new operation, or a behavior the existing examples don't state, is one of those. A new operation inside a lifecycle that an existing state-machine test already owns at the same boundary is not: it is a new rule in that machine, with its refusals and transitions. They are no duty to convert an existing example test whenever you touch it: a named case added to an existing example owner of that behavior is a pin, and extending that owner is still step 2's rule. Existing examples leave only by step 5's redundant route, once a property or a model has been added and shown to catch what they caught.

Then combine these as the claim needs:

- **Generated:** a library draws inputs or sequences. It is the first reach for "every input" and "any sequence of operations".
- **Pinned:** written cases that run every time, beside the generated ones. They are still required for exact limits, known regressions and the histories the claim is about. Generation explores around the pinned cases and never replaces them.
- **Walked:** every member of a space small enough to finish inside the lane's time. Say what the space is and where the walk stops.

## What it is compared with

- **A value from the contract:** bytes on the wire, a published example, an error callers branch on, a row of a decision table.
- **A small model:** something obvious and slow, kept apart from the code, given the same operations.
- **A relation the contract states:** encode then decode gives the input back; doing it twice equals doing it once; splitting a stream differently decodes the same messages. The relation comes from the contract, so comparing two outputs of the code is sound here. It shows the relation and nothing more: two halves that agree on the wrong answer pass it. Where the contract also fixes a value, such as a byte layout or a published example, check that value as well.
- **The previous implementation:** the same inputs through old and new, differences compared after normalizing what doesn't matter, with a written list of approved differences. Agreement shows the new one is compatible. It doesn't show either is correct.

An expected answer computed by the very code path whose defect the test must catch is none of these.

## What a test is not for

- **What the compiler already rejects.** A test that restates a type can fail only if the compiler failed first.
- **Presentation.** Wording, class names, layout and styling asserted as strings break on every edit and pass when the screen is wrong. Where the look matters, look at it. Text is tested only when it is a contract, such as an error code a caller matches.
- **Configuration values.** A test that asserts today's default breaks when the default is legitimately changed. Give the logic fixed inputs.
- **Code only tests call.** A function whose only callers in the repository are its tests is a candidate to retire with them. Check first that nothing outside the repository calls it and no published contract names it, and cite what ends it; a library's exported entry point can have every real caller elsewhere.

## Worked cases

**A store migration.** A message store moves to a new storage engine and must behave as before across restarts. Where: the real store, because restart behavior is real nowhere else. Cases: generated sequences of send, acknowledge, crash and restart, with the one history that once lost a message pinned. Compared with: the old engine on the same sequences, with the approved differences listed, and a small model for "an acknowledged message is never lost", because old and new agreeing would not catch a defect they share.

**One rule, two hosts.** An ordering rule lives in a core module, and the service runs on two hosts with different storage. The rule's cases run once, at the core. Each host keeps what is its own: that it stores what the core decided, and that it recovers its own storage. A shared suite run against both real hosts is one owner run twice, and it earns that when host differences can break it. A case copied into each host's folder that touches nothing host-specific is a second proof.

**A parser with forty cases.** A date parser has leap years, offsets and malformed input. One real-path test shows a typed date reaches storage. The forty cases run on the parser, pinned at the limits and generated between them. Moving them into the journey would make forty slow tests of one piece of wiring.

**Six examples of one rule.** A basket discount has six example tests: 0, 1, 99 and 100 items, an empty basket, and a refused negative quantity. Said as a rule (the discount applies from 100 items on and never below, and a negative quantity is refused), it becomes one property that draws baskets whose sizes cross 100 and quantities that go below zero, with exactly 99 and exactly 100 pinned beside it. The other four examples now add nothing the property lacks. Each leaves by step 5's redundant route, once the property is shown to fail for the wrong behavior that example caught, such as the limit moved to 101 or a negative quantity accepted.

**A screen of labels.** A terminal screen shows session state. Test the model the screen draws from (which session, which state, which actions are offered) and look at the screen once in verification.

## When to stop

Stop when each behavior has its three choices with the claim behind each, or "no test" with one of the reasons above, and each behavior tested without a generator says which it is: a pin added to an existing example owner, naming that owner; a case added to an existing complete walk, naming the walk and its bound; or a first owner that is one of the three complete answers, naming which and the whole claim it covers. A behavior that fits nothing here goes back to the main path as a question about what it promises.
