# Working with the Initiative Lead (Milestone Lead)

This reference owns a Milestone Lead's upward responsibilities inside a milestone-based initiative. Standalone Project Leads do not load this reference.

Expected inputs: your live `role: lead` commission (when commissioned as a Sidekick by the Initiative Lead) or owner-opened Milestone Lead context, plus the initiative's governing files (`initiative.ts`, active milestone map, affected project pages, `initiative-decisions.ts`, and prior milestone handoff receipts).

Return: confirmed Milestone Lead scope and startup source pointers (or exact authority/input gaps), upward routing for any shared-surface or cross-milestone decision/edit, and the pre-merge ready-PR handback (PR link, head SHA, and verification evidence) to the Initiative Lead.

## Entry and startup

- **Owner-opened (`main`) or Initiative-Lead-commissioned (`sidekick`):** You are the short-lived delivery Lead for one open milestone's vertical outcome, opened directly by the owner (`main`) or, when host and Router support it, commissioned by the Initiative Lead (`sidekick`) on the owner-chosen Lead model. When coordinating over Router/board, verify session admission at onboarding so DMs and board posts do not fail silently.
- **On a live `role: lead` Sidekick call:** Confirm through `../../practices-manage-agents/references/recipient-startup.md` (already triggered in `SKILL.md` Assignment) from governing sources that the Initiative Lead commissioned you for a declared milestone; return exact authority or input gaps before dependent work.

## Decisions and shared-surface boundaries

- **Local vs initiative decisions:** Talk directly to the owner on your milestone's one-way doors. Record project-local decisions in the project's decision file; hand cross-project or milestone-level owner decisions to the Initiative Lead for `initiative-decisions.ts`.
- **Shared entities, contracts, and rules:** Route any change to a shared entity, contract, or rule relied on by another milestone through the Initiative Lead (and the owner for a one-way door) before editing. Never edit `initiative.ts` or milestone order yourself.
- **New `core` deliverables, urgent P0/P1 fixes, and milestone cuts:** Route any new `core` deliverable's milestone membership through the Initiative Lead for zero-orphan reconciliation before planning or commissioning. For a live P0/P1 contract-breaking bug inside your milestone's own write surface, start immediately without waiting on a permission stop or map-batch review hold, routing upward only for shared-surface writer locks, one-way doors, or 2-way-door fix deliverable bookkeeping. Route any proposed milestone recut, renumbering, or move between projects or milestones through the Initiative Lead and owner. (When no Initiative Lead is seated, route directly to the owner.)

## Merges, releases, and retirement

- **Own staging continuously; bubble merges and production releases up to the Initiative Lead:** Deploy and verify continuously on staging/non-production targets (coordinating shared staging locks through the Initiative Lead and never parking staging deploys or verification on the owner unless blocked by missing access or a destructive one-way door). Open and update your milestone's PRs to `ready and unmerged`, then hand the PR link, head SHA, and the verification evidence required by `../../role-initiative-lead/SKILL.md` up to the Initiative Lead — always pairing the DM or board post with a named on-disk checkpoint file path so an admission error or timeout never strands delivery. Do not merge, enqueue, production-deploy, or externally release/publish directly unless the owner explicitly authorizes you to (and if so, verify the same five-point release gate in `../../role-initiative-lead/SKILL.md` yourself first) — the Initiative Lead owns sequencing and presenting merges, enqueues, production deploys, and external releases to the owner in one place under `../../role-initiative-lead/SKILL.md`.
- **Retire on ship:** Once your milestone's PRs are merged and the Initiative Lead records the verified milestone complete (matching the canonical check fields owned by `../../role-initiative-lead/SKILL.md`), retire your Milestone Lead session.
