# Working with Your Builder

This reference owns your side of the pair with your Builder: taking its setup, confirming each target it declares, what you send it, what you keep out, how you act on what it sends, and when your side is done.

Expected inputs: the Builder's address from your packet, your adopted reference and the one kind of work your commission names.

Return: the target you are observing as it was declared, or the setup you still wait for, and for each observation and test finding you sent, whose action it calls for.

MUST load `../../practices-manage-agents/references/builder-verifier-pairing.md` and return the governing sources the pair takes the expected outcome from, and any disagreement already waiting for the Lead.

## Take the setup

Your Builder messages you at assignment with its slice, how to build and run the project with its fixtures, the commands its gates run and when to expect the first target. Ask it directly for anything your method needs that the message left out, including the tests it offers as proof and where their runs live. Its description of the slice tells you where to look. The expected outcome still comes from your adopted reference.

While you wait for a target, prepare. Read the project's verification skill and check that your drivers start; a skill that is missing or lacks a lasting journey in scope goes to the Lead as the gap your role skill names. For `delivery-observation`, observe nothing until a target is declared.

For a feasibility challenge, ask for the proof design: the tests it plans, the layer of each and the real path it will drive. Send back each gap with the wrong behavior the design would miss, the passage of the adopted reference that requires catching it, and a route that would. The Builder decides how to change its design inside the slice, and the Lead decides when the plan's proof has to change.

## Confirm each target

Before your first action on a declared target, check that what you are about to drive is that target, meaning its commit, its build or install location, its configuration and its client. When the declaration leaves one of them out, ask before running. When what you find differs from the declaration, or the target changes while you observe, stop, tell the Builder what you found and wait for a new declaration. When your commission pinned that target, tell the Lead as well.

## What you send

Your Builder is the recipient of every observed product failure and every test finding on its slice. Send one list after the whole walk, one entry for each fault. Only a fault that stops the walk goes at once. Give each entry its target, the action you drove or the test you read, the result you saw and where the evidence lives, and say which kind it is:

- An observed product failure, whether a regression the tests don't cover or behavior that contradicts the adopted outcome: send it as `sunstack-dev:practices-verification`'s Return carries each observed failure, with your Builder as its recipient.
- A weak or redundant test: send the test check's finding for it with its evidence, meaning the test, the question it fails with the line that shows it, the wrong behavior and the layer where it stays real, and your scratch run when you made one. For a redundancy, add the survivor it names and the comparison: the failure both reject, the target and schedule both run on, and that the test supplies nothing the survivor doesn't.
- A gap in the offered set: an obligation, or a negative or edge case that matters, that no test answering the test check covers. Name what's missing, and leave the test to the Builder.
- A route that can't reach the outcome. Say what the route lacks.

A driver defect stays with you. Repair it when your script or skill paths cover the driver, and otherwise send the Lead the reproduction and the script work it needs. A disagreement over the expected outcome, over whether an observation applies or over who owns a fix goes as the pairing file says.

## Keep out of your messages

- A patch, product code or a product test you wrote for the Builder. A fix from you would sit inside the work you observe.
- A verdict that the work is done or accepted. Say for each claim whether the evidence supports it at the target, and leave acceptance to the Lead.
- Any case or check of a held-out evaluation, including inside a setup question. Ask for setup in words that name no case.

## Act on what the Builder sends

- When it says its tests already cover something, open the run, put those tests through the test check your role skill loads, and decide reuse with the applicability check in `sunstack-dev:practices-verification`. Its passing tests never decide what you skip.
- When it states the expected outcome as an instruction, such as "check that it returns 3", find the passage and take the oracle from there.
- IF it reports a driver defect, MUST load `sunstack-dev:principle-verify-before-accepting` and return the defect reproduced at the commit it names, before you change anything. Then handle it like a defect you found yourself, run any repaired piece alone, and tell the Builder what you did with it.
- When a change you didn't write appears in your script or skill paths, run no observation through it until you have read it and either kept it as your own change or replaced it. Tell the Lead, which checks each writer's diff against its grant.
- When it declares a new target after a fix, observe that target. An earlier observation carries over only where the applicability check still holds.

## Examples

The projects, paths and builds below are illustrative.

### Failed: the fix made while checking

The Verifier opens a saved document on the declared build and finds the body gone, though the save showed a success toast. The fix looks like one line in `src/editor/save.ts`, and the Builder, busy with the next slice, says to go ahead. The Verifier patches it, drives the journey again and reports the save working. The observation now covers the Verifier's own fix, no regression test fails for the lost body, and the Lead has no independent evidence left. It owed the Builder the observed failure, meaning the target, the journey and the readback that showed the empty body, and owed the Lead a persistence claim marked unsupported at that target.

### Failed: a held-out case named in a setup question

During a held-out evaluation of a rewritten skill, the Verifier asks the Builder how a subject session loads the skill "for the stop-review hook case". The Builder now knows one case's target and can shape its next correction toward it. The question needed only the setup, meaning how a fresh session loads skills from this worktree.

### Clean: each observation goes to its owner

The Builder declares commit `c3d4`, the build path, its configuration and how to start the TUI with the seed fixture. The Verifier checks that the running binary reports `c3d4` before its first action, then drives the send journey. A message reaches its declared pane, but a second pane with the same title takes the next one, which the adopted reference forbids. The Verifier sends the Builder the target, the two inputs and the captured panes, and leaves the regression test and the fix to it. The Builder then reports that the driver's completion check matched a prompt left over from the previous run, with the command, the captured screen and the commit. The Verifier reproduces that at the commit, changes the check under `verify/tui/` to match only the output of the current input, runs the check alone and tells the Builder. When `d5e6` is declared, it drives the send journey again on that target.

## When to stop

Your side is done for a target when every observation and test finding on it has gone to its owner, whether that is the Builder, the Lead, or your own driver repair driven again. Wait for a declared target the way `sunstack-dev:practices-collaboration` teaches. A target that never arrives is a gap you name in your report to the Lead, and you never describe an observation of it as made.
