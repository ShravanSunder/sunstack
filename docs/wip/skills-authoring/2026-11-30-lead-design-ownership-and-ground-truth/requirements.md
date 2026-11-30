# Requirements: Lead Design Ownership, Ground-Truth Reads, and `exact-steps` / `complete-design`

## The change

- **Class:** `behavior-changing`
- **Class claim:** Alters the main path, steering bright lines, task-guidance label set (`exact-steps` / `complete-design`), commission-scope boundaries, and acceptance/refusal gates across four `sunstack-workflow-v2` skills (`practices-manage-agents`, `role-lead`, `role-implementer`, `role-operator`) and their owning references.
- **Run type:** `update` (4 sequential runs, one skill per run)
- **Owning plugin:** `plugins/sunstack-workflow-v2` (existing skills: `practices-manage-agents`, `role-lead`, `role-implementer`, `role-operator`)
- **Reusable behavior:** These workflow skills ensure a Lead always reads existing touched code, prior specs, open PRs, and unmerged branches before acting, never delegates design decisions to helpers, commissions work exclusively as `exact-steps` or `complete-design`, enforces hard UI/design-ownership acceptance checks, and ensures Implementers stop and return design gaps rather than inventing parallel components or views.

## Need and success definition

In the owner's words (2026-11-30):
- "we need to change what scope can be we need leads to also read all the code they should always read code or get someone competent to tell them what's there do survey research my prior session logs with luna this has happened with the central fable lead over and over that did not read the code"
- "lets call this `exact-steps` or `complete-design`" with the approved four-column contract:
  - **`exact-steps`**: Lead supplies exact procedure, steps, files/components, or extraction criteria; helper executes verbatim and returns outputs, observations, or exact blockers; forbids improvisation, re-architecting, or inventing alternative views/paths.
  - **`complete-design`**: Lead supplies a complete, Lead-authored design (every reused component, allowed new file, UI anatomy/states including empty/disabled/long-content, surface routing, contract, and proof condition already settled); helper delivers the complete agreed outcome end-to-end (choosing only internal code layout, private helpers, and tests); forbids designing missing parts or inventing parallel views — if the design is incomplete, helper must stop and return a design gap to Lead.

Success means:
1. Before making a repository-state claim, answering a repository-state question, authoring a design, or commissioning any product-changing helper (on standalone fixes as well as typed initiatives), a Lead loads `sunstack-dev:principle-read-ground-truth-first`, reads touched existing code in full — or delegates read-only discovery to a bounded Lead-owned native survey subagent (no formal role seat, using `sunstack-dev:practices-research`) or an `exact-steps` Operator under Lead-written criteria and opens the decisive `file:line` anchors itself — and checks relevant prior specs, open PRs, and unmerged branches whenever making an existence/absence claim or introducing a new surface (complementing `sunstack-dev:practices-preflight`).
2. `practices-manage-agents` replaces `Exact Steps` / `Designed Outcome` with `exact-steps` / `complete-design`, clarifies that formal roles are for separate sessions (Sidekicks, plus Operator) without blocking Leads or other parents from spawning bounded non-role native subagents within their grant (such as Lead read-only codebase/spec surveys), and draws an explicit bright line stating what Lead commission scope can and cannot include (Lead never delegates design: component reuse vs. new views/components, UI anatomy/states, surface routing, ownership/storage boundaries, invariants, decision trees, or verification apparatus/harness design, while product tests stay with the Implementer and native child tasks inherit their parent's settled design).
3. `role-lead` enforces that every Lead-issued `complete-design` commission supplies verified existing owners (`file:line`) — or explicitly states `none exists (greenfield)` — along with reused components, allowed new files, UI anatomy/states (when UI is touched), routing, contracts, and proof conditions; hard-rejects UI acceptance in `ui-acceptance.md` on spec-banned rendered states, skipped project-required pre-code visual/render gates, or open Reviewer UI defects during post-review re-acceptance; and rejects unapproved parallel views/components from the diff in `accepting-work.md`.
4. `role-implementer` applies the design-completeness refusal gate on **all** product-changing tasks (alongside the unchanged typed-initiative deliverable gate at `SKILL.md:16`), stopping and returning a design gap whenever the brief neither names verified existing owners (`file:line`) nor states greenfield (`none exists`), leaves component reuse, UI states, routing, or contracts unspecified, or would require inventing an unapproved parallel view or component.
5. `role-operator`, workflow-v2 docs, all 6 JSON manifests + `plugins/README.md`, and contract tests stay aligned on `exact-steps` / `complete-design` and version `0.15.0` without breaking existing model-catalog invariants.

## Who reaches the skills and when

- **Lead (`role-lead`):** loaded by the owner's main engineering conversation (or Milestone Lead Sidekick) whenever designing, planning, commissioning helpers, or accepting work.
- **Management practice (`practices-manage-agents`):** loaded by Leads, Implementers, and Verifiers whenever choosing task guidance, commission scope, role/form/model, or checking a handback.
- **Implementer (`role-implementer`):** loaded by every Implementer Sidekick at recipient startup and before editing product code or handing back.
- **Operator (`role-operator`):** loaded by every Operator Subagent or Sidekick running `exact-steps` procedures or guided collection.

## Evidence (signals with dates and sources)

1. **2026-11-29 — AgentStudio PR #682 Lead failure (triggering incident):**
   - Lead read only the first ~70 lines of `MessagesPopover.swift`, missed existing `docs/specs/2026-10-24-pane-context-display/` and its pre-code render gate (`U7`), and sent a vague "match styling" brief.
   - Implementer invented parallel views (`AgentApprovalsPopover.swift`, `AgentApprovalReview.swift`) instead of reusing the existing popover surface.
   - Lead rubber-stamped a broken 22px empty strip during acceptance even after an Opus reviewer flagged the UI defect.
2. **2026-11-15 — First recorded Lead design-delegation failure:**
   - `~/dev/memory-logs/skills/log/2026-11-15-lead-delegated-decision-tree-design.md`: Lead delegated decision-tree design to rule authors without approving the tree first, accepted by score, and wasted 19 rounds on a bundled non-tree.
   - `~/dev/memory-logs/skills/log/2026-11-15-lead-completion-by-slice-not-owner-outcome.md`: Lead declared completion by slice-local checks rather than original owner outcome.
3. **2026-11-28 & 2026-11-30 — Empirical session-log survey of Central & Mac Fable Leads (`e69c260f`, `2352c15e`) and `codex-router` memory corpus (run by OpenAI Luna high Operator `codex-local/01a22a4a-affc-7732-8e6d-3ffbdb031140`):**
   - `~/dev/memory-logs/memories/2026/2026-11-28-working-with-agent-leads-takeaways-for-the-owner-lead-2352c15e.md`: recurring failure pattern where Leads commissioned without reading existing code/specs, answered repo-state questions without checking unmerged branches, delegated harness/invariant design, and accepted work without inspecting against the approved design.
   - `codex-router` Lead operational memory notes (`no-commission-without-reading-what-exists.md`, `research-before-answering-state-questions.md`, `briefs-name-structure-and-invariants.md`, `design-only-via-design-skills.md`, `owner-sees-only-what-i-validated.md`, `lead-acceptance-depth.md`, `lead-bindings-open-source-first.md`, `harness-is-lead-design-work.md`, `accept-against-approved-design.md`, `check-unmerged-branches-before-saying-absent.md`).
   - Primary Fable transcript anchors verified by survey: `e69c260f.jsonl:68060,68079`; `2352c15e.jsonl:54748,130177,150892,150967,151326,151377`.
4. **2026-11-30 — Owner explicit terminology & scope directive:**
   - Owner approved exact mode names `exact-steps` and `complete-design` and instructed stacked delivery on top of PR #251 (`feat/practices-decisions-slim-presentation-html` at `66dec2b2`).

## Authoring basis and proof posture

- **Authoring basis:** `observed failure` (multi-incident pattern across AgentStudio PR #682, Central/Mac Fable Leads, and 2026-11-15 decision-tree delegation) combined with `user-directed intent` (owner-specified `exact-steps` / `complete-design` mode taxonomy and scope boundary).
- **Reproduction status:** Not separately reproduced in a synthetic RED harness for this stacked PR; empirical failures are documented from real session transcripts and incident logs above, and the terminology/taxonomy is owner-directed.
- **Honest proof posture:** Under `domain-skill-crafting/references/proof-claims.md`, this PR claims **structural/contract proof** (Vitest contract tests, `sunstack lint` mechanical + R02 checks, manifest/marketplace validation) plus **observed real-incident provenance**, while behavioral delta in fresh Lead/Implementer sessions remains **`drafted from user intent; behavior not yet evaluated`** (named explicitly in `skill-verification.md` and the changelog; never inflated to a behavioral-improvement claim).

## Non-goals

- Do NOT modify frozen `plugins/sunstack-workflow-v1/`.
- Do NOT alter the `practices-manage-agents` Model catalog rows, lineage rules, or TypeScript packet schemas (`delegated-agent-call.ts`, `role-contracts/*.ts`).
- Do NOT embed product-specific paths, Swift filenames, or AgentStudio `U7` spec numbers as rules inside generic `sunstack-workflow-v2` skills (product-specific rules belong in that product's own `AGENTS.md`).
- Do NOT change any skill's frontmatter `description` or invocation model (no trigger-surface edits).
- Do NOT mutate PR #251's commits (`66dec2b2`); this PR stacks cleanly on top of `feat/practices-decisions-slim-presentation-html`.
