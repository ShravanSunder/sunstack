# Mutation Result Reading

This reference owns what a mutation result shows and what it doesn't. A mutation tool changes the code in one small way, runs tests, and records whether any failed; each change is a **mutant**. Two readers use it: someone who has just made a run on their own change, and someone assessing a suite who changes nothing. Expected inputs: a mutation result, the code and tests it covers, and where it came from. Return: each mutant in scope that no test caught, with one of the four classes below and what shows it; and what the result doesn't cover.

## Is this result about this code?

A result describes one tree, one selection of tests and one configuration. Before reading it, settle three things:

- **The tree.** A result you just made on your own working copy is about that copy. A report someone kept is about the commit it names; compare that commit, and any local changes, with the code in front of you. A report from another commit is a lead to follow, cited as that, and never a finding about this one.
- **The tests.** Which tests ran against each mutant: all of them, or a selection? A mutant that passed a selection says nothing about the tests left out.
- **The tool's words.** Read how this tool names its outcomes in its own documentation, and whether it tells "every test that ran this code passed" apart from "no test ran this code". Tools differ, and the difference decides the class below.

Say what you can't settle. A result of unknown origin is not evidence.

## What each outcome shows

- **Caught:** some test failed with the mutant in place. That shows a test is sensitive to the change. It doesn't show that the test written for that behavior is the one that failed, or that it failed at its assertion.
- **Not caught, and tests ran the code:** every test that reached the mutant passed.
- **Not caught, and no test ran the code:** nothing was judged.
- **Did not build, or timed out:** nothing was learned about that mutant. A timeout is also a lead: a test may hang on wrong behavior where it should fail.
- **Not in the run:** code the run was not pointed at, or that the tool was told to skip, has no result. Read a result together with what it left out.

## Judge by what a caller would see

What makes a mutant matter is what a caller could observe, never which token changed. A limit moved by one is a change to a constant, and a customer at exactly the limit sees it. The same holds for the test that catches a mutant. One test fails because a caller would see something different: a refusal, an acceptance, a value the contract fixes. Another fails because it compares the code's constant with a copy of that constant. The second red shows the copy is in step, and nothing about behavior.

## One class for each mutant not caught

- **A wrong behavior nothing catches.** Tests ran the code, and a caller could observe the difference. Name the difference and the case that would show it.
- **Unobservable.** No caller could tell the two versions apart. Say what makes that so, against the contract. "It looks equivalent" is not that.
- **Not reached.** No test ran the code. This is a behavior without an owning test, or code nothing uses. It says nothing about how strong any existing test is.
- **Undecided.** Whether a caller could observe it can't be settled from what you have. Say what would settle it.

The share of mutants caught describes one run. It is never a target and never a gate on a change: tests that assert on everything the code happens to do raise the share and protect nothing a caller depends on.

## A reading, badly and well

- **Bad:** "Mutation score 91%, up from 84%." Nothing says which wrong behaviors still pass.
- **Bad:** "The nightly report lists three survivors in the retry module, so its tests are weak." The report is from last week's commit, and two of the three are in a function no test calls.
- **Good:** "The report was made at the audited commit with the full suite. Three mutants in the retry module were not caught. The cutoff's `<` became `<=`; the retry table's tests ran that line; and a request at exactly the cutoff would be retried where the contract refuses it. That is a wrong behavior nothing catches. The other two are in a function no test runs: not reached."

## When to stop

Stop when the result's tree, tests and outcome names are settled or named as unknown; each mutant in scope that wasn't caught has one class with what shows it; and what the result left out is stated.
