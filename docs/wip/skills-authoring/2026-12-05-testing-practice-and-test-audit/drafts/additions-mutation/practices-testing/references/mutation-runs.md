# Mutation Runs

This reference owns making a mutation run on a change: when one is owed, what to settle before any run starts, and what to do with what it finds. A mutation tool repeats the deliberate break the test principle asks for, mechanically and many times. Expected inputs: the code this change touched, the tests that guard it, and the repository's instructions for its mutation tool. Return: the run's declared scope; each mutant no test caught, with its class and what was done about it; or that no run was made, with the reason.

## When a run is owed

A run is owed when the repository's instructions call for one on a change like this one, and only then. A tool that is merely installed, or that the repository runs on a schedule, asks nothing of a change. Where the instructions ask for proof that a guard can fail and their tool doesn't cover that code, the proof is the deliberate break the test principle already describes, made by hand on a copy of the tree.

A run your assignment asks for is not owed by the repository, and it is made the same way: everything from "Before it starts" on applies to it. Nothing here lets an agent start a run because the tool is there.

A change that edits only tests has a scope too: the production code those tests guard.

When no run is made, say why. Never report a share or a clean result for a run that didn't happen.

## Before it starts

Use the command the repository's instructions name, on the packages they allow, within the time they give. Then settle four things, from the tool's documentation and the repository's configuration:

- **Where it works.** On a disposable copy of the tree. That is what leaves your assigned checkout, and any tree a run is measuring, untouched. A mode that edits the working files is used only where your grant names that checkout for it.
- **What its tests can reach.** A copy of the source is not a copy of a database, a shared cache or a live service. Tests that write to shared state or reach a live target do so from the copy too. When you can't tell what the selected tests reach, that is unknown.
- **Where it writes.** Its report, and any cache it keeps. A cache from an earlier run is not a result of this one.
- **What can fail the run.** Whether the repository's configuration sets a threshold on the share caught.

If one of these is unknown, or unsafe under your grant, make no run and say which. Don't invent an option to move an output, and don't switch off a repository's threshold. A threshold that conflicts with this practice goes back, as a question, to whoever owns the repository's standards.

Declare the scope before the run starts, and report it with the result: which files, which packages, which tests, and under which features, targets and settings. Whoever reads the result later needs all of it to know what the result is about. Limiting a run to the code a change touched is scope. Narrowing it after a mutant survived is not.

## Reading and acting

MUST load `../../../shared-references/mutation-result-reading.md` and return each mutant in scope that no test caught, with its class and what shows it. Then, by class:

- **A wrong behavior nothing catches.** Give the owning test the case that shows it. That case is designed and seen to fail like any other: red against the mutant at the assertion you expect, and green once the mutant is removed. Then run again what step 7 ran, on the files as they now are.
- **Unobservable.** Leave it, with what makes it so.
- **Not reached.** No test in this run ran the code, and that is all the result shows. A line that no test ran is not yet a behavior that no test owns. Name the behavior the code serves, then search for its owning test as step 2 of the main path does, outside this run's selection and configuration too. Found: the result says nothing about that test; say so. Not found after that search: the behavior has no owning test, and it gets an owner or "no test" with its reason. Can't tell: return it as a gap. None of this calls for another run.
- **Undecided,** or real and beyond the assignment: return it as a gap.

A missed mutant stays in the result. A mark that makes the tool skip code changes what every later run counts. It needs its reason beside it and the say of whoever owns that code's standards, and it is never added to make a report clean.

## A run, badly and well

- **Bad:** the three missed mutants in the retry module were marked to be skipped, and the next report is clean.
- **Bad:** a missed mutant was answered with a new test that is red against the mutant, and the suites were not run again. The new test also fails on the real code.
- **Good:** "The repository's instructions ask for a mutation run on changes to retry guards. Scope, declared first: the two files this change touched and the full unit lane, under the default features, on the tool's copy of the tree; report and cache under the path the repository ignores; no threshold set. 41 mutants: 37 caught, 1 did not build, 3 not caught. The cutoff's `<` became `<=`, and no test sends a request at exactly the cutoff. That case is now pinned in the retry table, red against the mutant and green without it, and the unit and integration lanes were run again. The other two change a value a logging call returns, which no caller reads: left as unobservable."

## When to stop

Stop when the run's scope was declared before it started and is reported; each mutant not caught has its class and what was done; any test changed has its red, its green and the lanes run again; and nothing was marked, excluded or narrowed after the fact. Or stop when no run was made and the reason is given.
