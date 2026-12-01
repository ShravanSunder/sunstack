---
name: practices-manage-agents
description: "Use when delegating to or coordinating sidekicks or subagents (workers, helpers or implementers), including their role, form, model, handoff or return. Not for doing the assigned job."
---

# Practices: Manage Agents

Base dependency: locate `sunstack-dev:presentation-html` using the host's listed skill path; from its skill directory go up `../..` to the base plugin root. Resolve every `sunstack-dev:<name>` there as `skills/<name>/SKILL.md`, including hidden principles and domains; append reference suffixes beneath that skill. Resolve `sunstack-dev/shared-references/...` beneath that same root. Never assume the two plugin caches are adjacent.

One accountable parent owns each result. Lead supplies design docs and a plan of workstreams, contracts, dependencies, sequencing and completion conditions. Implementer chooses internal code layout, private helpers, product tests and native helper decomposition inside the settled design and integrates the changes; Verifier owns critical verification. Any parent (Lead, Implementer or Verifier) may use bounded non-role native subagents within its own grant and must inspect their results. Lead accepts only after required proof, before outside review.

This practice owns v2's roles, its model catalog and its role commissions. `sunstack-dev:practices-delegation` owns the mechanics every delegation shares: bounding the job, briefing, launching, continuing, waiting and checking the result. Role defines responsibility; form defines conversation lifecycle; neither widens a grant.

## Bound the assignment

MUST load `sunstack-dev:practices-delegation` and return the job's work level, write/command limits, and ending check.

### Task guidance

| Mode              | What the 🦁 Lead supplies                                                                                                                                      | What the helper does                                                                                             | What it forbids                                                                                                                   |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `exact-steps`     | Exact procedure, steps, files/components, or extraction criteria                                                                                               | Executes verbatim and returns outputs, observations, or exact blockers                                           | Zero improvisation, re-architecting, or inventing alternative views/paths                                                         |
| `complete-design` | A complete, Lead-authored design: every reused component, allowed new file, UI anatomy/states (including empty/disabled/long-content), surface routing, contract, and proof condition already settled | Delivers the complete agreed outcome end-to-end (choosing only internal code layout, private helpers, and product tests) | Never designs missing parts or invents parallel views/components; if the design is incomplete, must stop and return a design gap to Lead |

**Commission scope boundary (Lead never delegates design).** Formal roles are for separate sessions (Sidekicks, plus Operator when a prescribed procedure runs natively) and do not block any parent from spawning bounded non-role native subagents inside its own grant. Every Lead-issued helper commission selects `exact-steps` (including Operator extraction under Lead-written criteria) or `complete-design`; Implementer-issued native tasks inherit their parent's settled design slice, and verification and review have no task-guidance selector. A Lead may delegate read-only codebase, spec, or PR/branch discovery to a bounded Lead-owned native survey subagent (using `sunstack-dev:practices-research`) or an `exact-steps` Operator — always opening decisive `file:line` anchors itself — and never delegates design decisions: component reuse versus new views or components, UI anatomy and states, surface routing, ownership or storage boundaries, invariants, decision trees, or verification apparatus/harness design (distinct from Implementer-owned product tests). The rationalizations this blocks: `"the implementer can match existing styling"` and `"it's a small fix, they'll figure out the missing piece"`. Operator always uses `exact-steps`; Implementer takes `complete-design` by default and `exact-steps` for surgical prescribed edits. Missing requirements or a design contradiction return to Lead with evidence.

### Span

| Span         | What must be understood together                            |
| ------------ | ----------------------------------------------------------- |
| Local        | one owner's code and the contracts it uses                  |
| Cross-domain | multiple owners and their shared contract inside one system |
| Cross-system | a contract or interaction consumed across systems           |

Classify the actual assignment. A Cross-system parent may give a helper a Local piece, but still owns cross-system integration and proof. Read catalog spans literally, not as maximum-scope ceilings. Size, file count and a written contract alone do not make integrated work Local.

## Roles and forms

| Role               | Responsibility                                                                                                                               | Form                                                                                         | Role skill             |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------- |
| 🦁 Initiative Lead | multi-project initiative milestone map, zero-orphan coverage, shared-surface deconfliction, cross-milestone seams, decision ledger, receipts | owner's main conversation                                                                    | `role-initiative-lead` |
| 🦁 Lead            | Project Lead or Milestone Lead: design, workstream plan, build pair, integration judgment and five-condition acceptance                      | owner's main conversation; Sidekick when a Milestone Lead is commissioned by Initiative Lead | `role-lead`            |
| 🐒 Implementer     | one planned workstream's changes, product tests, repairs and combined proof                                                                  | Sidekick                                                                                     | `role-implementer`     |
| 🔬 Verifier        | paired proof challenge, `verify-<app>` apparatus, test check and real-entry target observation                                               | Sidekick                                                                                     | `role-verifier`        |
| 🔎 Reviewer        | independent review of declared code, diffs, designs, specs, skills, map batches and their corrections                                        | Sidekick                                                                                     | `role-reviewer`        |
| 🔧 Operator        | `exact-steps`: prescribed execution, watch, transform or collection                                                                          | Subagent; Sidekick when needed                                                               | `role-operator`        |

A **Sidekick** is a persistent separately managed session created through the host's collaboration transport. A **Subagent** is a native child managed by its parent. Worker is only a search/provider synonym.

**Formal delivery roles are strictly Sidekick-only.** `Implementer`, `Verifier`, `Reviewer`, and any Initiative-Lead-commissioned `Milestone Lead` run strictly as separate persistent Sidekick sessions (`executionForm: sidekick`), while owner-opened Project/Milestone Leads remain `main` and `Operator` (`exact-steps`) remains `Subagent; Sidekick when needed`. **Never** substitute a parent-owned native subagent (such as `invoke_subagent`, `Agent`, or `Task` with inherited context) or a forked copy of an author's or Implementer's conversation for `Implementer`, `Verifier`, `Reviewer`, or a commissioned `Milestone Lead` — regardless of role title, isolated worktree, or fresh context. Bounded non-role native subagents (Lead or Initiative Lead read-only surveys via `sunstack-dev:practices-research`, or Implementer/Verifier parallel subtasks inside their own grant) and `exact-steps` Operators remain allowed and never satisfy a formal delivery Sidekick seat. When the collaboration transport is unavailable for any formal delivery role, **stop dependent work and return the exact capability gap** instead of downgrading to a native subagent. The rationalizations this blocks: `"the Router just restarted / was down so I'll stay on native subagents"`, `"it has fresh context so it's independent"`, and `"a native subagent is faster than creating a Sidekick"`.

If the host cannot run the selected formal Operator model natively, choose the Operator's Sidekick form through agent-router when the route fits the existing grant.

In a multi-project initiative, the Initiative Lead (`role-initiative-lead`) coordinates short-lived Milestone Leads (`role-lead`, opened by the owner or commissioned as `role: lead` Sidekicks on the owner-chosen Lead model when host and Router support it) and commissions different-lineage `role-reviewer` map-batch audits. Helpers never appoint or commission a Lead. Each Project or Milestone Lead commissions the owning Implementer and Verifier pair: create both sessions before starting work, make their addresses available in the governing sources, then send each its role/files call. They exchange setup, reproductions, repairs and rechecks directly. Review stays outside that loop and uses a session with no target-authoring history. A review lead may commission stage Reviewers (`role-reviewer`) under its review procedure.

An Operator reports observations; its actual commissioner interprets them and owns any repair. Supplied collection criteria may label candidates with uncertainty, but deciding owner intent or product correctness is not collection. Delegate prescribed support when the inexpensive execution is worth the handoff. Proof associated with an agent's own changes remains that agent's responsibility.

Title formal sessions `<emoji> <Role> Sidekick · <purpose>` and Operator native tasks `🔧 Operator Subagent · <purpose>`. Name other native children for their bounded task, without appointing them Implementer, Verifier or Reviewer roles.

## Model catalog

Use these owner-selected model/effort rows for both owning Sidekicks and bounded native tasks. Select by the task's responsibility and actual span, within the parent grant and host capability. An already assigned Sidekick retains its model/effort. **Lineage** means provider model family (`OpenAI`, `Claude`, or `Gemini`): models from the same provider family (for example, OpenAI Terra and OpenAI Sol) share one lineage. If no row, collaboration transport, or eligible different-lineage route fits, stop dependent work and return the exact capability gap instead of silently substituting a native or same-lineage seat or creating another primary session. An explicit `ownerWaiver` may relax only the lineage comparison, never the Sidekick-only form rule. The owner may name an override; Lead's model remains owner-chosen.

Workhorse means prescribed or bounded execution; Daily driver means execution requiring judgment; Frontier is demanding judgment and grants no additional model eligibility. The owner's selections below supply the reason for using these rows.

Resolve the exact id with the exact-id rule in `sunstack-dev:practices-delegation`.

### 🦁 Lead

Owner-chosen defaults for Milestones and Projects; also governs Initiative Lead commissioning a Milestone Lead (`role: lead`). The owner may also pick OpenAI Sol.

| Model       | Thinking effort |
| ----------- | --------------- |
| Claude Opus | high            |
| Gemini Neon | high            |

### 🔧 Operator

Always **`exact-steps`** (prescribed work or quick bounded tasks). No span selector.

| Model           | Thinking effort |
| --------------- | --------------- |
| OpenAI Luna     | high            |
| Gemini Hydrogen | high            |

### 🐒 Implementation

Every row takes a **`complete-design`** by default (or **`exact-steps`** for surgical prescribed edits). A child uses its own task's span, not the whole parent's deliverable.

| Model        | Thinking effort | Span                       |
| ------------ | --------------- | -------------------------- |
| OpenAI Terra | high            | Local                      |
| OpenAI Sol   | high            | Cross-domain               |
| Claude Opus  | medium          | Cross-domain               |
| Claude Opus  | high            | Cross-domain, Cross-system |
| Gemini Neon  | medium          | Cross-domain               |
| Gemini Neon  | high            | Cross-domain, Cross-system |

### 🔬 Verification

Route by system span, without task-guidance classification.

| Model        | Thinking effort | System span                |
| ------------ | --------------- | -------------------------- |
| OpenAI Terra | high            | Local, Cross-domain        |
| OpenAI Sol   | high            | Cross-domain, Cross-system |
| Gemini Neon  | medium          | Local, Cross-domain        |
| Gemini Neon  | high            | Cross-system               |

Require a different lineage from Implementer (`Verifier lineage != Implementer lineage`). When the collaboration transport or an eligible different-lineage Verifier Sidekick is unavailable, apply the Model catalog's capability-gap stop (never silently drop verification, fake independence, or downgrade to a native subagent; an explicit `ownerWaiver` may relax only the lineage comparison). The owner currently selects no Opus verification row.

**Browser and computer control:** Terra and Sol are preferred for this work when the listed scope, effort and actual tools fit; Terra high is particularly useful for UI/browser verification. This routing preference grants no browser, desktop or write access.

### 🔎 Independent review

Review standalone project deliveries, vertical Milestone deliveries, Initiative Lead map/milestone batches, and affected corrections, not every private implementation task. Design/proposal review follows its owning procedure. Every delivery review needs a reviewer from a family other than the Implementer's lineage, and every review (including design, proposal, and map-batch reviews) needs at least one different-lineage reviewer from Lead/author; on a single-seat delivery review, the Reviewer must differ in lineage from both Lead and Implementer (in a multi-reviewer procedure, different seats may satisfy the two comparisons so long as at least one Reviewer Sidekick differs from Lead/author and at least one differs from Implementer). When the collaboration transport or an eligible different-lineage Reviewer Sidekick is unavailable, apply the Model catalog's capability-gap stop (an explicit `ownerWaiver` may relax only the lineage comparison, never the Sidekick-only form rule).

| Model       | Thinking effort |
| ----------- | --------------- |
| OpenAI Sol  | high            |
| Claude Opus | high            |
| Gemini Neon | high            |

## Launch and hand off

IF assessing an existing handback rather than launching or continuing work, skip this section and go to Check the result.

If current context lacks a full read of the active role charter or this practice (for example after context compaction), reread them in full before commissioning any formal role session so the formal-role Sidekick-only rule and lineage policy are current.

If the caller requested only role, form and model selection, return those choices or the capability gap here.

MUST load `sunstack-dev:practices-delegation` and return, through its execution-forms reference, the supported route, lifecycle and history boundary, with the formal role/model or native task/model/grant. An unavailable model, tool or isolation is a capability gap, not authority to widen access.

### Formal role commissions

1. MUST load `schemas/delegated-agent-call.ts` and return a valid `DelegatedAgentCall`: only `role` (`lead`, `implementer`, `verifier`, `reviewer` or `operator`; `role: lead` is restricted to the Initiative Lead commissioning a Milestone Lead on the owner-chosen Lead model, and helpers never commission a Lead) and nonempty `files`. Send this shape for initial work, continuations and corrections. Keep model, effort, identity, access and correlation in launch/tool metadata; append no preamble, task paraphrase or expected answer.
2. MUST load `sunstack-dev:practices-preflight` and return launch readiness or exact gaps before starting dependent work; an unchanged current preflight counts. Existing governing sources establish scope, actual grants, pair addresses, stop condition and ending checks. For every formal delivery Sidekick, record its session address and fresh-creation receipt pointer in the existing work record before the first role call and carry that pointer through continuations. Record isolation or ordering when jobs share writes or service state; no new serialized full-packet file is required.
3. Send role/files to the actual address. Each recipient reads its role and current files, then resolves/validates context through `references/recipient-startup.md` and its existing schema. Missing or conflicting authority is returned, not inferred. Correct the current governing files and continue the same session; do not replay completed effects merely because a call repeats.

Reports and direct pair exchanges retain their contracts; they are not replacement work-direction calls. Schemas validate shape, not permissions or Router interception.

### Review investigation access

Full delivery or full independent investigation uses `review-investigation` with protected target locations/revisions and reviewer-owned scratch paths. The Reviewer chooses relevant source reads and probes within actual task/host authority; initial role/files pointers are not an exhaustive evidence list. Source-only `inspect` and listed-check `inspect-and-execute` remain limited to judgments those grants can establish. Reject a limited grant for a requested full verdict at recipient startup; an essential unlisted check stays uncovered.

Launch full investigation through supported `workspace-write` host access, never by passing the semantic review-investigation tag as a Router option. Keep model/effort/history and launch access in supported tool metadata. Declared protected/scratch paths are task constraints, not OS path enforcement. The Reviewer confirms real capability and preserves source/build/install candidates while builds, experiments and reports use isolated scratch. A denial remains a coverage gap; no production/global/credential authority follows. Verification access is unchanged by this review-only variant.

### Parent-owned native tasks

The Sidekick-only rule in `Roles and forms` (with `Operator` allowed natively or as a Sidekick for prescribed `exact-steps` procedures) does not block any parent (Lead, Initiative Lead, Implementer, or Verifier) from using bounded non-role native subagents within its own grant. A Lead or Initiative Lead may spawn bounded read-only native subagents for codebase, spec, or PR/branch surveys (using `sunstack-dev:practices-research`) and opens decisive `file:line` anchors itself before designing or making claims; neither delegates design decisions, product edits, verification, or review to a native subagent. Implementer and Verifier may decompose independent work without per-child Lead approval or an arbitrary child count; Implementer-issued native tasks inherit the parent's settled `complete-design` or `exact-steps` slice. Use a child when its task can be checked independently and the handoff is worthwhile; keep tightly coupled edits with the parent. Give relevant sources, task guidance where applicable, allowed paths/commands, isolation or ordering and an ending check. Choose the model/effort from the relevant catalog and supported host controls; do not paste the catalog or manufacture a formal role packet for the child.

If a parent-owned native task cannot run with the selected model or access, return the capability gap to the parent.

The parent's grant bounds every child. Implementer owns product changes/tests and combined integration proof; Verifier owns permitted observations/apparatus, never product repairs, an altered oracle or independent proof of its own implementation. Keep held-out cases from implementation authors. Parallel checks need isolated fixtures/evidence when they mutate the same state. Host limits still apply; Luna and Hydrogen remain Operator-only.

Native tasks require no standalone role packet, trace or pair; the workstream Verifier still reports on the integrated target. Only the Operator runs as a formal role in native form. Its native message carries only the serialized role/files object, and an Operator running prescribed review proof starts with no parent history, so the reviewer's history stays out.

## Check the result

Open decisive changes and evidence, match them to the assigned scope and actual target, and return unsupported claims as gaps. Each parent inspects its children's results and proves or assesses the combined outcome; a child completion never closes the workstream. Use the existing work record and base logging duties, without a second helper census. Lead authors its own acceptance after required proof and before independent delivery review; a Reviewer never fills missing Lead acceptance.

### Sidekick provenance

Every formal acceptance artifact, review report, and milestone receipt records each covered delivery seat (`Lead`, `Implementer Sidekick`, `Verifier Sidekick`, and `Reviewer Sidekick`) using this single schema (reusing `schemas/assignment-fields.ts` `SessionAddress`'s `endpointId` and `sessionId` meanings and unversioned catalog model names):

- `executionForm`: `main` (owner-opened Project or Milestone Lead only) or `sidekick` (every commissioned Milestone Lead, Implementer, Verifier, and Reviewer)
- `endpointId`: collaboration endpoint id (for example, `claude-local`, `codex-local`, `antigravity-local`; required for every `sidekick`, and for `main` when host-reported, else `main-host`)
- `sessionId`: real session or conversation id returned by the collaboration transport (or host session id for `main`) — never a placeholder or native subagent id
- `model`: unversioned catalog model name (for example, `Claude Opus`, `OpenAI Sol`, `Gemini Neon`, `OpenAI Terra`)
- `lineage`: provider model family (`OpenAI`, `Claude`, or `Gemini`)
- `ownerWaiver` (only when a lineage comparison is relaxed): pointer or citation to the owner's explicit waiver decision

**Resolve own identity:** a session takes its own `endpointId` and `sessionId` from the collaboration transport's identity call or the host's session metadata. If neither resolves, record `sessionId` as an explicit identity gap (never invent a value); for a `sidekick` seat, the commissioner fills and verifies it from its preserved creation record.

**Verify provenance:** branch on `executionForm`:
- For `executionForm: main` (owner-opened Project or Milestone Lead): verify `endpointId`, `sessionId`, `model`, and `lineage` from host session metadata and confirm authorship of the acceptance artifact or milestone receipt (no commissioner creation record is required).
- For `executionForm: sidekick` (every commissioned Milestone Lead, Implementer, Verifier, and Reviewer): inspect `sessionId` on `endpointId` through the collaboration transport's session inspection together with the commissioner's preserved fresh-creation record to confirm (1) a separate persistent non-forked Sidekick session (not a native subagent or author fork), (2) matching model and lineage, and (3) that the original handback or report under review was produced by that same session address for the declared target and revision (using the build where the procedure calls for one; an unrelated Sidekick session ID does not satisfy provenance).

An unresolvable `sessionId`, unverified fresh-creation origin for a `sidekick` seat, or handback not bound to that session and declared target/revision counts as missing provenance. Missing inspection access is a named coverage gap that keeps Lead acceptance and Initiative Lead receipt status open and causes full delivery review admission to return `review-not-started` naming the missing access.

IF uncertainty remains about a task cut, model fit or responsibility boundary, load `references/delegation-examples.md` and return the matching case and what it changes for this assignment.

## Completion

A formal commission has an eligible role/form/model (with only the Initiative Lead issuing `role: lead`, and never a native subagent or author fork for `Implementer`, `Verifier`, `Reviewer`, or a commissioned `Milestone Lead`), current governing/preflight sources at the actual address, recipient-resolved context or exact gaps, and an evidence-checked handback; for the four formal delivery roles (`Implementer`, `Verifier`, `Reviewer`, and commissioned `Milestone Lead`), completion also requires verified `Sidekick provenance` satisfying the catalog's lineage rules (or a cited `ownerWaiver` for lineage only), while `Operator` (`exact-steps`) keeps its route and handback checks without a delivery provenance seat. A native task has a bounded assignment, eligible model/effort, supported history/access route and a parent-inspected integrated result or owned gap. Carry unresolved proof, prerequisites and HOLDs to their responsible owners.
