# Compose engineering design pages

An engineering design is typed records plus a project's four design pages, one per kind of meaning, reached from the project's overview. The records hold the text of each need, rule, realization, planned check, decision and assumption; each design page explains its kind's records in ordinary document flow, and the four pages run why, what, how, proof. A design page shows each need, rule, realization and planned check by id where the explanation needs it, places every assumption the project owns in a section item that the explanation links to, and links each shared assumption and each decision to its placement. Requirements, Specification, Program Design and Verification Design keep their separate meanings through their record kinds. The author chooses the order that makes the design understandable, using the documented Demistify components where a view helps.

IF the caller is presenting a `sunstack-workflow-v1` Markdown-source design, load `v1-markdown-source.md` and return its authoritative Markdown identities, named-view forms and delivery route; this recipe does not apply.

MUST load `../../../shared-references/design-documents.md` and return the four kinds of meaning, the records this page shows, and which sections explain them.

IF this run has not yet composed an engineering design page, or a section's composition is unclear, load `engineering-document-examples.md` and return the examples relevant to this page's reader questions, the components selected, and the placement of explanation, governing conditions and optional depth. Examples teach composition; the matching Demistify guide remains the authority for markup and record syntax.

## Write the explanation around the records

Open the page with a short answer-first account of who needs what outcome; follow it with the explanation, the relevant picture and the records it rests on. Treat "what question does this answer?" as a drafting check, not a printed label in place of the answer. Open each substantial section with its answer in the reader's words and put its diagram or comparison beside that explanation. Keep the conditions, invariants, failure obligations, risks and unknowns a reader must act on visible. Optional evidence and derivations may fold under a label that predicts their contents.

A section's prose says why its records matter and how they relate; it never restates what a record says. Show a need, rule, realization or planned check by id beside the prose that interprets it; an assumption sits in its section item, a decision is placed on the design's decisions page, and the prose links to either. For each substantive section, let one reader question set the size of the explanation and pair its answer with a guide-supported relational diagram or native drawn view. Use the diagram to expose the actual owners, movement, alternatives, states, outcomes or failure paths. A card or paragraph alone does not do the diagram's job. If the important relationship is not readable at the intended size, adjust a supported form, direction, label or decomposition while keeping its meaning complete. A tiny independent fact needs no manufactured diagram.

A section holds what its records and its picture cannot say. Remove a paragraph whose removal would lose the reader no decision, consequence or relationship.

Introduce a needed technical term through the action or distinction it names before relying on the short label. Keep the engineering source's canonical term, and state an exact meaning gap when the sources do not establish the distinction.

When the needs span several capabilities, name each group in reading order, say in a sentence what it serves, and show each need once in its home group. For one concern, explain it directly without a decorative group hierarchy. Program Design sections may follow component ownership or lifecycle, and proof sections may follow observable outcomes.

A Why sentence explains a consequence, pain or tradeoff; a heading paraphrase adds no Why. If the source does not establish the reason, say what evidence is missing instead of inventing it.

## Select a view for the question

| Reader asks | Useful form | Keep with it |
| --- | --- | --- |
| What do I need and why? | prose with the need records, a capability Tree or a supplied journey picture | affected user, outcome, limits and source |
| What are the things and what must hold? | entity map, the rule records with their cases | identity, cardinality, invariants, negative cases |
| Who owns what? | component tree, Board or ownership diagram | responsibilities and boundaries |
| What changes state, and what cannot happen? | state diagram or state table | triggers, guards and illegal transitions |
| What happens along this user or system journey? | sequence, state or flow diagram | why the journey matters, important transitions, outcomes and failure/recovery behavior |
| What calls what? | the source-derived call path (nested trace, `views.md`) or a sequence diagram | inputs, boundary shapes, effects and error returns |
| How will we know? | the planned check records, a Tree of need, rules and checks from the records, and an observation-path diagram when the route is not obvious | what stays unverified |
| What must I decide? | on a design page, why the decision matters to this section with a link to `decisions.html#D#` (and optional `<span data-design-status="D#"></span>`); on `decisions.html`, the current-model picture, `ex-compare`, and `ex-choice` inside `<template data-record-body>` (`../../practices-decisions/references/html-decisions.md`) | why this section depends on the decision (on the design page); recommendation, tradeoffs, payer, and consequence of waiting (on `decisions.html`) |
| What is still open? | an explicit open-question section with ordinary prose and Comments | exact unknown, decision/evidence owner and affected work |

The owning design phase decides which views are required and what they mean. This recipe chooses their presentation; the guide supplies the actual API. One view answers one question, and one component groups one thing the reader names.

## Choices, discussion and decisions

`../../practices-decisions/SKILL.md` (`references/html-decisions.md` and `references/record-and-settle.md`) owns framing owner choices, arranging `decisions.html` (`<ex-section>`, `<ex-section-item>`, `<ex-choice>`, `<template data-record-body>`, option summaries/details), keeping recommendations distinct from owner acceptance, and settling or superseding records. On an engineering design page, keep open questions without two credible options in ordinary prose with Comments, and link any relied-on decision to its placement on `decisions.html` (with optional `<span data-design-status="D#"></span>`) instead of duplicating the choice control.

## Navigation

Use ordinary links and stable section IDs alongside the page outline. Pages, the Map, and Walkthroughs are declared with the records, each node or stop targeting a record by id. Before authoring navigation, IF declaring Pages, Map, or Walkthroughs, load `../../demistify-explainer/references/typed-design.md`, `../../demistify-explainer/references/navigation.md`, and `../../demistify-explainer/references/tours.md` for their reader behavior and return the actual targets used. `SKILL.md` step 2 owns when a Map or a Walkthrough earns its place. Never manufacture a page, route or record to fill a gap in a partially authored design. An unreleased candidate uses its matching local guide and assets and is reported as source preview.

## Call paths

An existing page that already uses `ex-call-stack` keeps it and is not converted without being asked. Without a supplied source path, explain the proposed sequence with the corresponding ordinary view and label it proposed.

The page owns explanation, tradeoffs and visible open questions. The author's self-check, check receipt, reviewer/readiness state and agent routing belong in workflow state or the work account rather than on the page. A static pass establishes markup, not human comprehension or observed product behavior.

Completion: the page explains each kind of meaning it covers; the opening answers its question; each need, rule, realization and planned check shown is placed by id beside the explanation that needs it, every assumption sits in its section item and every decision links to its placement on the decisions page, and no record is restated; each view answers a reader question beside its explanation; governing conditions and unknowns are visible; choices and planned checks have honest status; links resolve to actual records and sections; and the design check and static check pass.
