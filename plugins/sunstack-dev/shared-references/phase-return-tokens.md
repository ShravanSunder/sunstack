# Phase return tokens

When a phase, practice, or shared reference must send work elsewhere, it returns one token with its payload instead of naming the next skill. The caller resolves the token.

| Token | Payload |
| --- | --- |
| `requirements-gap` | the missing owner meaning, evidence |
| `specification-gap` | the missing observable obligation, evidence |
| `program-design-gap` | the structural gap, evidence |
| `verification-design-gap` | the requirement with no proof strategy, evidence |
| `ready-for-planning` | reviewed design identities |
| `plan-defect` | plan anchor, defect, evidence, and the plan's existing `originating planner` field, which records who wrote the plan |
| `ready-for-implementation` | plan path and revision |
| `ready-for-review` | diff, proof, and assessment |

A Specification gap (missing observable behavior, contract, or proof obligation), a Program Design gap (missing structure or observation seam for an accepted Specification), and a Verification Design gap (a requirement with no proof strategy) stay three tokens; do not merge them.

## Resolving a token

- When an orchestrator invoked the work, the orchestrator maps the token to the next skill in its own `SKILL.md`.
- When the work ran directly, the Lead maps the token through its role's phase-token table or the host's skill index.

Mapping names the next owner; it does not widen the requested task. A request that asked only for this step ends with the returned token and its payload, and the next owner starts only when the requester asks for it.

Complete when the return carries exactly one token, its full payload, and no named next skill.
