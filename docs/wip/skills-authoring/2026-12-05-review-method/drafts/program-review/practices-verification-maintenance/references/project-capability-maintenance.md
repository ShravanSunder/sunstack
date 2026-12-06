# Project Capability Maintenance

This reference owns upkeep of an existing project verification skill once the audit has said what is stale: deciding which side moved, planning the live coverage and sorting out what fails.

Expected inputs: the canonical skill path, the journeys in the assigned coverage, the audit's findings for this skill at the commit you read, the source map from `practices-how`, the adopted sources and the paths you may write.

Return: drift for each journey with the side that moved and its anchors, each open source check with the prerequisite that stopped it, the corrections made, the journeys the live pass must drive and how, and at step 5 each failure's cause.

## Edit scope

Edit only the skill's canonical directory (its `SKILL.md` and journey files), its Claude link and its journeys' scripts. When the app no longer does what the skill describes, either the skill drifted and you correct it, or the product regressed and you report it. The adopted source decides which.

## Read the whole skill

Read `SKILL.md`, the journey index, and every journey file in scope with the script it names, so you correct only what you have read. Correct the index entries the audit's findings name, and any duplicate entry you meet while reading. Keep this pass light, because the index is the only inventory.

## From the audit's findings to drift

The audit compared the skill with the code at the target commit, for the journeys in scope, and its findings are the list of what is stale. Don't compare the skill with the code again; open the two anchors behind each finding before you act on it.

Two outcomes look alike and aren't. A journey the audit checked and found clean needs no second source check. A journey it did not examine, or whose deciding evidence it returned as not read or not checkable by reading, is not clean: its source check stays open. Return it to the main path as an open check, with the prerequisite that stopped it and whether that prerequisite has since changed; the main path decides any second call to the audit. Don't fill it with a comparison of your own. A working-tree-only edit step 1 named is outside what the audit read, and so is every journey it bears on.

For each finding on a journey in coverage, measure it against the adopted source and ask which side matches the adopted outcome. Source that carries out an adopted change means the skill went stale. Source that contradicts the adopted outcome is a candidate regression for the live pass to confirm. A finding the audit sent to an owner to decide stays with that owner. An entry point the audit lists as uncovered gets a journey when the request covers it, and is otherwise reported as a candidate journey.

Then, for each journey in coverage, use the `practices-how` map to write one recipe for driving it live. Keep this pass read-only, with no driving and no edits. When it is done, you carry on yourself into the corrections and the live pass.

## Reconcile

- Check that every journey in coverage has its drift decided, a checked-and-clean result from the audit, or an open source check returned as a gap; and its live recipe.
- Where recipes overlap, combine them so several journeys run from one app state. Keep the number of states as small as practical, so the live pass doesn't relaunch for each journey.

## Live pass

The live pass runs through `practices-verification` at step 4 and uses the launch model the project skill defines. A server or a UI gets one long-lived instance that the drives use in turn, and a short-lived CLI gets a new isolated session for every drive. One agent does all the driving. Hold these for the whole pass, whatever fails:

1. Run the health check before the first drive, on each fresh session and after any failed drive. When a failure doesn't show in the health check, as with a stuck UI whose process stays healthy, relaunch or restore a known state before the next drive.
2. Every cleanup leaves the evidence gathered so far intact. Open it at its named location to confirm.
3. Remove what a drive started once nothing needs it. Clean up after every failed attempt, including one whose session is stuck, has exited or is shared. On a shared instance, remove what the attempt left and keep the instance running.

When the health check fails because the skill drifted, the failure counts as drift. Correct the skill within the edit scope, restart only what the correction invalidated and retry once; if the retry fails too, the pass is `blocked`. Call a journey unreachable only when you can name the specific prerequisite that stops it, such as auth, an entitlement, an OS or external state, along with the route you tried. A prerequisite the skill doesn't mention is drift in the skill. Leave the final teardown until every drive in the run is done, including the drives that re-check corrections.

## Triage

| What the evidence shows | Cause | What to do |
| --- | --- | --- |
| The skill's account of the user path is wrong or missing, and the adopted source agrees with the app | drift in the skill | Correct the skill and drive it again |
| The behavior works, but the script or recipe can't drive it | driver gap | Repair within the named script paths, run the script alone, then drive again |
| The app breaks an adopted outcome | product regression | Keep the journey and report the regression with its evidence |
| The adopted source is silent, disputed or contradicted by another adopted source | unsettled expectation | Return it to whoever owns that expectation |
| A prerequisite you can't reach blocks the journey | unreachable | Report the prerequisite and the route tried |
| The evidence shows none of these | unknown | Return the observation and the missing evidence that would decide it |

A repaired script follows the script rules in the layout reference.

## Outcomes

- `clean`: every journey in coverage was checked and found clean by the audit, or its drift was decided, and has a live observation or applicable reuse, and nothing needed changing. A journey with an open source check is not `clean`. `clean` covers the journeys in coverage and nothing wider: a skill-wide claim the audit returned as not checked because it needs a journey outside coverage is reported beside the outcome as outside this run's scope, and neither makes the run `clean` for that claim nor `blocked`. Nothing to commit.
- An upkeep that ends with open checks on journeys in coverage and no correction is `blocked`, with each open check and its prerequisite.
- `changed`: corrections were made, and each was driven again.
- `blocked`: coverage stopped short, or a correction couldn't be proven. Name exactly what stopped it.

Write short run notes in scratch or the task's existing evidence home, outside the skill: the outcome, the journeys covered, the drift you confirmed and any unreachable prerequisites.

## Example

The case is fictional. The audit reports that the `search` journey says pressing Enter submits a query, while the editor's key map at the same commit binds submission to Ctrl+Enter. Two readings fit that finding.

If release notes the owner adopted moved submission to Ctrl+Enter, the skill went stale. Correct the journey, cite those notes and drive it again.

If the adopted spec still says Enter submits, the app regressed. Keep the journey as written, drive it, report the regression with the transcript and mark the journey failed. Editing the journey to Ctrl+Enter because that works today would hide the regression from every later run.

## When to stop

Stop when each journey in coverage has its drift decided from the audit's findings, a checked-and-clean result, or an open source check returned as a gap, and either a live observation, an applicable reuse or a named gap; each failure has one cause from the triage table with its evidence, or is returned as unknown; each correction kept was driven again; the evidence is confirmed after the final teardown; and the outcome is `clean`, `changed` or `blocked`.
