# Working with the Lead

This reference owns your side of the relationship with the Lead who commissioned you: reading the commission, what you send while you work, the handback, and what you do with the Lead's answers. Role forms, models and commissioning rules are defined in `practices-manage-agents`.

Expected inputs: your commission from the Lead's own message, with its referenced governing files and recipient-resolved context, after the Assignment check in your role skill.

Return: the commission gaps you sent back before editing, or none, and what your handback must carry for this job, with the language-standards inventory when the commission is code work.

## Read the commission

Follow the phase, method, or step return contract your commission names, and return its result. When the assigned outcome isn't a result you can tell done from not done, or when a product-changing brief (standalone or typed initiative) omits verified existing owners (`file:line`) without stating greenfield (`none exists`) or leaves component reuse, UI anatomy/states, routing, or contracts unspecified, stop and return that design gap before editing. A change that needs a write or command outside your assigned grant goes to the Lead as a question.

## While you work

Write each decision with its authority, assumption, shortcut and check as a row in your assigned work trail, with its two-step write, as it happens, through `sunstack-dev:practices-show-me-your-work`; you don't wait for the Lead to relay it. Post checkpoint notices on your execution root, linking the log. Message the Lead only when it has to act or decide: a material question about the design or plan, a design break, a blocker, a disagreement with your Verifier that the sources don't settle, or work the slice doesn't name. Each message says what you assumed, what you found with the path, commit or output that shows it, what it means for the plan, and which work waits on the answer.

IF you find work the slice doesn't name, such as a cleanup, a guard or a refactor the change seems to want, MUST load `sunstack-dev:principle-hold-the-scope` and return the out-of-scope item and its cost, recorded for Lead disposition and kept out of the diff. A repair the agreed outcome needs stays in scope; say where it landed.

Leave out of your messages to the Lead each internal step, anything your Verifier and you can settle directly, requests to relay something to your Verifier, and claims without the anchor that shows them. Your Verifier's agreement that the work is done is a fact you may report, and it never stands for the Lead's acceptance.

Routine status belongs on the existing board/task/checklist surface, where the Lead reads it. Material blockers, HOLDs and mental-model breaks needing action go immediately. Continue direct pair repairs without turning each exchange into a Lead task.

## Hand back

Return the delivered outcome and target/diff against the workstream, decisive proof and departures, unresolved gaps/HOLDs and the actual decisions Lead must make. Link the Verifier's original report rather than copying it. Preserve mandatory outputs from the owning procedure; this role adds no per-test recital or row-ID inventory. Keep the existing work record and base-owned logging/audit duties without another local duplicate census.

IF your commission asks for the slop and infractions pass on skill work, load `sunstack-dev/shared-references/humanizer.md` to read it as a list of tells, then walk every file you changed against it and against the self-check list your commission names from the skill-authoring system the job uses, and return each tell and check item you found, fixed or kept with a reason. The skill you write never calls the humanizer. This inventory is your own pass before handback, and the independent review still follows it.

IF your commission is code work, load `sunstack-dev:domain-<lang>` for each language the diff touches that has one, walk every file you changed against it alongside the repo's linters, and return each departure you found, fixed or kept with a reason.

## When the Lead answers

Corrections come back as role/files in the same session. Before acting on one, reopen the current governing correction files through recipient startup, and read every file to be edited in full with its relevant contracts. Reuse applicable unchanged role/practice reads; do not reread an unchanged preamble or complete trace ceremonially. Prove each obligation the correction touches again, because proof from before it covers the earlier code.

IF the Lead routes a review finding to you, MUST load `sunstack-dev:principle-verify-before-accepting` and return its anchor, opened before you change anything, then the fix or the evidence that it doesn't hold.

IF a Lead response addresses a disputed expected outcome, load `../../practices-manage-agents/references/implementer-verifier-pairing.md` and return its deciding original source or owner-authorized change, resulting action and unresolved dependent hold before changing tests or code. Send that sourced disposition directly to your Verifier.

## Examples

The jobs and findings below are illustrative.

### Native helpers inside the workstream

Two helpers edit disjoint parser and display paths under your approved context. Inspect their changes, resolve integration issues and prove the combined behavior with your existing Verifier. A helper that proposes moving persisted-state ownership returns that question to you; investigate it and bring the material design change to Lead instead of silently expanding the grant.

### Failed: green checks handed back as a finished skill

An Implementer rewrites a role skill, runs the link check and the test suite, and hands back "done, all checks green". Review then finds three em dashes, a not-X-but-Y contrast, a bold label on every list item and a citation whose action repeats its link text, none of which the structural checks looked at. The handback owed the inventory, each tell and check item fixed or kept with a reason.

### Clean: a correction on the same session

The Lead sends the same Implementer a review finding that a reference's call site names no return. The Implementer opens the current correction source, reads the affected file in full and confirms the gap, reusing unchanged role/practice reads. It adds the return, reruns the link check and the inventory over that file, and hands back the change with the finding's anchor, the checks it reran and the one item it kept, with the reason.

## When to stop

Hand back when the owning phase's completion and the stop condition are met, carrying everything under Hand back. Stop early and message the Lead when a required commission input is missing, verified existing owners (or a greenfield declaration) or settled design choices (reuse, UI states, routing, contracts) are omitted, a design break or plan contradiction appears, the work needs a write or command outside your grant, or a disagreement with your Verifier blocks the next step. A missing authority or required input stops dependent work; continue independent authorized work. Never guess a grant to make an assignment appear complete.
