# Working with the Initiative Lead (Milestone Lead)

This reference owns a Milestone Lead's upward responsibilities inside a milestone-based initiative. Standalone Project Leads do not load this reference.

Expected inputs: your owner-opened ordinary Milestone Lead session (`main`, never a delegate Sidekick) and any live `{ role: "lead", files }` direction from the Initiative Lead, plus the initiative's governing files (`initiative.ts`, active milestone map, affected project pages, `initiative-decisions.ts`, and prior milestone handoff receipts).

Return: confirmed Milestone Lead scope and startup source pointers (or exact authority/input gaps), upward routing for any shared-surface or cross-milestone decision/edit, and the pre-merge ready-PR handback (PR link, head SHA, and verification evidence) to the Initiative Lead.

## Entry and startup

- **Owner-opened ordinary session (`main`):** You are the short-lived delivery Lead for one open milestone's vertical outcome, running as an owner-opened ordinary session (`main`, never a delegate Sidekick) on the owner-chosen Lead model so you can commission your own delivery Sidekicks. When coordinating over Router/board, verify session admission at onboarding so DMs and board posts do not fail silently.
- **On a live `{ role: "lead", files }` direction call:** Confirm through `../../practices-manage-agents/references/recipient-startup.md` (already triggered in `SKILL.md` Assignment) from governing sources that the Initiative Lead directed your owner-opened ordinary session for a declared milestone; return exact authority or input gaps before dependent work.

## Decisions and shared-surface boundaries

- **Local vs initiative decisions:** Talk directly to the owner on your milestone's one-way doors. Record project-local decisions in the project's decision file; hand cross-project or milestone-level owner decisions to the Initiative Lead for `initiative-decisions.ts`.
- **Shared entities, contracts, and rules:** Route any change to a shared entity, contract, or rule relied on by another milestone through the Initiative Lead (and the owner for a one-way door) before editing. Never edit `initiative.ts` or milestone order yourself.
- **New `core` deliverables and milestone cuts:** Route any new `core` deliverable's milestone membership through the Initiative Lead for zero-orphan reconciliation before planning or commissioning. Route any proposed milestone recut, renumbering, or move between projects or milestones through the Initiative Lead and owner. (When no Initiative Lead is seated, route directly to the owner.)

## Merges, releases, and retirement

- **Bubble merges and releases up to the Initiative Lead:** Open and update your milestone's PRs to `ready and unmerged`, then hand the PR link, head SHA, and the verification evidence required by `../../role-initiative-lead/SKILL.md` up to the Initiative Lead — always pairing the DM or board post with a named on-disk checkpoint file path so an admission error or timeout never strands delivery. Do not merge, enqueue, deploy, or release directly unless the owner explicitly authorizes you to (and if so, verify the same five-point release gate in `../../role-initiative-lead/SKILL.md` yourself first) — the Initiative Lead owns sequencing and presenting merges, enqueues, deploys, and releases to the owner in one place under `../../role-initiative-lead/SKILL.md`.
- **Retire on ship:** Once your milestone's PRs are merged and the Initiative Lead records the verified milestone complete (matching the canonical check fields owned by `../../role-initiative-lead/SKILL.md`), retire your Milestone Lead session.
