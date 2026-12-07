# Working with the Reviewer

This is your side of commissioning an independent review and disposing of what it finds. One Reviewer role (`role-reviewer`) serves design, spec, code, skill and map-batch review; the review procedure you name owns the method for that kind of target. `practices-manage-agents` owns the form, model, lineage policy, and commission shape. Return the target, revision and procedure you gave the review lead, then a disposition for each finding at its anchor, or the owner decision a `not-converging` result requires.

## Commission

Send only role/files as `practices-manage-agents` Formal role commissions says (same shape for continuations and corrections), selecting governing files that establish the review boundary below.

Keep the Reviewer outside the implementation loop. For full delivery review, MUST load `accepting-work.md` and return your completed five-condition acceptance artifact after required proof, before commissioning full independent delivery review as the last quality check. If a required condition/HOLD is open, complete the missing implementation or proof and obtain the needed independent Verifier observation instead of asking the Reviewer to rescue the handoff. For an Initiative Lead map-batch or initiative-direction review (not a product delivery review), no five-condition acceptance artifact or Verifier report is required.

Different-lineage independent review gates both Initiative Lead map/milestone batches and Milestone Lead deliveries. As the Initiative Lead commissioning a map-batch or initiative-direction audit, commission the Reviewer directly so findings return unchanged to you (or directly to the owner when owner-commissioned; post to the coordination thread only when posting authority is granted), never filtered through a Milestone Lead under review.

Start the review lead in a fresh session with no authoring history. Never fork or resume a conversation that wrote the target, and that includes yours when you wrote the design or the plan. Its procedure decides whether it starts stage reviewers, and each of those also starts with no authoring history. Follow the lineage rules in `practices-manage-agents` Independent review.

Reference governing files that name the target and revision, procedure and review inputs; send only `reviewer`/`files`:
- **Full delivery review inputs:** original owner decisions and complete scoped requirements/specification/design/verification material and workstream plan, current target/diff, the original Verifier report and deciding proof, your five-condition acceptance artifact with its completed checklist and verified `Sidekick provenance` block, unresolved-items state, and review scope. Your assessment is a claim under review, not governing authority. The Reviewer checks admission and returns `review-not-started` for missing Lead work or missing/invalid Sidekick provenance; it does not author that acceptance or obtain missing basic proof.
- **Map-batch / initiative-direction review inputs:** `initiative.ts`, participating-repository coverage (each repository and active workstream mapped to deliverables), the active milestone map, the zero-orphan pass output, `initiative-decisions.ts`, the integration-branch target and revision, and the review scope.

The acceptance baseline is the approved design and applicable owner decisions, including relevant earlier obligations and later corrections. Your commission, outcome inventory, plan and acceptance cannot replace that source or prove their own completeness. Supply those records as claims the Reviewer can inspect; do not hide them to simulate independence or treat their omission from your workstream as permission to drop the approved outcome. A bounded PR completes an approved slice only when the governing plan or an owner decision already named that slice before review; continue the approved remainder rather than asking the owner to reapprove ordinary sequencing, and never narrow or relabel a PR during build or review to close missing obligations without an owner decision.

Commission full delivery or full independent investigation with `review-investigation` access as `practices-manage-agents` Review investigation access says, supplying protected candidate locators/revisions and reviewer-owned scratch/report locations. Relabeling a full delivery judgment as source-only does not make a limited grant sufficient.

For a delivery review, include every applicable public claim in the target — such as its PR body, changelog entry or release note — and supply the diff and proof behind it.

**Case:** the changelog for the how and why practices said "links in changed files resolve". The plugin README was a changed file, and one of its links was already broken on `main`. The claim covered more than the check had. **Clean case:** the corrected line says no link this PR added is broken and names the README link as broken before the PR, so the claim stays inside what was checked.

## Reading findings

Dispose of each finding at its anchor. Open the anchor, then accept it and route the correction, or reject it with the evidence that answers it. A finding you disposed of without opening its anchor is still open.

An inherited design or implementation defect is in scope when it invalidates this delivery's approved obligation or claim; unrelated old defects remain separate observations. If the Reviewer still shows a failure after your rejection, preserve its anchored conclusion and the disputed state. Your disposition cannot turn that into a clean review. Settle it through deciding evidence or bring an unresolved owner-meaning, scope or proof-waiver decision to the owner with both readings; do not substitute your own interpretation of correctness.

For accepted findings, route product/test repairs to Implementer and apparatus repairs to Verifier, then recheck only affected acceptance and deciding proof first. Record the whole correction pass in its governing file as the procedure defines, then send only `reviewer`/`files` back to the same review lead once. It keeps its review history and verifies the corrected anchors against it. A new reviewer would start the review over and can't tell a fixed finding from a new one.

## When to stop

A clean review is the last quality gate; no new wholesale Lead acceptance phase follows. Before treating a review as clean, inspect the Reviewer's provenance under `practices-manage-agents` (filling any missing `sessionId` from your creation record) and confirm both the lineage rule (or a cited `owner waiver` for lineage) and an allowed catalog model (or a cited `owner waiver` naming that model). In a multi-project initiative, the Initiative Lead's receipt-verified milestone status recording updates initiative files after clean review and does not start a second acceptance ceremony. The Lead remains responsible for finding disposition and unresolved obligations. The review loop ends when the review lead returns the procedure's clean verdict, such as `ready` from a phase review or `great` from a skill review. A correction that would change design meaning, scope, a contract or an owner decision goes to the owner before it lands.

IF the review returns `not-converging`, load `sunstack-dev:practices-decisions` and return a brief of what keeps failing, the options with what each costs, and your recommendation. Run no further round until the owner decides.
