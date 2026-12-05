---
name: audit-tests
description: "Use when asked to audit, prune or slim a test suite, or to find duplicated, misplaced, brittle or slow tests in a repository or subsystem. Not for writing the tests a change needs (practices-testing)."
---

# Audit: Tests

An audit asks one question of every test in its scope: what defect would escape if this test were gone? Its result is a **contract map**: each behavior the code promises, the one test that owns it, and a decision with evidence for every other test. A smaller suite is never the goal. The goal is the same confidence, or more, for less upkeep, and a test count describes the outcome without ever setting a target.

The audit is read-only. It proposes batches; each batch is then made as ordinary work under `practices-testing`, by whoever is assigned it. You read and run under your grant, and a test that fails during the audit is evidence to report, never something to delete.

## Workflow

1. **Bound the audit and measure it.** Pick one production responsibility: a subsystem, a package or a boundary between two. Record the revision, any local changes, and a baseline run that separates tests that fail from tests you couldn't run. Measure with the repository's own tools and plain counting: test and support size beside product size, tests per package, wall time per lane, and how many tests filed as unit tests start a process, touch the filesystem, open a socket or wait on real time. Completion: scope, revision, baseline and each measurement with the command that produced it.

2. **Inventory every test and give each one behavior.** Include cases in shared suites and rows in parameter tables. Assign each test to the behavior it is about, whatever its file name says. Completion: no test in scope is unassigned, or the unexamined remainder is counted and named.

3. **Trace what each test can detect.** Read a candidate in full beside the production entry point it reaches, and write down what its assertions would actually catch, even when its name promises more. MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return, for each candidate, the wrong behavior that would turn it red, or that no wrong behavior can. IF a candidate looks like proof and may not be, load `references/false-confidence.md` (an expected value from the code under test; a harness doing the job; the wrong cause going red; a declaration posing as behavior; one proof repeated; a test keeping code alive; presentation as strings; a type restated) and return the pattern it matches, with the line that shows it, or none. Completion: each candidate has the failure it detects written beside it.

4. **Decide each test, with evidence.** Give every test one decision:
   - **Keep:** name the behavior it alone protects.
   - **Repair:** the behavior is worth protecting and the assertion is weak, misleading or at the wrong boundary.
   - **Combine:** name the destination test and the unique cases it must take first.
   - **Move:** the test is right and is filed or run in the wrong place.
   - **Remove:** name the stronger surviving proof, or show that no contract stands behind it.

   IF you are about to call a test redundant, MUST load `../principle-verify-before-accepting/SKILL.md` and return the surviving test, opened, and the wrong behavior both catch. Resemblance is a reason to look. Slowness is a reason to move. Neither is a reason to remove, and where evidence is missing the decision is an open question. Completion: every test in scope has a decision and its evidence, or is listed as open with what would decide it.

5. **Choose the surviving owners across the records.** Read the decisions together and look for whole repeated layers: the same cases once per host, per provider or per adapter, or a private helper tested apart from the path that uses it. Name the suite that owns each behavior, and for every other layer the failure it alone can show. A layer with no such failure is the batch to propose. Completion: each behavior has one owning suite, and each remaining layer names the failure that justifies it.

6. **Propose batches, smallest safe one first.** For each batch give the tests it touches, the unique cases to carry over, the check that will show nothing was lost (the surviving owner failing for the wrong behavior the old test caught), the suites to run, and the expected change in size and lane time. Where a finding is mechanical, such as a process-spawning test inside a unit module, name it as a candidate for a lint or path check; a paragraph asking people to remember is the weaker fix. Completion: each batch can be handed to someone who wasn't in the audit.

7. **Report.** State the scope and what was not examined, the measurements, the contract map, the decisions with their evidence, the batches in order, the valuable tests you are deliberately keeping, and every failing or unrunnable test from the baseline. Completion: a reader can find, for any test in scope, its behavior, its decision and the evidence.

## Return

Return the report from step 7 and where it is kept. Say plainly that nothing was changed.

## Completion

Not done while a test in scope has no decision or open question, a removal rests on resemblance or slowness alone, a failing test is proposed for removal to make a run green, the audit is called complete with unexamined tests in scope, or anything in the repository was edited.
