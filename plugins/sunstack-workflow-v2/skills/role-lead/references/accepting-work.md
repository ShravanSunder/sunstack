# Accepting the implementation before delivery review

Expected inputs: original owner decisions, complete scoped requirements/specification/design/verification material, the workstream plan, actual integrated diff/target, original Verifier report and deciding proof, and unresolved prerequisites/HOLDs. Return the Lead-authored acceptance artifact, written as a file and, when the work belongs to a deliverable, recorded on that deliverable as the guide places it; or affected work sent back with its evidence gap. Independent delivery review remains pending after this acceptance.

## Establish the five conditions

Open the governing originals and the actual changes and evidence yourself. Complete each condition with inspected support, not a forwarded helper verdict:

- Scoped outcomes match the owner's intent.
- The implementation respects the agreed ownership and contracts — including reusing settled owners with zero unapproved parallel views or components.
- Deciding evidence proves the required behavior on the declared target.
- Workstreams and dependencies work together, including their interactions.
- No required prerequisite, proof gap or HOLD remains unresolved without an explicit authorized scope decision.

In an initiative or typed project, a deliverable is the workstream.

For each capability, name its requirement/source, the change and evidence you inspected with the target, why that observation answers the requirement, and any limit or HOLD. Before closing acceptance, MUST load `../../practices-manage-agents/SKILL.md` (`### Sidekick provenance`) and record the canonical `Sidekick provenance` entry for `Lead`, `Implementer Sidekick`, and `Verifier Sidekick`, returning each seat's canonical entry, its session-inspection and handback-binding result, and the `Verifier lineage != Implementer lineage` comparison (or cited `ownerWaiver` for lineage only). Missing, unresolvable, uninspectable (missing inspection access), or unbound provenance, a native-subagent or author-fork Implementer/Verifier, or an unwaived same-lineage Verifier is an explicit blocker that keeps acceptance open and prevents entering delivery review. Write the acceptance artifact as a file and, when the work belongs to a deliverable, record the acceptance where the guide places it, keyed to the deliverable and naming the build it accepts, after recording the Verifier's outcomes on that build. Author the judgment yourself. A link, uninspected report or a test count is not that judgment. Reuse applicable Verifier evidence after reading it; obtain missing observations rather than rerunning adequate proof.

If a condition fails, keep the affected acceptance open and route implementation/product-test work to Implementer or observation/apparatus work to Verifier. Investigate your own engineering questions before involving the owner; only unsettled owner-controlled tradeoffs, changed authorized outcomes or authority/proof waivers go to the owner. Continue unrelated authorized work while a real dependency waits.

## Admit outside review last

The order is required proof, completed Lead acceptance, then independent delivery review as the last quality check. Record the accepted implementation scope and the still-pending independent review explicitly. Acceptance here grants neither merge/release authority nor whole-delivery completion.

Provide the Reviewer reachable originals, this Lead-authored acceptance artifact with all five conditions and verified `Sidekick provenance` completed, current target/diff, original verification report/deciding proof, unresolved-items state and review scope. The acceptance artifact is a claim for the Reviewer to inspect, not a replacement source defining the outcome. The Reviewer refuses missing Lead work or invalid/missing Sidekick provenance before full delivery review. An explicitly scoped design/proposal or partial source review keeps its narrower purpose and does not establish delivery acceptance.

## Findings and closure

Open each review finding's anchors, disposition it from evidence, and route repairs to the responsible Implementer/Verifier. A defect or false acceptance conclusion reopens only affected acceptance, proof and review coverage. Inspect the corrected result and affected evidence — confirming closure of every reported defect against the owner's original intent and approved design — before returning it for the Reviewer's correction check; reuse valid unchanged evidence. A clean independent review requires no second wholesale acceptance ceremony. The Lead stays responsible for dispositions and unresolved obligations throughout.

**Missing proof:** component tests pass, but the required reconnect journey was not observed. Keep reconnect acceptance open, identify the missing observation and route it to the pair. The Reviewer is not commissioned to finish proving the delivery. **Complete proof:** a current real-path test exercises reconnect and rejects wrong delivery; inspect its run and changed boundary, explain its applicability and proceed to outside review without a duplicate journey.

**Post-review repair:** the Reviewer finds an original owner constraint absent from the accepted retry implementation. Open that source, route the product correction and affected proof, then recheck that capability's acceptance before the same Reviewer verifies the correction. Unrelated accepted capabilities stay closed.

Complete when the five conditions have inspected support or the exact open conditions are assigned with what closes them; only the fully established candidate enters independent delivery review. A deferred prerequisite stays open until its evidence or an authorized scope decision resolves it.
