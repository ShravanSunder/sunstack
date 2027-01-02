# Overview pages: the initiative home, a project overview and a decisions page

This reference owns the page contract for three page kinds: a typed initiative's home, a typed project's overview, and a decisions page (the initiative's, or a standalone project's). It says which regions each page holds, in which order, what each shows and where its content is generated from. It defines no element or attribute. The vendored Demistify guide at step 2's binding owns those, so each region here is named by its role, such as "the generated milestone view" or "the details card a node opens".

Expected inputs: the page kind; the design's records and the files the typed check generates; when revising, the existing page and what the request asks to change.

Return at step 1: the page kind, then each region in order with its content, its authoritative input (the records it shows) and its expected generated projection (the file or view the typed check generates for it), with a projection that doesn't exist yet recorded as pending, with its evidence; each carried region with its reason; and, on an initiative surface (the home, a member project's overview, the initiative's decisions page), the Map's source or its pending projection. Return at step 2, through the guide loads below: for each composed or revised region, whether its projection and its component are both available, and the component, or the gap the fallback rule gives; and, on an initiative surface, the Map's source or its gap.

Complete when every region of the page kind is listed in order with its input and expected projection, or its carried reason; each composed or revised region has its component or a named gap; on an initiative surface, the Map has its source or its gap; and no region you composed or revised holds a fact about where the work stands that you wrote.

## The model

An overview page is a view over the records. The records are the single source of truth for where the work stands; the page arranges generated views of them and adds only the explanation around them.

- **Generated, not written.** Every fact about where the work stands, in a region you compose or revise, comes from a generated source. That covers a status, a count, a ring, membership in a milestone, a dependency, or a list of deliverables, decisions or work logs.
- **Each page kind opens on its primary view.** The initiative home opens, after its header, on its milestone and project pictures. A project overview opens on its deliverable graph. A decisions page opens on its open choices. In a picture whose nodes open details, clicking a node shows its details beside the picture, with a link to the item's own page.
- **One hierarchy of links.** The pages link down it and never copy below themselves:

```text
initiative home
├── project overview  (one per project)
│   └── its four design pages: Requirements, Specification, Program Design, Verification Design
├── decisions page    (linked from the home and from every project overview)
└── work logs         (dated, linked from both)
```

The same generated initiative Map serves the home, every member project overview and the decisions page. The Map is the navigation panel, not a picture. Return its source, or its gap, separately from the details cards.

Milestones, projects, deliverables and the decisions ledger mean what `../../../shared-references/design-documents.md` says, and live where it says; this reference shows them and defines none.

## Status

A status in a region you compose or revise is one of four words: **Not started**, **In progress**, **Blocked** or **Done**. A blocked item's reason sits beside it ("Blocked · waits on DEL-07", "Blocked · check V3 failed"). A computed internal state, such as `awaiting-verification`, appears only as that reason. The page has one status key, and the same four colours mean the same thing in chips, diagram nodes and sidebar cards.

A group's status rolls up from its members: all Done gives Done; any In progress gives In progress; otherwise any Blocked gives Blocked; otherwise Not started.

On the initiative's pictures, a milestone or project node carries its title on one line and nothing else. Its state shows through colour, shape and border from the status key.

## The initiative home

| Region, in order | What it shows | Generated from |
| --- | --- | --- |
| Header | the title, the initiative's progress ring, the one status key | the initiative's generated view |
| Milestones | the milestone chain as a Mermaid flowchart: milestones in order, a release milestone as a hexagon, the first open milestone with a thick border | the generated milestone view |
| Projects | the projects grouped by initiative level, with an arrow only for a live project-to-project dependency the records hold, never for order alone | the generated project dependency view |
| Project status | one table: status chip, project, its milestones, its ring | the generated initiative view |
| Pending decisions | every pending decision (open owner choices, and agent decisions the owner has not reviewed), as a direct link to its placement on the decisions page, ordered by milestone and then urgency | the generated decision records |
| Work logs | the dated logs, newest first, as links | the registered work logs |

When the initiative declares no milestones where `design-documents.md` says they live, leave out the Milestones region and the milestone grouping in project cards. That is a deliberate omission, not a gap. When milestones are declared but the binding cannot show them, leave the region out and return the gap.

IF the page is an initiative home or the initiative's decisions page, load `../../demistify-explainer/references/typed-design-initiative.md` at step 2's binding and return the released component for each composed or revised region, or its gap. A standalone decisions page uses `../../demistify-explainer/references/typed-design.md`.

## The sidebar cards

Clicking a milestone opens its card in the sidebar, with its deliverables grouped by project. Clicking a project opens its card, with its deliverables grouped by milestone and ending with a link to the project overview. The two cards mirror each other.

A card holds, in order: the title with its status tag, a one-line summary, the ring, the deliverables under each group with their status chips, then the link. The title appears once, and the card adds no frame of its own inside the panel. The library owns the panel's look: its width, its header and its greys.

IF the page has sidebar details cards, load `../../demistify-explainer/references/inspection.md` at step 2's binding and return the details-card component and what its content takes.

## The project overview

| Region, in order | What it shows | Generated from |
| --- | --- | --- |
| Deliverable picture | a directed graph from each prerequisite to its dependent, coloured with the status key; clicking a deliverable opens its details in the sidebar | the generated deliverable dependency view |
| Design pages | links to the design pages the project registers, naming any of the four not yet registered; never an invented path | the project's registered Pages |
| Pending decisions | a link to the decisions page, filtered to this project | the generated decision records |
| Work logs | the dated logs, newest first, as links | the registered work logs |

A standalone project has no home and no milestone layer. Its overview links its design pages, and its decisions sit on its own decisions page, with no initiative filters.

## The decisions page

The decisions page is the one placement for every decision in its scope, settled ones included, in the guide's decision components, each in the section item its state implies. Its open choices and the agent decisions the owner has not reviewed are its prominent views. Each decision keeps its existing record ID, and nothing is renumbered to move it. On an initiative's decisions page that is its project- or initiative-qualified ID as it is (`billing/D7`, `initiative/D3`); on a standalone decisions page, its unchanged local ID (`D2`). In an initiative, the page filters by project and by milestone, and hides archived and superseded items from open choices by default. Every other page that relies on a decision links to its placement here. An overview shows only pending decisions (open owner choices, and agent decisions the owner has not reviewed) as links.

IF the page is a decisions page, load `../../practices-decisions/references/html-decisions.md` (unless already supplied by `practices-decisions`) and return each decision's placement in its section item under its existing record ID (on an initiative's decisions page, the project- or initiative-qualified ID as it is; on a standalone decisions page, the unchanged local ID such as `D2`), its `<template data-record-body>` contents, and the sections the page declares.

## When a projection or a component is missing

Never write a status, count, ring, membership, dependency or list by hand in a region you compose or revise. The excuse to catch: "the component isn't released yet, so I'll build this region by hand for now." A hand-built region is a second copy of the records. It is stale at the next record change, and nobody regenerates it.

At step 2, a region's generated projection may not exist yet, or the binding may have no component for it. Never write or edit the projection file by hand. Either way, reuse a released generated view only for the obligation it actually preserves, and place a whole-page generated view at most once. When no compatible view exists, leave the region out and return its gap, for example "this binding has no generated milestone chain; the region is left out". Never fill the region with a screenshot or an export of another page's picture.

These checks (generated source, the four status words, component or gap) apply to the regions the request asks you to compose or change. A region the page already carries and the request leaves untouched is carried: name it with its reason, and none of those checks applies to it. The binding's ordinary page checks still run on the whole page. Migrate a carried region only when its generated view ships and a request asks for it.

- "Revise the project status table" makes the table yours: it comes under the generated four-word contract, or its gap.
- "Add the work-logs link" leaves an owner-approved hand-made table, still showing an old `awaiting-verification` chip, carried with its reason.

## A worked example

An illustrative initiative has four projects (sign-in, billing, exports, admin) and two milestones, "first paying customer" and a release.

The bad page:
- has a hand-written status row, "Billing · 3/5 · awaiting-verification";
- has a Projects node labelled "Billing (blocked on D4)";
- copies two settled decisions in full onto the home.

The good page:
- has the regions in order, each from its generated view;
- shows billing's chip as "Blocked · waits on DEL-03";
- links billing's node to its card, which groups its deliverables by milestone;
- links the pending decisions into the decisions page;
- returns one gap: "this binding has no generated milestone chain; the region is left out".

Asked only to add the work-logs link to the bad page, the author adds the link, carries the hand-written table with its reason, and changes nothing else.

## Stop

Complete when every region of the page kind is listed in order with its input and expected projection, or its carried reason. After step 2, each composed or revised region has its component or its named gap and uses the four words, and on an initiative surface the Map has its source or its gap; a standalone page has no Map obligation. No region you composed or revised holds a fact about where the work stands that you wrote.
