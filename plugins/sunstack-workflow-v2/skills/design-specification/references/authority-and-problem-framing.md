# Authority and Problem Framing

This reference owns source classification, decision authority, consumer framing, and the current/desired observable gap.

Expected inputs: bounded request, current artifact when revising, candidate sources, repo instructions, and known decision makers.

Return in workflow order:

1. Artifact boundary, consumers, decision authority, governing-source identities/classes and current applicability, confirmed goal boundary, and accepted-requirements recovery.
2. After the caller completes problem modeling, the complete authority/problem model with current reality, desired gap, important decisions, conflicts, and evidence gaps.

## Classify Sources

```text
normative      authorized requirement or binding constraint
observational  evidence about current behavior, cost, or need
advisory       recommendation, prior art, or candidate direction
conflicting    sources disagree and authority must be resolved
unknown        provenance or decision power is unclear
```

Code proves current behavior; it does not automatically prove desired behavior. External documentation can be normative for a mandated platform contract and merely advisory for a product choice. A prior specification remains normative only to the extent its authority and current applicability still hold.

Good:

- “The published protocol requires duplicate request IDs to return the original result” is normative when that protocol governs the product.
- “The current handler retries twice” is observational until an authorized compatibility promise adopts it.
- “Library X recommends optimistic updates” is advisory unless the product contract mandates that behavior.

Bad:

- treating the most detailed source as the most authoritative;
- converting current implementation accidents into requirements;
- presenting an author recommendation as a user decision;
- using “industry best practice” without transfer assumptions.

## Frame the Problem

Classify affected people before describing the gap: end users, developer users consuming an API/CLI/SDK, customers or buyers, operators, and downstream agents may carry different jobs, evidence, authority, and constraints. Preserve customers as stakeholders even when they never operate the surface; do not erase their need or fabricate a direct-user journey.

Good: “Analyst class exports weekly for compliance; support tickets show the current export misses the deadline; the operations owner authorizes the desired timing.”

Bad: “Users want exports,” or treating a buyer as generic decision authority without capturing the buyer's need and affected outcome.

Describe:

```text
consumer or operator
current observable journey
failure, cost, or missed outcome
boundary where it is observed
evidence and freshness
desired observable difference
hypotheses that remain unproven
```

Separate symptom, cause, and requested mechanism. The specification may state an observable problem without proving implementation root cause. It may not use an unproven root cause to authorize product behavior.

## Admit Or Materialize Requirements

The minimum accepted Requirements source contract is:

```text
source identity
inspectable location when a human must verify the source
affected user and stakeholder classes
capability list (key, owner's name, one-line purpose) and each row's one home capability, when the needs span two or more capabilities
stable U identifiers
need or outcome and why it matters
row-level evidence and producer-owned authority state
priority and priority assigner
unresolved hypotheses
```

Do not require an equivalent source to reproduce the pathfinding document shape. Inspect row-level evidence and producer-owned authority independently, then classify the source itself in the governing-source inventory using Classify Sources above.

### When owner meaning is unwritten

IF important user or stakeholder meaning is unwritten, or an authoritative source cannot settle required Requirements or Specification meaning, use `sunstack-dev:discuss-pathfinding`, record which of those two homes owns the missing meaning, and return the complete record, record identity and rows, goal boundary checked against *Confirm the Goal Boundary* below, explicit confirmation or correction by the authorized owner, refusal or fallback result, and exact gaps. Consume pathfinding's complete return as input without creating a second Requirements record or re-asking an already confirmed decision; keep any absent required field as an exact gap and classify the record in the governing-source inventory.

If the user declines extraction, reassess the remaining sources: continue when an alternate authoritative source exists; return `decision-needed` when owner meaning is missing; return `evidence-blocked` when necessary evidence is missing; keep only non-blocking uncertainty as a visible hypothesis gap. Decline itself selects no terminal label, and a hypothesis never authorizes a normative requirement or `locally-ready`.

Only rows whose producer-owned authority state is `authorized` are normative-eligible. Observational evidence can prove a current pain without authorizing desired product meaning. Advisory and unresolved rows remain visible inputs or gaps.

Choose exactly one Requirements identity:

```text
one qualifying authoritative Requirements source exists
  -> admit and reuse that identity

settled authoritative meaning exists but has no qualifying Requirements home
  -> write need records from that meaning

owner meaning is unwritten or undecided
  -> use discuss-pathfinding and consume its returned record
```

Qualification requires the minimum source contract, an inspectable location when a human must verify it, current applicability, and authority sufficient for every normative-eligible row. A governing source titled “requirements” does not qualify when it actually serves as the observable Specification contract or collapses both roles.

Normalization organizes already-settled authoritative meaning into the minimum contract. It may preserve explicit gaps, but it may not ask, answer, infer, or confirm missing owner meaning. Route such meaning through `sunstack-dev:discuss-pathfinding`, then consume the returned clarification in the Requirements or Specification home that owns it.

Never write duplicate need records when a qualifying Requirements identity already exists.

Good: a mixed record retains observational and hypothesis rows while requirements cite only authorized U rows.

Bad: assigning one aggregate authority label to a mixed record, silently promoting evidence to authority, discarding stakeholder rows because no journey applies, or duplicating an admitted Requirements source.

## Confirm the Goal Boundary

Before normative derivation, inspect the confirmed goal boundary returned by `sunstack-dev:discuss-pathfinding` or established by an equivalent authoritative governing source:

```text
primary customer, developer, contract, or library goal
affected classes and outcomes
existing behavior or foundation to reuse
actual missing capabilities or observable differences
allowed and protected system or capability surface
owner-set repository, package, fork, or module limits when material
explicit non-goals
acceptable complexity and the machinery that reopens scope
acceptable outcome-level evidence
unresolved owner choices or evidence gaps
```

Apply these rules without designing internal components:

- Distinguish the current foundation from the missing outcome.
- Ask which repositories, packages, forks, or modules may change when the owner already has such a limit or leaving it open could materially expand the work.
- Record a package answer as an implementation boundary, not as product behavior or permission to invent internal structure.
- Otherwise preserve the higher-level system or capability boundary for `design-program` to realize.

Good: “extend the existing runner for the confirmed customer scenarios; package A may change, package B is protected; no run database, certification, or cross-run governance.”

Bad: “production-ready and complete,” which cannot reject adjacent machinery.

Prefer the exact current model already confirmed by its authorized owner. If no current authoritative source establishes the complete boundary, return its exact missing fields through `sunstack-dev:discuss-pathfinding`; `design-specification` does not establish or confirm the boundary itself. Silence, delegation, vague assent, and the author's own restatement do not confirm the goal boundary. A requirement outside the confirmed goal boundary returns the exact owner decision needed.

## Recover And Compare Accepted Requirements

Use this precedence:

```text
current owner-confirmed requirements record plus confirmed goal boundary
  -> otherwise last inspectable owner-accepted governing source
      -> otherwise authority conflict and decision-needed
```

Mutually narrowed current requirements, specification, or design-program files never establish the baseline by themselves. Reuse the existing identities and links for:

- affected classes and stable U, E and R identities;
- priorities and assigners;
- named variants such as skills or scenarios;
- customer defaults;
- observable contracts, constraints, and proof obligations.

Do not create a separate ledger or duplicate document. Compare stable identities, coverage, and authoritative meaning. Every removed or superseded item needs explicit owner authority. Accepted-requirements coverage is returned state, derived from record ids (each accepted identity's record id, owner-authorized supersession, or gap), never written into the design. A count or an assertion that coverage is intact is not coverage evidence.

Good: a simplification removes five mechanisms while every accepted user, variant, default, scenario, contract, and proof obligation remains covered.

Bad: a coherent Upload-only Requirements and Specification set is treated as the baseline after both artifacts silently lost the other five accepted skills.

Stop when the current confirmed source or the last accepted baseline establishes the complete set and all conflicts are resolved. Return the recovered set and coverage gaps; never guess through missing authority.

## Resolve Authority

Look up facts first. Ask only for decisions legitimate sources cannot make.

For a load-bearing decision, record:

```text
decision
authorized decision maker
options
recommendation and evidence
gain / cost / foreclosed choice per option
deferral consequence
durable decision source or current confirmation identity
```

A paraphrase by the author is not evidence that a user chose it. Vague assent, delegation, silence, or topic change does not settle the branch.

Wording an agent wrote and the owner selected, said yes to or approved is the owner's acceptance of agent wording, not the owner's words; record it as an `owner-accepted` design item and keep any reading beyond it as the author's own assumption (`design-documents.md` owns the shape).

Bad: "The owner decided the model chooses unit boundaries (owner, 13 Nov)." The owner selected an option an agent wrote ("Every rule, J1 and the core-skill rules alike, gets candidates, then a Jev selection, then units the same way."); "the model chooses unit boundaries" is one reading of it.

Good: the selected option as an `owner-accepted` decision quoting its exact words, and "Jev chooses where units start and end" as a separate open assumption that names it in its sources, with the records that depend on it naming the assumption.

Complete when:

- every important source is classified;
- every product decision has inspectable authority or an exact gap;
- user and stakeholder classes remain distinct;
- normative-eligible rows are identifiable by stable U identifier;
- one qualifying Requirements identity is admitted or written as need records without duplication or invented owner meaning;
- the goal boundary is established by `sunstack-dev:discuss-pathfinding` or an equivalent authoritative governing source and explicitly confirmed or corrected by the authorized owner;
- the accepted requirements set is recoverable and compared;
- the current/desired problem is observable without assuming the solution.
