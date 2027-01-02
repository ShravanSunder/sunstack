# Design Documents

A design carries four kinds of meaning. They stay distinct whatever component a reader uses to see them, and each has its own record kind.

| Meaning | Question | Owns | Record |
| --- | --- | --- | --- |
| Requirements | Whose need and outcome are authorized? | users, needs, outcomes, priorities, limits and source authority | need |
| Specification | What observable behavior must hold? | domain entities, identity, relationships, invariants, obligations, thresholds and authoritative references | rule |
| Program Design | Which owners, contracts and mechanisms realize it? | entity bindings, structure, interfaces, state, calls, failure and observation seams | realization, and the decisions agents make |
| Verification Design | How will each obligation be shown to hold? | evidence route, target, journey, passing condition, reuse and limits | planned check |

The Lead authors governing meaning. Downstream work returns a gap instead of silently changing what another kind owns: unmade need means `requirements-gap`; changed observable meaning means `specification-gap`; a missing observation seam means `program-design-gap`; missing proof strategy means `verification-design-gap`. `phase-return-tokens.md` owns those payloads.

## Domain meaning and realization

The Specification defines the nouns its obligations use, on the page, for each noun two readers could read differently: a stable `E` identifier, the canonical term, the hardest-case identity rule, relationships and cardinality, invariants and observable states. It does not bind them to a package, type, schema, table or wire shape. Program Design consumes those meanings and owns that binding. Missing or wrong entity meaning returns upstream.

## Records hold the text; the page explains

A typed-records project has an overview, four design pages, one for each kind of meaning (Requirements, Specification, Program Design, Verification Design), and the decisions page its decisions are placed on (its own when standalone; the initiative's in an initiative), registered in its Pages. In a phase's inputs and returns, "the project page" names that set, addressed by its overview's path: the overview, the four design pages and the decisions page it links, with each section or placement on the design page of its kind; a phase's "the page's why, what, how or proof part" is the design page of that kind. The records are written with the project SDK's helpers (`defineNeed`, `defineRule`, `defineRealization`, `defineCheck`, `defineChoice`, `defineRuling`, `defineAssumption`, `defineDeliverable`, gathered by `defineDesign`), which `demistify design types` generates; the guide's `typed-design.md` at the page's binding owns their fields, files and commands.

When a project's records cover more than one subject (a capability, a component, a protocol), each subject's records live in their own `records/<subject>.ts`, which `design.ts` imports; a single-subject project keeps them in `design.ts`. An agent working on one subject then opens one file. Name the subject by the capability or part the owner already uses, never an invented grouping. A realization or planned check that spans subjects lives in the file of the first rule it names. Standalone projects keep decisions, assumptions and deliverables in their own project files. In a multi-project initiative, project-local structural decisions, assumptions and deliverables remain in their project files as the guide shows, while shared, cross-project, and milestone-level initiative decisions live in one canonical ledger (`docs/initiatives/<slug>/initiative-decisions.ts`, referenced as `initiative/D<n>`, using the guide's `DesignDecision` schema without extra non-schema fields). Projects link to shared decisions by qualified ID without keeping duplicate copies, and milestone linkage lives in the active milestone map (`initiative.ts` once supported, or interim `milestones.ts`). When a Lead takes a cross-project or milestone-level one-way door to the owner, the owner's decision is recorded there.

| Home | Owns | Never holds |
| --- | --- | --- |
| Typed record | the text of a need, rule, realization, planned check, decision or assumption, and its links | explanation or diagrams |
| Page | explanation and diagrams, and where each record is shown | a copy of a record's text |

- A record is the only home of its text; the page never restates it. A need, rule, realization or planned check is placed by id beside the prose that explains it, or not at all. A project's own assumptions are placed in section items on its design pages; an initiative's shared assumption is placed once, on one declared initiative page, as the guide's `typed-design-initiative.md` shows. Every decision in scope, settled ones included, is placed once, on the decisions page of the design's top level: the initiative's, under its existing qualified ID, or a standalone project's, under its local ID. Every other page that relies on it links to that placement. The library moves each placement to the section its state implies; the page declares those sections once, as the guide shows. Prose that relies on a decision or assumption links to it. A placement is the record's anchor, so it carries no hand-written `id` or `title`; a page that names an unknown record id fails the check. The guide owns the markup.
- A rule is one sentence. Its threshold, target constraints, reference and worked examples go in its cases.
- A rule names the needs it serves; a realization and a planned check name the rules they address; a rule, realization or check names the decisions that govern it and the assumptions it relies on. Those links are the trace. The design check reports a scoped rule with no need or no planned check, and a need a `core` deliverable lists that none of its rules serves; each gap holds that deliverable from acceptance. It also prints design notes, which hold nothing, for a need no rule serves and for a rule no realization names, and `brief` prints a deliverable's rules, realizations and checks.
- A deliverable is `core` or `later`. A `later` deliverable is an id and a title, listed and not checked; only `core` work gets rule, realization and check records; a project with only `later` deliverables may hold need records only.
- The four design pages run why, what, how, proof, in that order; a long design page splits by capability.

The page fills its record placements from files the design check writes with `--write`; git ignores them. Before handing a page to a reader, run the check with `--write` and give the page's link and its opening method: a static server, or from disk, where records show but shared navigation and delivery tables do not. Say in the hand-over that the reader runs that command after a fresh checkout and after pulling record changes; otherwise the page shows missing record text, or old text with no warning.

Reuse an admitted authoritative Requirements identity rather than copying it. Pre-existing sources remain where they are unless migration is commissioned. Chat-only work keeps the four kinds as separately labelled parts of the response.

## Group needs by the capabilities readers recognize

A capability is a user-recognizable part of what the system does, with the owner's name and a short purpose; its confirmed list is owner meaning. When several capabilities matter, the page shows each group in reading order, names its purpose, and shows each need once under its home capability. A single-concern design needs no capability level. Components and stores are Program Design's decomposition, not capability names.

A rule can serve several needs; a realization can address several rules; one planned check may cover several rules. Moving a need between groups does not change its id.

## What the page must explain

| Meaning | The page explains |
| --- | --- |
| Requirements | who is affected, their job, the pain and the outcome; capability grouping when it applies; open owner meaning, plainly labelled |
| Specification | the entities two readers could read differently; the context a rule needs to be read correctly |
| Program Design | owners and their interfaces, each `E` binding, states and legal transitions, the current and proposed paths, and failure, each with a diagram where structure needs one |
| Verification Design | the observation path for a check whose route is not obvious |

These are content requirements, not headings. Each governing condition, timing or ordering condition and failure obligation stays visible beside the content it governs; optional rationale and evidence may fold under labels that name them.

## Links and shared ideas

Each fact is stated once: a record's text in its record, an explanation in its section. A link is not a second fact. Shared concepts such as identity or authorization have a home and a picture there, and other sections link to it.

Navigation (Pages, Map, Walkthroughs) is declared with the records and follows the matching bound guide; a Map node or Walkthrough stop targets a record by id, and the record's placement on the page supplies the link. `presentation-html` owns when a Map or a Walkthrough earns its place. A page not yet authored stays absent; do not invent a record or section to fill it.

When a material decision changes, reconcile the records it governs, any explanation or diagram that depends on it and the planned checks. Check the content by asking what need it serves, which invariant matters, what fails and how recovery works, what remains undecided, and which check decides whether the rule holds. Each answer should lead to a record or a visible section; unexplained disagreement remains open rather than being normalized silently.

## Choices, open discussions and settled meaning

An open question names the missing meaning or evidence, who can settle it and which work depends on it. Discuss it in normal page flow with its evidence. Once at least two credible options exist, each saying what it gains and what it costs, and an owner answer is needed, it becomes an open choice record. Options nobody would pick, or options without consequences, are not credible; until real ones exist the question stays in prose, naming what is missing and who can settle it. Keep the recommendation, the author's selected answer and the owner's decision distinct; nothing becomes authorized because an agent preselected it or the reader was silent.

`../skills/practices-decisions/SKILL.md` owns authority checks, door classification, the owner-decision brief, HTML placement on `decisions.html` (`references/html-decisions.md`), and the full recording, auditing, ranking, and settlement procedure (`references/record-and-settle.md`).

## Assumptions and decisions the author made

An agent's words are not the owner's words, and the moment to say whose they are is the moment you write them. Each relied-on choice (`D<n>`), ruling (`D<n>`), or assumption (`A<n>`) is written as a typed record in the same edit as the statement it governs, with stable id, kind, and source-backed authority (for decisions) or open/resolved status (for assumptions); open assumptions hold acceptance of dependent work. `../skills/practices-decisions/references/record-and-settle.md` (loaded below) owns the exact authority states, actor roles, weights, sentence triggers, nudge labels, ranking, and settlement rules.

- **List generation:** the list of design items and every chip, section placement, state, and date are generated from the records; nobody writes them by hand.
- **One home:** prose that relies on a design item links to it and says why it matters here, never restating what it says.
- **Full recording, nudge, ranking, and settlement rules:** MUST load `../skills/practices-decisions/references/record-and-settle.md` and return each item's authority, weight, sentence-support check, nudge labels (`ok` or applicable labels), priority ranking, and settlement or supersession edit. Bring high-ranked items that need the owner as decisions through `../skills/practices-decisions/SKILL.md`, one at a time.

## Call paths

Call paths remain Program Design meaning. `presentation-html`'s `views.md` owns the source-derived call path that shows them; never fabricate frames or bindings.

## Plans and deliverables

A typed initiative organizes work across three distinct concepts:

- **Project:** a full-stack capability or domain design home (one design with its own records and page, never a horizontal stack layer such as "backend" or "frontend").
- **Deliverable (`project/DEL-nn`):** a buildable slice (`core` or `later`) over its project's records. Several deliverables share one design; each deliverable names the needs, rules, realizations and checks in its scope and creates no new design fact.
- **Milestone:** an ordered vertical chunk of `core` deliverables across projects achieving one specific runnable outcome, never a 1:1 rename of a project bucket. Every `core` deliverable in a milestone-based initiative belongs to exactly one Milestone (zero orphans); `later` and owner-retired deliverables are accounted for separately.

**What is designed:** a project with only `later` deliverables keeps to its needs until one becomes `core` or the owner asks for its design. That is scope, not order: any `core` deliverable can be designed, planned and built.

**Where milestones live:** in `initiative.ts` once Demistify supports them. Until then in an owner-approved stand-in, `docs/initiatives/<slug>/milestones.ts`, an ordered list with each milestone's id, runnable outcome, qualified `core` deliverable IDs (`project/DEL-nn`), status, and links to the `initiative/D<n>` decisions that govern it. Record the stand-in as an open assumption that closes when `initiative.ts` can hold milestones.

**What order means:** milestones and project numbers say what the owner wants first. They hold no design, plan, build or review. A deliverable depends only on another whose result it uses, and its `blockedBy` record is the one home of that, whichever project or milestone the other is in. `blockedBy` holds acceptance: this deliverable can't be accepted before that one. Whether it can begin now, usually on top of the unfinished one, `work-order.md` decides. An order warning from the check about project numbers is a note for the owner and holds nothing. The guide's `typed-design-initiative.md` owns the initiative files, qualified references, and commands.

The actual caller owns delivery sequencing; this reference adds no orchestration stage. `canonical-implementation-plan.md` owns the plan's shape and home.

## Handoffs and completion

Pass the page path, the deliverable id and the record ids involved, with current phase state and gaps. A proof seam is not a planned check. A planned check is not an observed result. The records' links carry a need through its rules, realizations and planned checks, including shared parts; nobody restates them to make the path followable.

`diagram-rendering-and-fallbacks.md` owns medium, the design check, freshness and proof limits. `presentation-html` owns which component shows what, examples and checks. The design phases retain their own engineering standards and local self-checks; a pretty page, valid markup or a review verdict alone does not establish behavior.
