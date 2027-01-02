---
name: practices-delegation
description: "Use when preparing a bounded agent handoff, launching or continuing that assignment, or collecting and checking the helper's result."
---

# Practices: Delegation

One accountable parent owns each result. Delegating hands a helper a bounded piece of your work, never your judgment about the whole: you choose what to hand off, give the helper what it needs, and check what comes back before you rely on it.

## Take the role, form and model from the host

Use the role, form and model already selected for this assignment. IF the selection is still needed and the host provides an agent-management practice, load it and return its selection or capability gap. It owns the selection. Without an agent-management practice, do not use the untitled host default. Report that no catalog applied, and report a capability gap if the host cannot meet those needs with a named catalog model.

Resolve an exact model id through the host's model map when the session instructions name one; otherwise use the id the host advertises for the current generation. Never pick an older generation or a `-fast` variant without the owner's say. Report an unavailable model or effort instead of substituting one.

## Bound the job

Hand off a piece that can be checked on its own. Name the highest level the helper closes before it hands back, and the check that ends it; when you can't name that check, cut the job smaller.

| Level | Made of | Ending check |
| --- | --- | --- |
| Project | milestones | the owner's definition of done |
| Milestone, such as one PR | tasks | the plan's proof, then review |
| Task | subtasks | the assigned acceptance check |
| Subtask | edits or prescribed commands | the expected result |

Keep tightly coupled edits with yourself. Independent pieces may run at the same time within host limits. IF two jobs change the same files, give each its own branch and its own working folder, load `../../shared-references/work-order.md`, and return who changes the shared part and who takes the other's change in; both go on. Two jobs that share something while it runs, such as one database, one device or one output file, need their own copy of it, or take turns with it; only the step that uses it waits.

## Brief the helper

When the host's workflow defines a call shape for its roles, send that shape. Otherwise the brief carries:

- the goal and what done means;
- the sources to read, by path or link;
- what it may write or run, and what stays out;
- isolation or ordering against other running jobs;
- when to stop and ask you, and where to report.

A brief points into its sources instead of retelling them. Every brief (or the governing role files when the host workflow uses a strict `{role, files}` call) instructs the helper to send an explicit completion message as its final step (never stopping silently) and to write bulky logs, diffs, or full open-point lists to a linked file so inline report truncation never hides caveats. A helper that finds a missing input returns it before doing work that depends on it.

## Launch, continue and wait

MUST load `references/execution-forms.md` and return the route, lifecycle and history boundary for this helper, with the identities you will keep. It owns the two forms (a native subagent, or a separate session through agent-router) and the provider guide for each host. If preflight called this practice to check a route, return the checked route or gap to preflight. IF about to launch dependent work with several helpers and their readiness is unchecked, load `../practices-preflight/SKILL.md` and return readiness or the exact gaps.

## Check the result

MUST load `../principle-verify-before-accepting/SKILL.md` and return the decisive changes and evidence, opened yourself and matched to the job and the target it ran against, with any unsupported claim as a gap. A helper finishing never closes your work: you integrate its result and prove or assess the combined outcome. Proof that goes with your own changes stays yours.

When a helper that could write or publish ends or goes silent without handing back, list what it may already have changed, with the source you checked for each, before you resume, replace or re-run its job.

## Completion

Each helper had a bounded job with its ending check, a supported route and model or a named gap, and a result you opened and integrated, or a gap carried to its owner.
