---
name: practices-testing
description: "Use when deciding which tests a change needs, where a test belongs, or whether to add, combine or delete one, and when a test is flaky or slow. Not for observing a delivery on its target (practices-verification)."
---

# Practices: Testing

A test is a standing cost that pays back in one way: it fails when a behavior someone depends on breaks. So each behavior gets one **owning test**, at the outermost boundary that still runs fast and gives the same answer every time, and every further test of that behavior has to name a failure the owner can't show. Ask of any test, new or old: what defect would escape if it weren't there? When the answer is "none", the test is only cost.

The automated suite and verification do different jobs. The suite is the author's lasting guard: tests written with the change and run on every commit, so a behavior can't regress unnoticed. Verification is an independent look at the delivered build on its real target, judged against what was agreed; it is made for each delivery and belongs to `practices-verification`. A passing suite is evidence about the code at the boundaries its tests chose. It says nothing yet about the delivery.

You work under your assignment and its permissions. The expected behavior comes from the governing design, plan or contract; a missing or wrong expectation goes back to whoever owns it.

## Workflow

1. **List the behaviors this change makes or alters.** Take them from the governing design or plan. Where it names the checks that decide its rules, those are the agreed places to test, and a new one goes back to the plan's owner before you build on it. Completion: each behavior is written down with its source, and a behavior with no source is returned as a question.

2. **Find each behavior's owning test before writing one.** Search the existing tests by the behavior's entry point, its error and its stored effect, and extend an existing owner instead of adding a neighbour. Decide that no test is needed when a type or the compiler already rejects the wrong behavior, when the change is presentation only (wording, layout or styling that no contract fixes), or when the test would only copy a configuration value. Completion: each behavior has an existing owner, a new owner to write, or no test with which of those three reasons.

3. **Choose the kind for each new owner.** MUST load `references/choosing-the-test.md` and return, for each behavior, the kind of test (a real-path test through the entry point, a generated test against an independent expected answer, a comparison of old and new, a focused unit test, or a pinned example) and the claim that selects it. Then MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return, for each new test, the wrong behavior it must catch, the boundary that keeps that behavior real, where its expected answer comes from and the cases it pins. IF the kind is a generated test, load `references/generated-tests.md` (the repository's property-testing library and its own skill; kinds of rule; making an unreached outcome fail the test; case counts by lane; a non-deterministic component in the loop; how to review one) and return the rule, the outcomes the run must reach and how a missing one fails the test. Completion: every new test names its kind, the wrong behavior it catches and the source of its expected answer.

4. **File it where its cost belongs.** A unit test is pure and in memory. A test that starts a process, touches the filesystem, opens a socket or waits on real time is an integration test whatever its file is called: it lives where the repository keeps integration tests and runs in that lane. A long generated run or a slow journey belongs to the repository's slow lane, with a short deterministic part of it in the fast one. Use the repository's own layout, commands and lanes, and say so when it defines none. Completion: each test's file, lane and command are named.

5. **Subtract.** For each test you add or strengthen, look for the tests it makes redundant: the same behavior proven again at another layer, on another host or adapter with nothing specific to that host in it, or through a private helper. Keep a second test only for a failure you can name that the owner can't show, such as routing, lifecycle or one host's storage. Carry a redundant test's unique cases into the owner, show the owner failing for the wrong behavior the old test caught, then remove the old test. "It looks like a duplicate" is a reason to look, never a reason to delete. IF the redundancy reaches beyond the tests this change touches, leave those tests alone and return them as a candidate for `audit-tests`. Completion: each merged or removed test names its surviving owner and the run in which that owner caught its failure.

6. **Treat a flaky or slow test as a defect.** IF a test fails only some of the time, name what it asserts on that the runtime doesn't guarantee (ordering, time, shared state or an outside dependency) and fix the guarantee or the assertion. Add no sleep, retry or skip: each one hides the defect and teaches the next run to ignore a red. When the cause can't be found inside the assignment, remove the test and write down what it claimed and why it went, so the gap stays visible. IF a test is slow enough that people stop running it, give its behavior a cheaper owner or move it to the lane its cost belongs in. Completion: the unguaranteed thing is named with its fix, or the removal is recorded with its reason.

7. **Run what the merge check runs before handing back.** Run the fast lane and every suite the repository's own routing names for the files you changed. A change to a shared contract, schema, fixture or migration runs the suites of what depends on it, and never only its own package. Completion: each command is reported with its counts and exit code in the order it ran, and a suite you couldn't run is named with the reason.

## Return

Return each behavior with its owning test and kind; the tests added, strengthened, merged and removed, with the reason for each; where each lives and which lane runs it; the runs and their results; and what stays untested, with the reason.

## Completion

Not done while a new test names no wrong behavior that it alone catches, a test sits beside an existing owner with no named failure the owner can't show, a test was removed before its surviving owner was shown to catch its failure, a flaky test was silenced, or a suite the change can break was neither run nor reported.
