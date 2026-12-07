# Skill Verification: Proof Plan and Honest Claim Boundary (`sunstack-workflow-v2 0.20.0`)

- **Proof-claims rung (`domain-skill-crafting/references/proof-claims.md`):** **Drafted from approved intent; behavior not yet evaluated** (the static and structural checks below have been run and recorded; static validation, structural tests, `sunstack lint`, and independent Stage-2 review do not establish live agent startup behavior).
- **Trigger trials:** **Not applicable** — zero YAML frontmatter `description` fields change.

## Test Consumer Disposition at Base `23ad4205` (`#268`)

| File | Disposition | Reason |
| --- | --- | --- |
| `tests/skills/lib/contracts/delegated-agent-call.test.ts` | **Delete** | Tests only deleted v2 `DelegatedAgentCall` / `AgentJobPacket` Zod parsers |
| `tests/skills/tests/integration/v2-agent-job-packet.test.ts` | **Delete** | Tests only deleted v2 Zod packet/handback schemas |
| `tests/skills/lib/contracts/agent-job-packet.test.ts` | **Keep untouched** | Imports frozen **v1** schemas, not v2 |
| `tests/skills/lib/contracts/milestone-initiative-lead-contract.test.ts` | **Update** | Remove deleted `AgentJobPacket`/`LeadPacket` imports, `## Typed assignment` assertion, and Zod union test; retain all Initiative Lead behavioral assertions |
| `tests/skills/lib/contracts/split-role-checker-contract.test.ts` | **Update** | Remove `verifier-contract.ts` / `reviewer-contract.ts` existence & substring assertions and `authorHistory: "none"` literal assertion; retain Verifier/Reviewer structural checks |
| `tests/skills/lib/contracts/v2-design-and-role-audit-contract.test.ts` | **Keep untouched** | Structural load-resolution and lane checks (no schema imports) |
| `tests/skills/lib/contracts/v2-sidekick-provenance-contract.test.ts` | **Keep untouched** | Structural provenance heading resolution and public-safety checks |
| `tests/skills/lib/contracts/v2-cruft-removal-contract.test.ts` | **Add (structural only)** | Verifies `practices-manage-agents/schemas/` is absent, zero `schemas/*.ts` or `## Typed assignment` references remain in `plugins/sunstack-workflow-v2/`, all 6 role charters exist with matching YAML frontmatter `name` (retained from `v2-agent-job-packet.test.ts:113-130`), all 5 delegated role charters resolve `recipient-startup.md` to an existing file, `README.md` is `<= 20` lines, and all 6 plugin/marketplace manifests agree on version |

## Retiring Semantic Cases (Not Re-Pinned as Prose Substrings)

Deleting `v2-agent-job-packet.test.ts` retires its schema-driven semantic assertions:
- `:289-335` — Verifier mode inputs (`feasibility-challenge`, `verification-skill`, `delivery-observation`, `verification-scripts`), `verificationDesign` proof basis, and `pairedImplementer` requirement.
- `:338-363` — Reviewer boundaries (`reviewTarget`, `procedure`, no authoring history, rejecting product writes).
- `:378-410` — Operator-only fallback handback (`completed` vs `blocked` evidence, rejecting foreign roles).
- `:418-482` — Reviewer `review-investigation` access shape (`protectedTargets` with location + revision, `scratchPaths`, rejecting non-reviewer roles).
- `:484-494` — Verifier `pairedImplementer` contact (rejecting collapsed `implementationLead` substitute).

Under `#268` these are **not** replaced by brittle prose-substring regexes. Instead, **Stage-2 independent review** inspects the plain-English skill files to verify every one of these rules and refusals remains intact (including Verifier dual write-scope limits, missing Verifier mode inputs, absent/substituted pair address, Reviewer authoring-history and `review-investigation` grant refusals, and Operator completed-vs-blocked fallback handbacks).

## Observed Validation Commands (Static & Structural Only)

- `pnpm --dir tests/skills typecheck` — passed (`0` TS errors)
- `pnpm --dir tests/skills exec vitest run` on all 6 v2/v1 contract suites (`v2-cruft-removal-contract`, `milestone-initiative-lead-contract`, `split-role-checker-contract`, `v2-design-and-role-audit-contract`, `v2-sidekick-provenance-contract`, frozen v1 `agent-job-packet`) — passed (`57/57`)
- `claude plugin validate .` — passed (`Validation passed`)
- `codex plugin list --marketplace sunstack --available --json` — passed (`exit 0`)
- `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` on all 7 modified skill folders — `0` errors, `0` warnings (`11` unsure from `load-call.names-when-where-and-result`)

## Open Behavioral Proof Gap (Named Honestly)

Live behavioral startup trials on fresh agents are deferred until post-merge cache refresh while installed harnesses hold `0.19.0`. Those deferred trials cover: (1) valid `{ role, files }` handoffs and invalid/malformed inputs (`files: [""]`, non-string entries, extra fields, helper-issued `role: lead`), (2) Verifier startup refusals on missing mode inputs or an absent/substituted paired Implementer address, (3) Reviewer startup refusals on authoring history or an insufficient/malformed `review-investigation` grant, and (4) Operator completed-vs-blocked fallback handbacks. Until those live trials run, all of the above runtime behaviors remain **unverified**; this gap is carried into the changelog and PR description.
