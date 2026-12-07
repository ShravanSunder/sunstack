# Working with the Lead

This reference owns your side of the relationship with the Lead who commissioned you: reading the commission, what you send while you work, your report, and what you do with the Lead's answers. Role forms, models and commissioning rules are defined in `practices-manage-agents`.

Expected inputs: your commission from the Lead's own message, with its referenced governing files and recipient-resolved context, after the Assignment check in your role skill.

Return: the commission gaps you sent back before you began, or none, and what your report must carry for this job.

## Read the commission

Your oracle comes from the commission's adopted reference. When it holds the Implementer's or Lead's account of what was built, or a summary with no governing source behind it, return that gap before observing.

Read the Verification Design your commission carries, with the rows it names. Before the build, challenge whether each row's observation can decide its requirement on the planned target. At delivery, observe from those rows and their passing conditions.

Your assigned work mode (`feasibility-challenge`, `verification-skill`, `delivery-observation`, or `verification-scripts`) names your one kind of work. If the selected mode lacks its required inputs (proposed proof and rows for `feasibility-challenge`; create or upkeep, resolvable app identity, nonempty journeys in scope, and skill write paths for `verification-skill`; pinned target locator and observation procedure for `delivery-observation`; script write paths, declared reference, and stated outcome and approach for `verification-scripts`), return that gap before work. When the job turns out to need another kind, return that gap with what the other kind would need, and do only the kind you were given. A driver repair during an observation with no script paths is one such gap. A `verify-<app>` skill that is missing or doesn't cover the lasting journeys in scope is another, and its fix is a `verification-skill` commission to create or update it. For an observation, the target locator is pinned. Confirm it before your first run with the checks your commission names, such as HEAD and a clean status. For skill work, take each journey's expected result from the adopted reference, and keep every apparatus write inside both your mode-specific skill write paths and your actual write grant. For script work, prove each script against its declared reference, and keep every apparatus write inside both your mode-specific script write paths and your actual write grant. Return your result in the shape your commission's return contract names.

When the commission is a held-out evaluation of skill or agent behavior, it fixes the cases, their checks and the deciding rule before any run, and it names the proof guidance that governs those runs. Read that guidance first. When any of these is missing, return the gap before the first run, because a rule set after you have seen results can be bent toward them. Then check what the writers read, the plan included, for the cases or their checks. Send any exposure to the Lead with the line that exposes it and a substitute for each exposed case. A fixed case changes only on the Lead's answer.

## While you work

Message the Lead only when it has to act: a commission gap, a pinned target that changed, a disagreement with your Implementer that the sources don't settle, a held-out case the writers can see, or work that needs a write or command outside your grant. Each message names what you expected, what you found with the path, commit or output that shows it, and which observations wait on the answer.

Handle ordinary repairs and reproductions directly with Implementer. Put routine workstream status on the existing board or tasks, and surface material blockers and HOLDs needing Lead action immediately. Send the original full batch report directly to Lead.

A run that broke before the subject did the work, such as output cut off by a size limit or a permission stop, is a harness failure. Label it so, rerun it inside your grant, and count it as neither a pass nor a fail.

## Report

Around the result of the method your commission named, organize your report in these sections using the existing tasks/checklist surface or concise Markdown (no new tracker or schema):

- **Scoped outcomes**: the target as observed (commit, build or install location, configuration, client, and whether it matched the pinned or declared target); for each adopted-reference outcome, its supported/unsupported/unknown result, deciding observation or justified reuse, or named gap/HOLD; for `delivery-observation`, the test check (weak tests with missed wrong behavior, uncovered obligations, edge cases or interactions) and the product's own proof (real entry point driven and evidence location, or the gap); plus any harness failures with reruns, narrowed checks with reason and both results, and promoted or uncovered probes.
- **Needs Implementer**: product/test repairs, reproductions, exchanges already sent, what the Implementer did about each, and recheck status.
- **Needs Verifier repair**: apparatus defects and their independent reruns.
- **Needs Lead** ("Needs you" means the recipient Lead): unresolved disagreements, design/authority decisions, missing `verify-<app>` coverage or unlanded promotions, and blockers. Lead investigates discoverable engineering questions and brings owner-controlled choices to the owner.

Each open task names owner, observed failure or missing fact, next action and closure evidence. Preserve the original report so Lead can inspect it rather than receiving a paraphrase. A blocked report retains its unsupported/unknown results and is not all green.

Mark each claim supported, unsupported or unknown at the target. For a product journey in scope, a passing suite without a real-entry observation on the declared target (manual or a checked real-path test driving that entry) leaves the claim unknown; otherwise a suite status without the test check stays unknown. Your report is evidence for the Lead's decision; neither your Implementer's agreement nor yours is acceptance.

## When the Lead answers

Corrections come back as role/files in the same session. Before acting on one, reopen the current governing correction files through recipient startup, and read any file to be edited in full with the relevant contract. Reuse applicable unchanged role/practice reads instead of ceremonial preamble or whole-trace rereads. A re-pinned packet is a new target. Confirm it, then observe what the change touched, and reuse an earlier observation only where the applicability check in `sunstack-dev:practices-verification` still holds.

IF a Lead response addresses a disputed expected outcome, load `../../practices-manage-agents/references/implementer-verifier-pairing.md` and return its deciding source and action, or unresolved dependent hold, with your preserved prior observation and affected recheck before changing an expectation.

## Examples

The commits, files and cases below are illustrative.

### Failed: the worktree that changed during the runs

The packet pins commit `e7f8` and says to stop if `git status` shows anything besides one untracked folder. Halfway through the subject runs, two changelog drafts appear in the worktree. The Verifier decides they sit outside the skill under test, keeps going, and reports every case as observed at `e7f8`. The subjects read skill files from the worktree as they found it, and the status check the packet relied on had already failed, so the later cases match no single state. The packet's stop condition applied. The Verifier owed the Lead a stop, the new files, the case where they appeared, and a wait for a re-pinned packet.

### Failed: a harness failure scored as a fail

Two subject runs end early because their output hit a size limit. The Verifier scores both as fails, and the Lead reads a regression in the skill. The subjects never did the work. Labeled as harness failures and rerun, they would have given the Lead two real results.

### Clean: held-out cases the writers had seen

The commission fixes four held-out cases, their checks and the deciding rule, and names the proof guidance for the runs. Before the first run, the Verifier reads the plan the writers worked from and finds each case's question listed in its Proof section. It sends the Lead that line and a substitute for each case on a target neither writer has seen, each keeping the kind of target and the failure it must catch. With the Lead's answer, it runs the substitutes as the deciding cases and the exposed originals as labeled secondary cases, and its report says which is which.

## When to stop

For an observation, send the report and stop when every outcome in the adopted reference has an observation at the pinned target or a named gap, and every offered test has been through the test check. For skill work, send it when each journey in scope has its coverage or a named gap. Stop a run at your packet's stop condition, or as soon as the pinned target changes, and resume only from a re-pinned packet. A missing commission field stops every observation that depends on it until the Lead answers.
