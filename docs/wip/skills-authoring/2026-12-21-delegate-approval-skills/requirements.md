# Requirements: Delegate Approval Duties, One-Level Delegate Limit, and Remote Capability Caveat (Rev 3)

## The Change

- **Class:** `behavior-changing`
- **Classification claim:** Alters the main path, active-work monitoring, completion boundary, and ordinary-vs-delegate session-kind rules in `plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md`, `plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-initiative-lead.md`, `plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md`, `plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md`, and `plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/recipient-startup.md` (in `ShravanSunder/sunstack`), and alters routed approval pagination/terminal-outcome/recovery guidance, one-level delegate registration and refusal handling (`creatorNotAllowed`, delegate-parent `authenticationRequired`, `unsupportedCapability`), and remote create capability guidance in `agent-skills/agent-collaboration/SKILL.md` and `docs/agent-guidance/agent-collaboration.md` (in upstream `agentswitchboard/agent-collaboration`).
- **Operation:** `update` (four existing named skills across four sequential one-skill runs; zero new skills created).
- **Existing owning paths verified:**
  - `plugins/sunstack-workflow-v2/skills/role-lead/SKILL.md` and `plugins/sunstack-workflow-v2/skills/role-lead/references/working-with-initiative-lead.md`
  - `plugins/sunstack-workflow-v2/skills/role-initiative-lead/SKILL.md`
  - `plugins/sunstack-workflow-v2/skills/practices-manage-agents/SKILL.md` and `plugins/sunstack-workflow-v2/skills/practices-manage-agents/references/recipient-startup.md`
  - Upstream `agentswitchboard/agent-collaboration`: `agent-skills/agent-collaboration/SKILL.md` and `docs/agent-guidance/agent-collaboration.md` (vendored into `plugins/sunstack-workflow-v2/skills/agent-collaboration` via `plugin-sources.json` and `scripts/sync-skills.ts`).
- **Reusable behavior (one sentence per run):**
  - Run 1 (`role-lead`): Helps a Project or Milestone Lead reliably inspect and resolve routed approvals awaiting its session at observable active-work moments and completion, and align Milestone Lead entry with owner-opened ordinary sessions.
  - Run 2 (`role-initiative-lead`): Helps an Initiative Lead reliably inspect and resolve routed approvals from its own commissioned Sidekicks, ask active Milestone Leads about approvals waiting on their own lists during liveness checks, and seat Milestone Leads by asking the owner to open an ordinary session before directing it with `{ role: "lead", files }`.
  - Run 3 (`practices-manage-agents`): Helps any commissioning parent reliably follow the single-home `Monitor routed approvals` duty (poll/page/read, treat offers as untrusted data, approve strictly within the helper's governing scope, pass on owner-controlled or person-required requests and surface them to the owner, recover lost replies by operation ID) and respect the one-level delegate session-kind boundary for every session that commissions Sidekicks.
  - Run 4 (`agent-collaboration`): Helps callers reliably paginate, read, decide, pass on, handle terminal outcomes (`alreadyDecided`, `tooLate`, `notVisible`), and recover lost replies (`AnswerLost`) for routed approvals, handle one-level delegate creation rules and refusals (`creatorNotAllowed`, delegate-parent `authenticationRequired`), and follow cross-Mac `--target-machine-id` provider and non-full-access `mode` requirements.

## The Need and Success Definition

Commissioner's baseline intent (`codex-router/tmp/2026-12-20-delegate-system-sitrep.md`, Gap G2, and `backlog-queue.json` entry `Sunstack-Workflow-V2-Delegate-Approval-Skills`, 2026-12-20): update `role-lead`, `role-initiative-lead`, `practices-manage-agents`, and `agent-collaboration` with (1) parent delegate approval duty (`approval list --json` polling, in-grant `approval decide`, mandatory `approval pass-on` for one-way doors/out-of-grant/`personRequired`, `next` pagination, and `operationId` reuse on `AnswerLost`), (2) the explicit one-level delegate limit (Milestone Leads that commission Sidekicks run as ordinary sessions, not child delegates of the Initiative Lead), and (3) the accurate remote `codex-local` caveat.

Operationalized success definition (incorporating Stage-1 review refinements inside that intent):

1. **Parent Delegate Approval Duty:** Commissioning parents must inspect routed approvals (`agent-collaboration approval list --json`, following `next` pagination cursors until `null`, and reading each waiting request before acting) at concrete active-work moments (wakes/check-ins, before ending a turn or waiting while a commissioned Sidekick is active, or when no report has arrived since the last check), keep a wake or check-in scheduled well inside the 1-hour approval deadline before going dormant while a commissioned Sidekick is running (or state explicitly that none can be set), approve safe in-scope helper requests via `approval decide`, pass out-of-scope / one-way-door / destructive / `personRequired` requests up via `approval pass-on` and surface them to the owner immediately, handle terminal outcomes (`tooLate`, `alreadyDecided`, `notVisible`), and retry lost replies (`AnswerLost`) with the exact same `operationId`.
2. **One-Level Delegate Limit:** Workflow skills must stop claiming a live session can create a child delegate that in turn commissions its own Sidekicks when Central enforces a one-level delegate depth limit (`creatorNotAllowed` / `authenticationRequired`); any session that must commission helper Sidekicks (Project Lead, Milestone Lead, or a review lead starting stage Reviewers directly) must run as an owner-opened ordinary session (`main`).
3. **Accurate Remote `codex-local` Caveat:** The `agent-collaboration` tool skill and CLI guide must state that cross-Mac remote `conversation create --target-machine-id` requires a non-full-access `mode` and supports `claude-local`, `cursor-local`, and `antigravity-local` (refusing `codex-local` and unsupported target Macs with `unsupportedCapability`), while local `codex-local` delegates work on the same Mac.

## Who Reaches Each Skill and When

- `role-lead`: Loaded by an agent acting as a Project Lead or Milestone Lead (owner-opened ordinary session `main`, optionally directed by the Initiative Lead via `{ role: "lead", files }`) during startup, active helper monitoring, and completion.
- `role-initiative-lead`: Loaded by the owner's main Initiative Lead conversation during Milestone Lead seating/onboarding, active-lane liveness checks, and monitoring its own commissioned map-batch Reviewer or governance Operator Sidekicks.
- `practices-manage-agents`: Loaded by a Lead, Initiative Lead, or Reviewer whenever choosing roles/forms/models, commissioning Sidekicks, monitoring routed approvals for active Sidekicks, or checking handbacks and Sidekick provenance.
- `agent-collaboration`: Loaded unprompted or by workflow call whenever an agent invokes `agent-collaboration` CLI or `agent-router` MCP tools for conversations, approvals, or refusals.

## Evidence

1. **2026-12-20 — Delegate System Sitrep (`codex-router/tmp/2026-12-20-delegate-system-sitrep.md`, Author: Initiative Lead `f5afce79`):**
   - Verified 208 live registered delegates across `claude-local`, `antigravity-local`, and `codex-local` in production `provider-operations.sqlite`.
   - Verified live approval `01a2919b-7417-7891-be51-2f0f23fbca5a` waited 27 minutes (`04:00:13Z` to `04:27:57Z`) because interactive Rex parents do not receive pushed `ApprovalNotice` prompts and `role-lead` / `role-initiative-lead` / `practices-manage-agents` did not instruct parents to poll `approval list`.
   - Verified live `7b13afda` `approval list --json` on `2026-12-21T02:07:46Z` showed multiple historical `providerApproval` items ending `timedOut` or `cancelled` (`01a291cf`, `01a29203`, `01a29209`).
2. **2026-12-20 — Verified Central & Router Source Anchors (`agentswitchboard/agent-collaboration` @ `38428b06e776`):**
   - One-level delegate enforcement: `crates/fleet-actor-identity/src/session_register_service.rs:68-97,356-357,449-450,571-643` (`allows` permits `Operator`/`CentralOwnerGrant`/`AdmissionApproval` to create `Ordinary` sessions only, permits a live `Ordinary` `Session` or its remote `CentralParentGrant` to create a `Delegate` with `parent == creator`, refuses a `Delegate` creating anything with `CreatorNotAllowed`, refuses a `Session` creating `Ordinary` with `CreatorNotAllowed`, and refuses an `Operator` creating a `Delegate` with `ParentNotValid`).
   - Approval tool contract: `crates/switchboard-coordination-ports/src/approval_tools/approval_tool_text.rs:24-56,112-167,186-213` (`approval_list` omits offers and paginates with `next` until `null`; `approval_read` shows the offer; `approval_decide` returns `personRequired` for lasting or unverified-duration options, `alreadyDecided`, `tooLate`, `notVisible`, and `invalid`/`operationConflict` requiring a new `operationId`; `approval_pass_on` escalates to parent or organization people without resetting the 1-hour deadline while preserving caller read/answer rights; `AnswerLost` on write returns the `operationId` to resend unchanged for 24-hour idempotency).
   - Client write recovery: `crates/collaboration-client/src/collaboration_client_approval_calls.rs:42-79,137-148` (mints or preserves `operationId` so lost writes return `ApprovalToolRefusal::AnswerLost(ApprovalLostAnswer::Write { operation_id })`).
   - Remote create provider support, mode requirement, and refusals: `crates/switchboard-session-registration/src/remote_create_submit.rs:78-112,311-339` and `crates/collaboration-protocol/src/provider_conversation_contract.rs:14-41` (`submit_remote_create_from_session` accepts `claude-local`, `cursor-local`, and `antigravity-local` only, requires a non-full-access `mode`, maps `ParentIsDelegate` to `AuthenticationRequired` with `"a delegate session cannot create another delegate"`, and maps unsupported endpoint, missing remote-create capability on target Mac, or unsupported program on target Mac to `UnsupportedCapability`).
3. **2026-12-20 — Verified Skill Source Contradictions (`ShravanSunder/sunstack` @ `3a363272609f`):**
   - `role-lead/SKILL.md:15,17,19,64-68` and `role-lead/references/working-with-initiative-lead.md:5,11-12` describe commissioning a Milestone Lead Sidekick (`role: lead`) without the one-level delegate boundary and omit routed approval monitoring.
   - `role-initiative-lead/SKILL.md:22-23,39` describes commissioning a `role: lead` Sidekick without the one-level ordinary-session seating boundary, and active-lane liveness checks omit routed approval checks.
   - `practices-manage-agents/SKILL.md:42,50,54,70,136,146,192` and `practices-manage-agents/references/recipient-startup.md:7` require commissioned Milestone Leads to run as Sidekicks, state that a review lead may commission stage Reviewers without the delegate boundary, and have no parent delegate approval duty.
   - `plugin-sources.json:13-22` pins `plugins/sunstack-workflow-v2/skills/agent-collaboration` to upstream `agentswitchboard/agent-collaboration` (`agent-skills/agent-collaboration`), enforced by `scripts/sync-skills.ts --check`.
   - Dated out-of-scope follow-ups identified during consumer sweep (not edited in this four-run change): `plugins/sunstack-dev/skills/practices-collaboration/SKILL.md:27,33` and owner global host instructions (`devfiles`).

## Authoring Basis

- **Basis:** `user-directed intent` (commissioned by Initiative Lead `f5afce79` via `2026-12-20-delegate-system-sitrep.md` Gap G2 and `backlog-queue.json`, backed by verified code and live telemetry).
- **Proof posture:** `drafted from approved intent` (with static/lint/schema/test validation and independent two-agent different-lineage review at design and implementation stages; no fabricated RED reproduction run, and live behavioral pressure evals explicitly recorded as unverified).

## Non-Goals

- Do not edit frozen `plugins/sunstack-workflow-v1/`.
- Do not edit `plugins/sunstack-dev/` (record `practices-collaboration/SKILL.md:27,33` as a dated follow-up) or owner global `devfiles` instructions (record as an owner-owned follow-up).
- Do not retire the `{ role: "lead", files }` call shape (keep it for directing an owner-opened ordinary Milestone Lead session).
- Do not modify Rust runtime code, Central approval logic, `Router-Rex-Fallback` (`G1`), or `2026-11-approvals/deliverables/` bookkeeping (`G4`).
- Do not change the one-level delegate policy itself (`initiative/D15` remains intact).
- Do not hand-edit vendored `plugins/sunstack-workflow-v2/skills/agent-collaboration/` in `ShravanSunder/sunstack` out of band; update upstream `agent-skills/agent-collaboration/` in `agentswitchboard/agent-collaboration` first so `plugin-sources.json` and `scripts/sync-skills.ts --check` stay authoritative and clean.
- Do not alter any skill's frontmatter `description` (all four existing descriptions remain valid, under 225 characters, and untouched; routing tradeoff recorded in Decision `D3`).
