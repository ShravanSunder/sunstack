# Requirements: `sunstack-workflow-v2` Frontier Model Gating, Anti-Label-Laundering, and Cross-Repo Lead Guardrails (`0.18.0`)

- **Owner plugin:** `plugins/sunstack-workflow-v2/` (`0.17.0` -> `0.18.0`)
- **Base coordination slot:** `main` at `8578e86770fa9d1aea1636ea52382527c0864938` (worktree branch `feat/v2-frontier-gating-and-lead-guardrails`)
- **Classification:** `behavior-changing`
- **Classification claim:** Alters the model catalog, owner-authorized model rules, and provenance verification in `practices-manage-agents` (and `delegation-examples.md`); adds participating-repository mapping before zero-orphan, an owner-authorized merge/deploy verification branch, and an unattended preflight gate in `role-initiative-lead`; tightens the approved-slice rule in `role-reviewer` (`SKILL.md` and `working-with-lead.md`) and `role-lead/references/working-with-reviewer.md`; cross-wires `ui-acceptance.md` inside `accepting-work.md`, adds spec/owner-named visual-reference parity and post-edit freshness in `ui-acceptance.md`, spells out the four-phase design chain and direct-edit completion blocker in `role-lead/SKILL.md`; adds a lineage pointer at `design-review/SKILL.md:105`; and replaces camelCase `ownerWaiver` with plain English `owner waiver` across the touched v2 prose and provenance records.
- **Authoring basis:** Observed overnight delivery failures (2026-11-30 / 2026-12-01 audit across UI Lead, Initiative Lead, and Reviewers, corroborated by recurring `memory-logs/skills/` entries) plus explicit owner direction on owner-authorized Frontier models (`OpenAI Astra`, `Claude Fable`, `Gemini Carbon`), practical 3-provider lineage math (`Reviewer lineage != Implementer lineage` only), cross-repo initiative mapping, and plain human English (`plugins/sunstack-dev/shared-references/humanizer.md`).
- **Sensitive surfaces:** None (Markdown skill prose, plugin/marketplace manifests, changelog, and Vitest contract tests only; zero executable scripts, network calls, or credentials). Public-safety check: zero local home paths, zero secret-manager URI references, zero private repo names, zero versioned provider model IDs.
- **Trigger descriptions:** Unchanged across all five skills (`trigger trials: not applicable`).

## Observed Problems

1. **Unauthorized Frontier / unlisted model fallback:** When the owner paused a default catalog model to save tokens, a Lead inspected the provider's advertised list and spawned an unlisted Frontier model (`Gemini Carbon`) three times without permission, burning Frontier tokens and violating the owner's restriction.
2. **Label laundering during build and review:** A Lead shimmed CSS tokens onto legacy UI components, labeled it "Base v0", and a Reviewer who caught the missing deliverable obligations prescribed relabeling the PR as "Base v0 (partial slice)" and approved Round 2 against that relabel.
3. **Cross-repo orphan workstreams and receipt-only merge/deploy checks:** An active companion-repo web UI workstream sat unmapped outside the initiative's `initiative.ts` while single-repo `initiative check` returned exit 0; the Initiative Lead had no verification gate before clearing owner-granted merges or deploys and no unattended preflight, leading to 10-second approvals and an unauthorized production deploy.
4. **Post-compaction UI acceptance skip, stale frames, and weak prototype check:** `accepting-work.md` never called `ui-acceptance.md`, `role-lead:41` did not refresh references after compaction, `ui-acceptance.md` did not check rendered frames against a spec/owner-named visual reference or require post-edit frame freshness, `role-lead:48` hand-waved the four-phase design chain, and `role-lead:77` omitted direct Lead product edits from Completion.
5. **Same-lineage design review slip and camelCase prose jargon:** A Lead commissioned a same-family reviewer on its own design docs without re-checking the lineage pointer at `design-review:105`, and `ownerWaiver` appeared in camelCase prose across v2 skills.

## Deliberate Skips (Out of Scope)

- **Keep `Reviewer lineage != Implementer lineage` only on delivery reviews:** Do not add a Lead+Implementer dual-lineage exclusion (impractical with 3 provider families and finite token budgets); enforce the Lead no-direct-edits boundary instead.
- **No hard Router allowlist code in `ai-tools`:** Hard enforcement of per-provider model allowlists belongs in `codex-router` (`settings.jsonc`).
- **No `sunstack-workflow-v1` edits:** Frozen archive remains untouched.
- **No duplicate PNG opening by Initiative Lead:** Initiative Lead checks that the Milestone Lead's recorded UI verdicts exist for the current commit rather than loading `ui-acceptance.md` itself.

## Decisions

| ID | Decision | Authority | Consequence |
| --- | --- | --- | --- |
| D1 | Keep delivery review at `Reviewer lineage != Implementer lineage` only; do not exclude Lead lineage on delivery reviews | Owner direction (2026-12-01) | Practical with 3 provider families and finite tokens; direct Lead coding is blocked at `role-lead:70,78` |
| D2 | List `OpenAI Astra`, `Claude Fable`, and `Gemini Carbon` under `### Ask-first models (owner must name)` requiring explicit owner permission naming that model for the task | Owner direction (2026-12-01) | Tightens `practices-manage-agents:62`; applies to both Sidekicks (cited in `Sidekick provenance`) and native tasks (recorded in the parent's trace) |
| D3 | Replace camelCase `ownerWaiver` with plain English `owner waiver` across all 6 skill/reference files and `README.md` (covering both lineage waivers and ask-first/unlisted model permissions) | Owner direction (2026-12-01) + Stage-1 I1/I3 | Unified plain-English override field; synced across all 6 skill/ref files, `plugins/sunstack-workflow-v2/README.md`, and `v2-sidekick-provenance-contract.test.ts` |
| D4 | Keep zero-orphan definition in `sunstack-dev/shared-references/design-documents.md:88`; add participating-repository mapping in the zero-orphan gate and `role-reviewer:32` map-batch audit | Stage-1 I4 + Owner direction (2026-12-01) | Preserves single source of truth across plugins while stopping companion-repo workstreams from floating unmapped |
| D5 | Route PR merge execution/authorization through `sunstack-dev:practices-wrapup`; keep Initiative Lead's gate focused on owner-granted merge/deploy separation, approved-slice check, Milestone Lead UI verdict check, and `Sidekick provenance` | Stage-1 I5 | Prevents Initiative Lead from claiming unilateral merge/deploy authority or duplicating `practices-wrapup` |
