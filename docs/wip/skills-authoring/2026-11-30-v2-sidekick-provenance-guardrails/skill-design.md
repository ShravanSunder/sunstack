# Skill design

**Model.** Formal delivery role independence is a structural property of **separate persistent Sidekick sessions across provider model lineages**, not a label typed onto a native subagent prompt. Enforcement combines always-loaded session invariants (maintained in the companion global agent instructions) with four linked v2 skill gates so a miss at one layer is caught downstream: (1) `practices-manage-agents` owns the Sidekick-only delivery rule, lineage policy (`OpenAI` / `Claude` / `Gemini`), capability-gap stop, and the single authoritative `Sidekick provenance` schema + inspection rule; (2) `role-lead` records verified `Sidekick provenance` in `references/accepting-work.md`, passes it to review via `references/working-with-reviewer.md`, inspects Reviewer provenance before treating review clean, and hands full provenance receipts back to the Initiative Lead; (3) `role-reviewer` enforces delivery provenance admission in `references/working-with-lead.md` (`review-not-started` on missing, unresolvable, uninspectable, unbound, native-subagent, or unwaived same-lineage Verifier) and records its own different-lineage Sidekick provenance in every commissioned review report; and (4) `role-initiative-lead` forbids direct delivery-role spawning (`Implementer`, `Verifier`, delivery `Reviewer`, native Milestone Leads) and verifies provenance on `Deliverable receipt check` and `Milestone complete`.

```mermaid
flowchart TD
  InitLead["🦁 Initiative Lead<br/>(Milestone Leads, map-batch Reviewers,<br/>governance Operators / surveys only)"] -->|"role: lead Sidekick or owner main"| Lead["🦁 Project / Milestone Lead<br/>(re-reads manage-agents if compacted)"]
  Lead -->|"Sidekick-only via collaboration transport<br/>(NEVER native subagent / author fork)"| Pair["🐒 Implementer Sidekick + 🔬 Verifier Sidekick<br/>(Verifier lineage != Implementer lineage)"]
  Pair -->|"Proof + inspected Sidekick provenance"| Accept["Lead 5-condition acceptance artifact<br/>+ Sidekick provenance block"]
  Accept -->|"Admission in working-with-lead.md"| Rev["🔎 Reviewer Sidekick<br/>(review-not-started if missing/native/same-lineage;<br/>records own different-lineage provenance)"]
  Rev -->|"Clean verdict + Reviewer provenance"| Receipt["Initiative Lead receipt check<br/>(Deliverable: Lead+Impl+Ver; Milestone: +Rev)"]
```

## Sensitive surfaces

Checked against `domain-skill-crafting/references/security.md` before outlining any edits: **none**. All four runs edit only Markdown skill instructions, manifests/READMEs/changelog metadata, and Vitest contract tests (`tests/skills/lib/contracts/`). No `scripts/`, hooks, `assets/`, shell commands, network calls, credentials, privileged actions, third-party code, or home-level writes are added or modified. Installed plugin cache refresh stays deferred until post-merge release.

## Four sequential runs (`plugins/sunstack-workflow-v2/`)

| Run | Target skill | Files & sections touched | Status |
| --- | --- | --- | --- |
| Run 1 | `practices-manage-agents` | `SKILL.md` (`Roles and forms`, `Model catalog`, `Launch and hand off`, `Parent-owned native tasks`, `Check the result` + `### Sidekick provenance`, `Completion`) + `references/delegation-examples.md` (`:17`) + contract test + guided walkthroughs `P1`/`P4`/`P5` | `reviewed` |
| Run 2 | `role-lead` | `references/accepting-work.md` (`Establish the five conditions`, `Admit outside review last`) + `references/working-with-reviewer.md` (`:16, :37`) + `SKILL.md` (`Assignment :15`, `Methods :41, :53, :57`, `Completion :77`) + contract test + guided walkthrough `P2a` | `reviewed` |
| Run 3 | `role-reviewer` | `references/working-with-lead.md` (`Delivery-review admission :9-15`, `What you send :29`) + `SKILL.md` (`Admit the declared review :22`, `Methods :54, :59, :61`, `Completion :73`) + contract test + guided walkthroughs `P2b`/`P4`/`P5` | `reviewed` |
| Run 4 | `role-initiative-lead` | `SKILL.md` (`The work :22, :24-26`, `Methods :30, :36, :38`, `Boundary :43`, `Completion :51`) + contract test + guided walkthroughs `P3`/`P4` | `reviewed` |

No skill's YAML frontmatter `name` or `description` changes in Runs 1–4 (`trigger`: unchanged; two-prompt trigger trial: `not applicable`).

## Detailed design per run

### Run 1 — `practices-manage-agents` (`SKILL.md` + `references/delegation-examples.md`)

- **Trigger:** Unchanged.
- **Single-home `Roles and forms` & `Parent-owned native tasks` (`SKILL.md`):**
  - State the bright-line rule: formal delivery roles (`Implementer`, `Verifier`, `Reviewer`, and Initiative-Lead-commissioned `Milestone Lead`) run strictly as separate persistent Sidekick sessions created through the host's collaboration transport (`executionForm: sidekick`), while owner-opened Project/Milestone Leads remain `main` and `Operator` (`exact-steps`) remains `Subagent; Sidekick when needed`.
  - **Never** substitute a parent-owned native subagent (such as `invoke_subagent`, `Agent`, or `Task` with inherited context) or a forked copy of an author's/Implementer's conversation for `Implementer`, `Verifier`, `Reviewer`, or a commissioned `Milestone Lead` — regardless of role title, isolated worktree, or fresh context.
  - Preserve bounded non-role native subagents (Lead/Initiative-Lead read-only surveys via `sunstack-dev:practices-research`, Implementer/Verifier parallel subtasks inside their own grant) and `exact-steps` Operators; explicitly state they never satisfy a formal delivery Sidekick seat.
  - Name the exact rationalizations blocked: `"the Router just restarted / was down so I'll stay on native subagents"`, `"it has fresh context so it's independent"`, and `"a native subagent is faster than creating a Sidekick"`.
- **Single-home lineage policy & capability-gap stop (`Model catalog` `:108`, `:114` + `references/delegation-examples.md:17`):**
  - Define **lineage** once in `Model catalog`: provider model family (`OpenAI`, `Claude`, or `Gemini`) — models from the same provider family (for example, `OpenAI Terra` and `OpenAI Sol`) share one lineage.
  - Update `Verification` (`:108`) and `references/delegation-examples.md:17`: require `Verifier lineage != Implementer lineage` (replacing `"Prefer a different lineage... name its absence without dropping verification"` and `"name that coverage limit rather than omitting verification"`). When the collaboration transport or an eligible different-lineage Verifier Sidekick is unavailable, **stop dependent work and return the exact capability gap** instead of silently substituting a native or same-lineage Verifier; only an explicit owner waiver may relax a lineage constraint. Keep `"The owner currently selects no Opus verification row."`
  - Update `Independent review` (`:114`), preserving the existing contract-tested substrings (`"Every delivery review needs a reviewer from a family other than the Implementer's lineage, and every review (including design, proposal, and map-batch reviews) needs at least one different-lineage reviewer from Lead/author"`): clarify that on a single-seat delivery review the Reviewer must differ in lineage from both Lead and Implementer (and in a multi-reviewer procedure, at least one reviewer satisfies each different-lineage rule), and replace `"report unavailable coverage instead of claiming it"` with stopping dependent review and returning the exact capability gap unless the owner cites an explicit waiver.
- **Single authoritative `### Sidekick provenance` shape & inspection rule (`SKILL.md`, under `## Check the result`):**
  - Define the canonical seat record once (aligned with `schemas/assignment-fields.ts` `SessionAddress.endpointId` / `sessionId` and unversioned catalog model names):
    - `executionForm`: `main` (owner-opened Project/Milestone Lead only) or `sidekick` (all commissioned Milestone Leads, Implementers, Verifiers, and Reviewers)
    - `endpointId`: collaboration endpoint id (e.g., `claude-local`, `codex-local`, `antigravity-local`; required for every `sidekick`, and for `main` when host-reported, else `main-host`)
    - `sessionId`: real session/conversation id returned by the collaboration transport (or host session id for `main`) — never a placeholder or native subagent id
    - `model`: catalog model name (`Claude Opus`, `OpenAI Sol`, `Gemini Neon`, `OpenAI Terra`)
    - `lineage`: provider family (`OpenAI`, `Claude`, or `Gemini`)
    - `ownerWaiver` (only when a lineage constraint is relaxed): pointer/citation to the explicit owner waiver decision
  - Define **verify provenance** concretely: inspect each `sessionId` on its `endpointId` through the collaboration transport's session inspection (or host metadata for `main` Lead) to confirm a separate persistent Sidekick session (not a native subagent or author fork) and matching model/lineage. An unresolvable `sessionId` counts as missing provenance; missing inspection access is a named coverage gap that keeps Lead acceptance and Initiative Lead receipt status open and causes full delivery review admission to return `review-not-started` naming the missing access.
- **Post-compaction re-read & `Completion` (`SKILL.md`):**
  - Under `Launch and hand off`: if current context lacks a full read of the active role charter or `practices-manage-agents` (for example after context compaction), reload them before commissioning and return the formal-role Sidekick-only rule and lineage policy.
  - Under `Completion`: fail if any formal delivery role ran as a native subagent or author fork, broke lineage without a cited `ownerWaiver`, or lacked verified `Sidekick provenance`.
- **Calls:** Existing `MUST load sunstack-dev:practices-delegation`, `schemas/delegated-agent-call.ts`, `sunstack-dev:practices-preflight`, and `references/delegation-examples.md` remain unchanged and portable.

### Run 2 — `role-lead` (`SKILL.md` + `references/accepting-work.md` + `references/working-with-reviewer.md`)

- **Trigger:** Unchanged.
- **Reference depth (`references/accepting-work.md`):**
  - Under `Establish the five conditions` and `Admit outside review last`, add an explicit `MUST load ../../practices-manage-agents/SKILL.md` call (`### Sidekick provenance`) returning each seat's provenance fields (`Lead`, `Implementer Sidekick`, and `Verifier Sidekick`), its session-inspection result, and the `Verifier lineage != Implementer lineage` comparison (or cited `ownerWaiver`).
  - Make missing, unresolvable, uninspectable (missing inspection access), native-subagent, author-fork, or unwaived same-lineage Verifier provenance an explicit blocker that keeps acceptance open and prevents admitting delivery review.
- **Reference depth (`references/working-with-reviewer.md:16`):**
  - Include the `Sidekick provenance` block in `**Full delivery review inputs:**` (preserving all existing contract-tested substrings).
- **Main path (`role-lead/SKILL.md`):**
  - `Assignment` (`:15`): append verified `Sidekick provenance` (for Milestone Lead, Implementer, Verifier, and Reviewer per `../practices-manage-agents/SKILL.md`) to Milestone Lead's written handback receipts while keeping the existing 4-item parenthetical substring (`merged commit SHA, original Verifier report path, clean independent review pass, and passing design/initiative check`) intact.
  - `Methods` (`:41`): narrow `"a practice you already loaded in this session counts"` to `"a practice loaded in full since the last context compaction counts"`.
  - `Methods` (`:53`): require `MUST load ../practices-manage-agents/SKILL.md` whenever commissioning a helper or when current context lacks a full read since the last context compaction, returning the formal-role Sidekick-only rule, lineage policy, bounded assignment, model/effort, and route.
  - `Methods` (`:57`): update the `references/accepting-work.md` call return to include `verified Sidekick provenance`.
  - `Completion` (`:77`): add `an acceptance artifact or milestone handback receipt omitted verified Sidekick provenance (or accepted a native-subagent, author-fork, or unwaived same-lineage Verifier)`.
- **Calls:** Existing portable `../practices-manage-agents/SKILL.md`, `references/accepting-work.md`, `references/working-with-reviewer.md`, and cross-plugin `sunstack-dev:...` calls remain intact (base-root anchor at `role-lead/SKILL.md:8`).

### Run 3 — `role-reviewer` (`SKILL.md` + `references/working-with-lead.md`)

- **Trigger:** Unchanged.
- **Reference depth (`references/working-with-lead.md` — single delivery-admission owner):**
  - Under `## Delivery-review admission` (`lines 9–15`): add an explicit `MUST load ../../practices-manage-agents/SKILL.md` call (`### Sidekick provenance`) returning each seat's provenance fields (`Lead`, `Implementer Sidekick`, `Verifier Sidekick`), its session-inspection result, and the `Verifier lineage != Implementer lineage` comparison (or cited `ownerWaiver`). Return **`review-not-started`** when provenance is missing, unresolvable, uninspectable (naming the missing inspection access), native-subagent/author-fork, or unwaived same-lineage for Verifier. Update `line 13` (`../../role-lead/references/accepting-work.md` return) to verify both the five conditions and `Sidekick provenance`, and update `line 15` (`Complete handoff`) to include verified Sidekick provenance.
  - Under `## What you send` (`line 29`): require every commissioned review (delivery, design, proposal, or map-batch) to append the Reviewer's own `Sidekick provenance` entry (`executionForm: sidekick`, `endpointId`, `sessionId`, `model`, `lineage`, plus `ownerWaiver` if applicable) to the report its procedure defines.
- **Main path (`role-reviewer/SKILL.md`):**
  - Under `Admit the declared review` (`:22`): add an explicit `MUST load ../practices-manage-agents/SKILL.md` call (`Independent review` and `### Sidekick provenance`, if not already loaded in full since the last context compaction) returning this session's separate Sidekick identity and the applicable different-lineage comparison (on a single-seat delivery review differing from both Implementer and Lead/author; in a multi-reviewer procedure satisfying its assigned seat under the catalog's different-lineage rules so at least one reviewer satisfies each different-lineage rule), stopping with an independence/lineage gap instead of reviewing if unwaived same-lineage; keep full delivery provenance admission routed through `references/working-with-lead.md`.
  - Under `Methods` (`:54`): narrow `"a practice you already loaded in this session counts"` to `"a practice loaded in full since the last context compaction counts"`.
  - Under `Methods` (`:59, :61`): convert bare `practices-manage-agents` loads to portable `../practices-manage-agents/SKILL.md`.
  - Under `Completion` (`:73`): add `a full delivery review admitted an acceptance artifact with missing, unresolvable, native-subagent, or unwaived same-lineage Sidekick provenance, or any review report omitted the Reviewer's own Sidekick provenance and different-lineage verification`.

### Run 4 — `role-initiative-lead` (`SKILL.md`)

- **Trigger:** Unchanged.
- **Main path updates (`The work`, `Methods`, `Boundary`, `Completion`):**
  - Under `Milestone Lead lifecycle` (`:22`) and `Boundary` (`:43`): add the bright-line prohibition + rationalization trap: **An 🦁 Initiative Lead NEVER commissions or spawns `Implementer`, `Verifier`, or delivery `Reviewer` directly (neither as Sidekicks nor as native subagents), and never runs a Milestone Lead as a native subagent.** Route all milestone product work through Milestone Leads (`role-lead`, owner-opened `main` or commissioned `role: lead` Sidekick). Permitted direct commissions remain Milestone Leads (`role-lead`), map-batch/initiative-direction Reviewers (`role-reviewer` Sidekick), and bounded non-delivery governance support (`role-operator` for prescribed `exact-steps` procedures and read-only `sunstack-dev:practices-research` survey subagents, neither of which builds, verifies, or reviews product code). Rationalization blocked: `"I'm not editing product code myself, I'm just spawning a subagent for one quick milestone deliverable."`
  - Under `Receipt-verified milestone status recording` (`:24–26`): add an explicit `MUST load ../practices-manage-agents/SKILL.md` call (`### Sidekick provenance`, if not already loaded in full since the last context compaction) returning each required seat's canonical entry, session-inspection and handback-binding result, and lineage comparisons before recording status:
    - **Deliverable receipt check:** merged commit SHA on the integration branch + original Verifier report on disk + inspected `Sidekick provenance` for `Milestone Lead` (owner-opened `main` or commissioned `sidekick`), `Implementer Sidekick`, and `Verifier Sidekick` confirming separate persistent Sidekick sessions for Implementer and Verifier and `Verifier lineage != Implementer lineage` (or cited `ownerWaiver` for lineage only; if a per-deliverable review ran, also verify its `Reviewer Sidekick` provenance and panel/seat coverage under `practices-manage-agents` Independent review) + passing design/initiative check.
    - **Milestone complete:** every deliverable in the milestone verified against those receipts + independent delivery review clean pass (`role-reviewer`) with inspected `Reviewer Sidekick` provenance for every review seat confirming panel/seat coverage under `practices-manage-agents` Independent review against the Lead and each deliverable's Implementer (or cited `ownerWaiver` for lineage only) + passing design/initiative check.
  - Under `Methods` (`:30, :36, :38`):
    - `:30`: narrow `"one already loaded in this session counts"` to `"one loaded in full since the last context compaction counts"`.
    - `:36`: convert bare `practices-manage-agents` to portable `../practices-manage-agents/SKILL.md`, requiring a fresh read whenever current context lacks a full read since the last context compaction and returning the formal-role Sidekick-only rule, lineage policy, bounded assignment, `role`/`files` call, and provenance check.
    - `:38`: include inspected `Sidekick provenance` and non-matching lineages in the `sunstack-dev:principle-verify-before-accepting` return when recording milestone status.
  - Under `Completion` (`:51`): add `the Initiative Lead directly commissioned or spawned an Implementer, Verifier, delivery Reviewer, or native Milestone Lead, or recorded deliverable/milestone status without inspected Sidekick provenance confirming non-matching Verifier and Reviewer lineages (or a cited owner waiver)`.

## Decisions table

| Decision | Rationale |
| --- | --- |
| Place the single authoritative `Sidekick provenance` schema, lineage definition, and inspection rule inside `practices-manage-agents/SKILL.md` (`### Sidekick provenance`) and have all four consuming provenance gates (`accepting-work.md`, `working-with-lead.md`, `role-reviewer/SKILL.md:22`, and `role-initiative-lead/SKILL.md:24-26`) explicitly `MUST load` it with a stated return. | Satisfies `calls-and-placement.md:54, 57` (one owner for a shape with 4 real consumers, zero duplicated field lists) and guarantees that even a fresh Reviewer at admission or a post-compaction Initiative Lead at receipt check actually reads the field list and session-inspection rule. |
| Keep `Operator` (`exact-steps`, native Subagent or Sidekick) and bounded non-role native subagents (`practices-research` surveys, Implementer/Verifier subtasks) allowed while strictly banning native subagents and author forks for formal delivery roles. | Preserves settled D3b and `role-operator` boundaries without reopening role proliferation, while closing the `b106a39a` loophole where formal delivery roles ran as `Model: inherit` native subagents. |
| Split Initiative Lead receipt provenance between `Deliverable receipt check` (`Milestone Lead` + `Implementer` + `Verifier`) and `Milestone complete` (adds `Reviewer`). | Matches `practices-manage-agents/SKILL.md:114` and `role-initiative-lead/SKILL.md:25–26`, where vertical Milestone delivery review gates milestone completion rather than every individual deliverable. |
| Allow an explicit owner-cited `ownerWaiver` for lineage constraints when an external endpoint is genuinely unavailable, while forbidding silent downgrades. | Prevents deadlocking the owner during a provider outage while guaranteeing the agent always stops and surfaces the capability gap instead of quietly faking independence. |
| Keep all four skill triggers (`description` frontmatter) unchanged. | The failure happened inside active sessions after compaction, not from missed skill routing; avoiding trigger churn keeps routing stable and avoids unnecessary trigger trials. |

## Coordination

- **Base branch and commit:** `main` at `629b5a75` (`sunstack-dev 3.14.0`, `sunstack-workflow-v2 0.16.0`), worktree `feat/v2-sidekick-provenance-guardrails`.
- **Version, README & manifest landing:** Bump `sunstack-workflow-v2` `0.16.0` → **`0.17.0`** across `plugins/sunstack-workflow-v2/.{claude,codex,cursor}-plugin/plugin.json`, `.{claude-plugin,agents/plugins,cursor-plugin}/marketplace.json`, `plugins/sunstack-workflow-v2/README.md` (including prose sync at lines `36` and `54`), and `plugins/README.md`. Update the 3 existing v2 version-pin assertions (`lead-design-ownership-contract.test.ts`, `milestone-initiative-lead-contract.test.ts`, `split-role-checker-contract.test.ts`) to `0.17.0` and add `tests/skills/lib/contracts/v2-sidekick-provenance-contract.test.ts`.
- **Changelog:** Add dated entry `docs/changelog/2026-11-30-v2-sidekick-provenance-guardrails.md` (`<= 20` lines, public-safe) and newest-first index row in `docs/changelog/README.md`.
- **Stage-2 review posture:** Stage-2 independent implementation review for this PR will run on **separate different-lineage Sidekick sessions** (`claude-local` Claude Opus + `codex-local` OpenAI Sol via `agent-collaboration`, zero authoring history), practicing the rule this PR ships.
- **Companion external work:** Always-loaded global invariants in `shared/my_agents.md` are tracked in the companion global agent instructions PR (coordinated via the Dev Workflow board thread).
- **Governing `domain-skill-crafting` topics applied:** `change-classes`, `main-path`, `calls-and-placement`, `steering`, `generalization`, `security`, `platform`, and `proof-claims`.

**Review record:** Stage-1 Revision 2a accepted to implement (Teaching `great`, Structure `great`, Claude Opus closed F1–F11 + N1–N4). Stage-2 independent review ran on two fresh, different-lineage Sidekick sessions with zero authoring history: **Claude Opus** (`claude-local`, `sessionId: 19ff0321-8fae-431a-9a9f-bc493aae4b7a`, `Claude` lineage) returned **`great` (PR-ready candidate)** with F1–F5 & O2 closed; **OpenAI Sol high** (`codex-local`, `sessionId: 01a22f90-0b3a-7cf1-8956-3ecb56946cae`, `OpenAI` lineage) closed all wording, provenance, and proof-claim findings (0 wording defects remaining) and kept `targeted-revision` solely on the open unannounced behavioral pressure proof gate so the owner can explicitly accept the named pre-merge proof gap at PR review. [Requirements](./requirements.md) · [Verification](./skill-verification.md)
