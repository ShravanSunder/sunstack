# Sunstack Workflow v2

Install from the Sunstack marketplace: `/plugin install sunstack-workflow-v2@sunstack` or `codex plugin add sunstack-workflow-v2@sunstack`. Version **0.19.0**. Requires `sunstack-dev` 3.15.0 or later; agent management uses its `practices-delegation`.

This source contains the v2 design skills and separately maintained management and role charters. The design skills preserve the original engineering guidance while teaching useful HTML composition.

## Skill sources

| V1 source | V2 source |
| --- | --- |
| spec-design | [design-specification](skills/design-specification/SKILL.md) |
| program-design | [design-program](skills/design-program/SKILL.md) |
| verification-design | [design-verification](skills/design-verification/SKILL.md) |
| spec-program-review | [design-review](skills/design-review/SKILL.md) |
| plan-implementation | [plan-implementation](skills/plan-implementation/SKILL.md) |

The engineering baseline is the four design phases from before PR #205, at `b37419ca08dcde11bb8c72b810a4e91afec345f9`, with the v2 route names and installed-plugin dependency repairs retained. V2 changes their artifact presentation to complete free-form HTML through `sunstack-dev:presentation-html`; v1 separately keeps the historical Markdown contract.

## Dependency ownership

`sunstack-dev` remains the engineering base. Its shared references, principles, domains and practices are referenced in place; no base-owned files are copied here.
Locate the host-advertised `sunstack-dev:presentation-html` skill, then go up `../..` to its plugin root; resolve `sunstack-dev/shared-references/<file>` under that root and `sunstack-dev:<skill>` as `skills/<skill>/SKILL.md` (including `sunstack-dev:demistify-explainer`). Read `sunstack-dev:demistify-explainer` locally; its remote-fetch lines do not apply for ordinary `v1/` pages. Independently versioned plugin caches need not be adjacent.
Skill-specific references stay under their owning v2 skill. The review-only proof-command procedure belongs under `design-review/references/`; it has no base copy.

## Management sources

- [practices-manage-agents](skills/practices-manage-agents/SKILL.md): v2's six role skills, model catalog and role commissions. Launching, continuing, waiting and checking come from `sunstack-dev:practices-delegation`.
- [role-initiative-lead](skills/role-initiative-lead/SKILL.md): multi-project initiative milestone map, zero-orphan coverage, shared-surface deconfliction, cross-milestone seams, decision ledger and receipt-verified status recording; no product code inside milestones.
- [role-lead](skills/role-lead/SKILL.md): Project Lead or Milestone Lead design/workstreams/sequencing, build pair, inspected acceptance and outside review; no implementation changes.
- [role-implementer](skills/role-implementer/SKILL.md): assigned changes, product tests and associated proof.
- [role-verifier](skills/role-verifier/SKILL.md): paired proof challenge, `verify-<app>` apparatus, test check and real-entry observation.
- [role-reviewer](skills/role-reviewer/SKILL.md): independent review of code, diffs, designs, specs, skills, map batches and their corrections.
- [role-operator](skills/role-operator/SKILL.md): prescribed work and guided collection.
- [agent-collaboration](skills/agent-collaboration/SKILL.md): vendored tool manual for the agent-router MCP and `agent-collaboration` CLI (canonical source in `codex-router`, pinned in [`plugin-sources.json`](../../plugin-sources.json) and synced via `node scripts/sync-skills.ts --skill agent-collaboration --source-repo <codex-router-dir> [--check]`).

The packet union accepts lead (`role-initiative-lead` or `role-lead` via discriminated `LeadPacket`), implementer, verifier, reviewer and operator. Verifier preserves four work modes and paired proof; Reviewer requires no author history and scope-fitting access: source-only inspection, explicitly listed checks, or independent investigation in isolated scratch. Operator alone has a helper handback; other roles return their owned result. Management owns the selected model map, ask-first models (`OpenAI Astra`, `Claude Fable`, `Gemini Carbon`, requiring explicit owner permission by name, with unlisted/ask-first fallbacks banned), lineage rules (`OpenAI`, `Claude`, `Gemini`), and single-home `Sidekick provenance` schema: Lead defaults are Opus/Neon high (or owner-chosen Sol); Implementation uses Terra high (Local), Sol high, Opus medium/high, and Neon medium/high; Verification uses Terra high (UI/browser & computer control), Sol high, and Neon medium/high (requiring a different lineage from Implementer, stopping with a capability gap unless owner-waived); Review uses Sol/Opus/Neon high under the catalog's lineage rules (non-Implementer family on delivery reviews, non-Lead/author family on design, proposal, and map-batch reviews, stopping with a capability gap unless owner-waived); Operator uses Luna high or Hydrogen high.

## Scope

The four document meanings remain distinct, each as its own typed record kind (need, rule, realization, planned check), explained on the project's four design pages, reached from its overview. Records hold the text; the page explains them and can use prose, diagrams, tables, Trees, choices, comparisons and open discussion where they explain the subject. New collections share Pages, semantic Map and complete question-led Walkthroughs through one navigation descriptor. Worked examples live with the maintained presentation recipe. The matching bound guide owns syntax and component preparation. Typed records need Demistify 1.34.1 or later (its "Needs a plan" list feeds planning). Each selected binding needs its matching guide and checker, and source preview and publication have separate checks. The host chooses the active workflow through its skill index.

## Role and files commissioning

Delegated initial work, continuations and corrections contain only `role` (`lead`, `implementer`, `verifier`, `reviewer` or `operator`; `role: lead` is restricted to the Initiative Lead commissioning a Milestone Lead on the owner-chosen Lead model, and helpers never commission a Lead) and nonempty `files`. Launch metadata remains separate. Recipients load their role, read current referenced governing files, resolve sourced assignment context and validate it with the retained rich role schemas. Existing documents need not be rewritten as full packet files. A missing grant, pair, target, procedure or ending check returns an exact gap. Reports and direct pair exchanges keep their existing contracts.

The strict call schema checks source-level content shape; it does not intercept Router messages, enforce permissions or prove safe live file interpretation. Agent behavior and token savings have not been evaluated.

## Responsibility and completion

Lead supplies design docs and a workstream plan: contracts, dependencies, sequencing and completion conditions, reading touched code (and relevant specs/open PRs/branches on existence/absence claims or new surfaces) first and never delegating design. Implementer receives a **`complete-design`** (or surgical **`exact-steps`**), choosing internal code layout, private helpers, product tests and helper decomposition inside the settled design, stopping on design gaps on any task, integrating proof and working directly with its 🔬 Verifier. **`exact-steps`** executes a supplied procedure verbatim; Operator always uses that route on Luna high or Hydrogen high.

Formal roles belong to separate Sidekick sessions (plus Operator for native `exact-steps`) without blocking any parent from bounded non-role native subagents inside its actual grant: Lead may spawn read-only native survey subagents (opening decisive `file:line` anchors itself), and Implementer and Verifier may use native subagents for separable tasks within their actual grants, choosing models from the shared catalog by each task's own span. Parent inspects changes/evidence and owns the combined result. Terra and Sol are preferred for fitting browser/computer-control work, particularly Terra high for UI/browser verification, without implying tool access. Formal Implementer, Verifier and Reviewer remain Sidekicks; native tasks add no role packet, trace or Verifier pair. Worker is only a search/provider synonym.

After required proof, the Lead authors a five-condition acceptance artifact in the existing work record (intent, ownership/contracts, deciding target evidence, integrated workstreams, and resolved prerequisites/HOLDs) with inspected `Sidekick provenance` proving separate Sidekick sessions and `Verifier lineage != Implementer lineage` (or a cited `owner waiver`). The outside 🔎 Reviewer admits delivery review only with that completed artifact, verified Sidekick provenance, and complete scoped original specifications/plan/proof and verification report, and includes its own different-lineage Sidekick provenance in every review report. Missing Lead work or invalid Sidekick provenance returns review-not-started. Findings reopen affected acceptance/proof; a clean review is the last quality check and starts no second wholesale acceptance ceremony.

The Verifier sends the original actionable report directly to Lead. It includes scoped outcomes and evidence, product and test tasks for Implementer with affected rechecks, apparatus tasks for Verifier, decisions and blockers for Lead, and any required unverified paths or HOLDs. Put routine status on the existing board and surface material blockers immediately. Follow the base logging and audit procedures.

## Independent evidence and outcome authority

Reviewer reconstructs approved obligations from original sources, reads code and tests directly, chooses isolated probes and retains unresolved source-backed disputes. Full delivery review requires the Lead’s inspected acceptance plus original scoped proof and the original Verifier report; checked boxes and a runnable command cannot substitute for those inputs.

The review-only `review-investigation` grant names protected candidates and revisions plus reviewer scratch. It permits independent discovery and probes within actual capabilities, without changing the candidate, its oracle, credentials or global state. The narrower `inspect` and `inspect-and-execute` grants retain their narrower judgments. Schema validation supplies no OS isolation.

Both members of the Implementer–Verifier pair resolve disputed expected behavior against original approved sources. A Lead interpretation needs deciding authority and cannot silently waive an approved outcome. Implementer owns product and test repairs, Verifier owns apparatus and original observations, and Lead owns sourced dispositions and acceptance.
