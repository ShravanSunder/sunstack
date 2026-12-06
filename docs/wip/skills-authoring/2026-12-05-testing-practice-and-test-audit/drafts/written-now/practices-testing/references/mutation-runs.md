# Mutation Runs

This reference owns what a mutation run is for and how to read one. A mutation tool makes the deliberate break the test principle asks for, mechanically and many times: it changes the code in one small way, runs the tests, and records whether any of them failed. Each change it makes is a **mutant**. Expected inputs: the code in scope (what this change touched, or what an audit examines) and the repository's mutation tool. Return: each mutant no test caught, with its decision; what the run covered and what it left out; or that no run was made, with the reason.

## The tool

Use the mutation tool the repository already has, and follow the repository's own instructions for it: the packages it allows, its timeouts and where its report goes. Where the repository has none, no run is owed, and choosing a tool is a question for whoever sets its standards.

Run it only in a form that leaves the checkout as it found it: on a copy of the tree, with its report written outside the tree or where the repository already ignores it. A mode that edits the working files while it runs is for a checkout nobody else is using, and never for one a run is measuring.

## What to break

A mutant is worth a test's attention when it changes what the code does and leaves what it declares alone: a deadline check dropped, a guard skipped, a limit moved by one, a refusal turned into an acceptance, a duplicate check left out. A mutant that changes only a stored literal, a schema or a constant is caught by any test that copies that literal, and its red shows nothing about behavior.

Scope the run to what it can finish. On a change, limit it to the code the change touched. A run over a whole package belongs to the slow lane.

## Reading the result

Tools name these differently; read the tool's own words for each.

- **Missed** (some tools say survived): every test passed with the code changed. Either this is a wrong implementation that no test catches, or no caller could observe the change. Read it before deciding which.
- **Caught:** some test failed. That shows a test is sensitive to the change. It doesn't show that the test written for that behavior is the one that failed, or that it failed at its assertion. For a guard this change added or altered, open the failure and judge it as you would any red.
- **Did not build, or timed out:** nothing was learned about that mutant. A timeout is also a lead: a test may hang on wrong behavior where it should fail.
- **Not run:** code the run was not pointed at, or that the tool could not change, has no result. Say what was left out.

## Deciding a missed mutant

Each missed mutant in scope gets one decision:

- **Strengthen the owner.** The mutant is a wrong behavior a caller could observe. Name it, and give the owning test the case that catches it; that case is designed and shown red like any other.
- **Leave it, as unobservable.** Say what makes the two versions indistinguishable to every caller. "It looks equivalent" is not that.
- **Return it as a gap.** The behavior is real, and no honest test for it fits inside the assignment.

A mark that makes the tool skip some code is a decision of the second kind, and its reason sits beside the mark. Never mark, exclude or narrow a run to make its report clean.

The share of mutants caught describes a run. It is never a target and never a gate on a change: tests that assert on everything the code happens to do raise the share and protect nothing a caller depends on.

## A result, badly and well

- **Bad:** "Mutation score 91%, up from 84%." Nothing says which wrong behaviors still pass.
- **Bad:** the three missed mutants in the retry module were marked to be skipped, and the nightly report is clean.
- **Good:** "Run on the two files this change touched, on a copy of the tree: 41 mutants, 37 caught, 1 did not build, 3 missed. Missed: the retry cutoff's `<` changed to `<=`, and no test sends a request at exactly the cutoff; that case is now pinned in the retry table and is red against the mutant. The other two change the value a logging call returns, which no caller reads; left as unobservable."

## When to stop

Stop when each missed mutant in scope has its decision, the run's scope and what it left out are stated, and nothing was marked, excluded or narrowed to change the result; or when no run was made and the reason is given.
