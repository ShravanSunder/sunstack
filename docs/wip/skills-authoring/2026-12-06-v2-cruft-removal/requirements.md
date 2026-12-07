# Requirements: `sunstack-workflow-v2` Cruft Removal (`0.20.0`)

- **Owner plugin:** `plugins/sunstack-workflow-v2/` (`0.19.0` -> `0.20.0`, requires `sunstack-dev` `3.15.0` or later)
- **Base coordination slot:** `main` at `23ad4205` (includes `#268`; worktree branch `feat/v2-cruft-removal`)
- **Classification:** `behavior-changing`
- **Classification claim:** Removes the 9 unused Zod packet schema files (`614` lines) under `plugins/sunstack-workflow-v2/skills/practices-manage-agents/schemas/`, removes `## Typed assignment` sections and schema-load ceremony from all six `role-*/SKILL.md` skills, `practices-manage-agents/SKILL.md`, and `practices-manage-agents/references/recipient-startup.md` (preserving the strict two-field `{ role, files }` handoff with nonempty string file pointers, all five delegated startup calls, Operator's completed-vs-blocked fallback handback distinction, and all semantic grant, lineage, provenance, and gap rules), slims `plugins/sunstack-workflow-v2/README.md` to the two-paragraph repo standard (what the plugin is + `## Install`), updates manifests and changelog to `0.20.0`, and retires dead v2 Zod schema tests (leaving v1 `agent-job-packet.test.ts` untouched) while keeping structural contract coverage.
- **Authoring basis:** Owner direction from the Dec 1 cruft census (author-reported census across 2,045 sessions, not independently re-run here; verified from current repo source at `23ad4205` that zero executable runtime callers exist outside `tests/skills/`) plus `AGENTS.md`'s two-paragraph plugin `README.md` standard (applied to the other five plugins in `#260`).
- **Sensitive surfaces:** None (Markdown skill prose, deleting unused TypeScript schema files with zero runtime callers, manifests, README, changelog, and Vitest tests only). Public-safety check: zero local home paths, zero secret-manager URI references, zero versioned provider model IDs.
- **Trigger descriptions:** Unchanged across all seven touched skills (`trigger trials: not applicable`).

## Observed Problems

1. **Unused Zod schema ceremony (`614` lines, zero executable callers):** Formal role commissions and role charters direct agents to load TypeScript Zod files (`delegated-agent-call.ts`, `assignment-fields.ts`, `<role>-contract.ts`) and "return the parsed `<Role>Packet` or its parse issues", spending tokens on unexecuted schema boilerplate that nothing runs at runtime.
2. **CamelCase schema jargon leaking into prose:** Terms like `LeadPacket`, `executionForm: sidekick`, `leadScope: milestone`, `stopCondition`, and `authorHistory: "none"` exist only to mirror those unused Zod fields.
3. **Oversized plugin README (`64` lines):** `plugins/sunstack-workflow-v2/README.md` still duplicates runtime prose instead of matching the two-paragraph `README.md` standard (`what the plugin is` + `## Install`) enforced in `AGENTS.md` and `#260`.

## Deliberate Skips (Out of Scope)

- **Preserve the strict `{ role, files }` live handoff boundary:** Formal commissions still pass only `{ "role": "<role>", "files": [...] }` where `files` is a nonempty list of nonempty string file pointers (rejecting `""`, non-strings, or extra instructions; `role: lead` restricted to Initiative Lead commissioning a Milestone Lead Sidekick), keeping launch metadata separate.
- **Preserve all semantic startup, lineage, provenance, and role boundaries:** No weakening of Sidekick-only roles, `Sidekick provenance`, `owner waiver`, `review-investigation`, `complete-design` / `exact-steps`, fresh reads on continuations/corrections, no-replay rule, or Operator's completed-vs-blocked fallback handback distinction.
- **Keep v1 untouched:** Neither `plugins/sunstack-workflow-v1/` nor `tests/skills/lib/contracts/agent-job-packet.test.ts` (which imports v1) is modified.
