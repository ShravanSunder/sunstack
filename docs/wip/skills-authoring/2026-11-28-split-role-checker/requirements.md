# Requirements: Split `role-checker` into `role-verifier` and `role-reviewer`

- **Class:** behavior-changing. It retires `role-checker`, creates two distinct role skills (`role-verifier` and `role-reviewer`), updates `practices-manage-agents`, `role-lead`, `role-initiative-lead`, `role-implementer`, and `role-operator` (closing the deferred `role-operator:12` Lead fallback from PR #245), updates the Zod schemas (`delegated-agent-call.ts`, `agent-job-packet.ts`, `implementer-contract.ts`, replacing `checker-contract.ts` with `verifier-contract.ts` and `reviewer-contract.ts`), updates `sunstack-dev/shared-references/design-documents.md:79`, and cuts over all active READMEs, `AGENTS.md` files, plugin/marketplace manifests, and v2 tests to the six-role topology.
- **Run kind:** seven ordered single-skill runs (`create` `role-verifier`, `create` `role-reviewer` + delete `role-checker/`, and `update` `practices-manage-agents` + companion `design-documents.md:79`, `role-lead`, `role-initiative-lead`, `role-implementer`, `role-operator`) landing together in one atomic hard-cutover PR.
- **Reusable behavior:** Agents directly load either `role-verifier` (paired verification, `verify-<app>` apparatus, test check, real-entry product proof) or `role-reviewer` (independent review with no authoring history, target-repo `REVIEW.md`/review-skill discovery, `review-investigation` access, map-batch and delivery review) without an artificial `role-checker` router hop or `duty` selector.

## Need and success definition

`role-checker/SKILL.md` was a 33-line router dispatching on `duty: verification | review`. Verification and review share zero procedures, zero access shapes (`write-and-execute` apparatus vs `review-investigation` scratch), zero pairing rules (paired with Implementer vs outside the implementation loop with no authoring history), and zero model catalog rows (Terra/Sol vs Sol/Opus high). Most role docs (`role-lead`, `role-implementer`, `design-review`), model-catalog sections, and the two `CheckerPacket` duty branches already separate verification from independent review.

Owner words and rulings, 28 Nov 2026 (typos fixed):
- "Does it make sense for them to be the same?" / "So if it's just a router, why is it a single role?" / "Yeah, it's fine to do as a stack." (Role-system Lead session, 28 Nov 2026; PR #245 subsequently merged to `main` at `66320d69`, so this follow-up PR branches cleanly off `main`.)
- "No pressure testing required atm." (Role-system Lead session, 28 Nov 2026)
- Deferred residue from PR #245 (`D6`): update `role-operator/SKILL.md:12` owner-conversation Lead fallback so it recognizes both `role-lead` and `role-initiative-lead`.

## Who reaches the skills and when

- **`role-verifier`:** model-invocable (`allow_implicit_invocation: true`), reached via live `{ role: "verifier", files: [...] }` commission from a Project or Milestone Lead (`role-lead`), via `requiredReads.charter: "role-verifier"`, or by explicit name.
- **`role-reviewer`:** model-invocable (`allow_implicit_invocation: true`), reached via live `{ role: "reviewer", files: [...] }` commission from a Project or Milestone Lead (`role-lead`), an Initiative Lead (`role-initiative-lead`), the owner, or a review lead whose procedure prescribes stage reviewers, via `requiredReads.charter: "role-reviewer"`, or by explicit name.
- Frozen `sunstack-workflow-v1` already has namespaced `role-verifier` and `role-reviewer` counterparts (same pattern as `role-lead`, `role-implementer`, and `role-operator`); the host selects the active workflow through its skill index.

Success:
1. `role-checker/` is deleted completely (hard cutover per `AGENTS.md`, zero forwarding stubs) and replaced by two standalone, self-contained role skills: `role-verifier` (`SKILL.md`, `agents/openai.yaml`, `references/working-with-lead.md`, `references/working-with-implementer.md`) and `role-reviewer` (`SKILL.md`, `agents/openai.yaml`, `references/working-with-lead.md`), preserving every existing verification and review invariant with zero router hop and no `duty` selector.
2. Live call and resolved packet schemas cut over cleanly: `DelegatedAgentCall` accepts `["lead", "implementer", "verifier", "reviewer", "operator"]` and rejects `"checker"`; `checker-contract.ts` is replaced by `verifier-contract.ts` (`VerifierPacket`) and `reviewer-contract.ts` (`ReviewerPacket`); `ImplementerPacket` renames `pairedChecker` → `pairedVerifier`; `AgentJobPacket` composes `[LeadPacket, VerifierPacket, ReviewerPacket, ImplementerPacket, OperatorPacket]` directly without a nested `duty` union.
3. All active v2 references and callers cut over cleanly with zero forwarding stubs: `implementer-checker-pairing.md` → `implementer-verifier-pairing.md`, `working-with-checker-verification.md` → `working-with-verifier.md` (in both `role-lead` and `role-implementer`), `working-with-checker-review.md` → `working-with-reviewer.md`, plus updated `practices-manage-agents` (`SKILL.md`, `recipient-startup.md`, `delegation-examples.md`), `role-lead` (`SKILL.md`, `accepting-work.md`, `working-with-implementer.md`), `role-initiative-lead/SKILL.md`, `role-implementer` (`SKILL.md`, `working-with-lead.md`), `role-operator/SKILL.md:12`, and `sunstack-dev/shared-references/design-documents.md:79`. (`design-review/SKILL.md` was inspected and already commissions a `🔎 Reviewer Sidekick` with no `role-checker` dependency.)
4. All active plugin manifests (`.claude-plugin`, `.codex-plugin` including `interface.shortDescription`, `longDescription`, `defaultPrompt`, `.cursor-plugin`), marketplace manifests, root `README.md`, `plugins/README.md`, `AGENTS.md`, `plugins/sunstack-workflow-v2/AGENTS.md`, `plugins/sunstack-workflow-v2/README.md`, `plugins/sunstack-dev/README.md`, and tests agree on the six-role topology (`sunstack-workflow-v2` `0.11.0`, `sunstack-dev` `3.10.2`), and frozen `plugins/sunstack-workflow-v1/` remains untouched.

## Authoring basis

`user-directed intent` (owner asked why `role-checker` was a single router role and confirmed splitting it in a follow-up PR; live pressure testing waived by owner).

## Non-goals

- Changing the behavioral rules of verification or independent review (all four verification work modes, test check, product proof, `REVIEW.md`/repo review-skill discovery, `review-investigation` access, map-batch vs five-condition delivery admission, and review-lead stage-reviewer commissioning remain semantically intact).
- Modifying frozen `plugins/sunstack-workflow-v1/` files or `owner-decision-brief.md`.
- Running live pressure-test evals in this PR (waived by owner).
