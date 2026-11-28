# Requirements: the overview page convention

Revision 6 (after implementation review round 1: one decision-placement rule for both shapes; chat-only readiness; projection sequencing). The owner has since decided to keep current decision IDs (see "Settled before this revision").

## The change

- **Class:** `behavior-changing`. Every run alters a main path or the rules a reference teaches; no description changes.
  - **Run 1** (`presentation-html`, with the shared reference `design-documents.md` as a companion surface) adds an `IF` branch to step 1 and the new reference it loads (`references/overview-pages.md`). It changes step 3's return and completion, the page-contract scope at `SKILL.md:10,18,68`, and the decision-placement wording in `SKILL.md` and `engineering-documents.md`. It also changes `design-documents.md`'s page, placement and "project page" rules.
  - **Runs 2 to 4** (`design-specification`, `design-program`, `design-verification`) change each phase's statement of where its records sit and which design page its composition call writes. Run 3 also changes `design-program`'s binding-table home and its self-check's known-gap pointer.
  - **Run 5** (`design-review`, with the workflow-v2 `README.md` as a companion) changes the review's intake, its per-mode page reads, its placement check and its binding-warning disposition.
- **Run kind:** `update` for every run. An optional run 6 adds `presentation-html` page nudges.
- **Existing owner of the behaviour:** none. The search covered `plugins/sunstack-dev`, `plugins/sunstack-workflow-v2` and `plugins/skill-authoring` for "initiative home", "project overview", "overview page", `ex-initiative-overview` and `ex-project-overview`. The only hit is `role-lead/SKILL.md:31`, which sends the initiative overview to `presentation-html` without saying what it holds.
- **Baseline:** main at `a47226a4` (sunstack-dev 3.10.0, workflow-v2 0.9.1).
  - `presentation-html` step 1 has no branch for an overview page.
  - Step 2's status-block branch loads `work-account-forms.md`, which says "a status table of pieces of work belongs on a hub, project or work-account page" and teaches a native table. Step 4's compact-status branch loads `identity-timing-row.md` ("status is authored meaning"). Both defer only to "a calling skill's page contract", so on an overview page they teach a hand-written status table.
  - Six homes say a project has one page: `design-documents.md:20` ("One project has typed records and one page"), `engineering-documents.md:3` ("one page per project"), `design-specification/SKILL.md:12` ("on one project page"), `design-verification/SKILL.md:12` ("on the same project page"), `design-review/SKILL.md:14` ("explained on its one page") and `sunstack-workflow-v2/README.md:37` ("on one project page"). Phase returns name "the project page" in the singular (`design-specification:92,285`, `design-program:61,268`, `design-verification:123`, `plan-implementation:32`).
  - `design-program/SKILL.md:232` puts the binding table "on the page that holds the entity definitions", because the design rule reads binding rows "only there, on the same page". The real four-page projects define entities on `specification.html` and bind them on `program-design.html`: harness-contract, link-calls and mac-side each have 8 to 10 entity definitions on the first page and their `id="bindings"` on the second, counted in the Central/Mac design worktree this run.
  - Decisions are placed in section items on the project's own page (`design-documents.md:29`, `engineering-documents.md:15,43`, `SKILL.md:10`).
- **Reusable behaviour:** these skills help agents reliably build an initiative's home, a project's overview and a decisions page in one shared, record-generated shape, and keep each decision in one place, whenever they compose or revise those pages.

## The need

Agents building typed design pages keep writing different, hand-made overviews. On 28 Nov 2026 a lead wrote a project's four-document design home as plain HTML, outside the typed system and the convention (reported in the Demistify Lead's commission). The owner spent 26 to 28 Nov deciding one convention with the Demistify Lead, the Sol Lead and Neon (the Initiative Lead). No skill teaches it yet.

The owner's words on why (owner-words export `owner-words-sol.txt`, typos fixed):

- "I thought I was building a convention." … "Inventory what I said, then actually follow the system. Make sure there's a system." (2026-11-28T02:28)
- "1. I want the convention. 2. I want skills from the other lead, the Claude you were working with, on the convention. … 3. I want components to support the conventions and aid it, or have composition components." (2026-11-28T02:32)
- "We need to make sure the styling is consistent when other agents do it, without depending on the skill to ensure this." (2026-11-27T02:48)
- "I decided that only open decisions, or decisions an agent made that I haven't reviewed, should be in the overview; the rest is just a direct link to that section." (2026-11-26T18:20)
- "We should only link to the project overview page." / "Then the project overview page has the rest." (2026-11-26T14:54–14:55)
- "Every project page has 4 design and related decisions page and worklogs." (2026-11-26T14:36)

## Settled before this revision

- **OD1, implement now.** The Demistify Lead's sequencing call, 28 Nov, in the round 1 review result. Unreleased regions are named as gaps, and nothing waits for the Sol Lead's release.
- **OD2, a project is an overview plus its four registered design pages,** with decisions at the initiative level. The owner's words (26 Nov, quoted above; 28 Nov, board post `01a223b4`), confirmed by the Demistify Lead in the round 1 review result. The released guide registers the four pages as `requirements.html`, `specification.html`, `program-design.html` and `verification.html` (`typed-design.md`, "Place a project overview").
- **Decision IDs: keep current IDs.** The owner, 28 Nov, relayed by the Demistify Lead (Router push `01a223f7`): "yeah I think having current IDs doesn't cause issues." Qualified project IDs (`wakes/D1`) stay; a decision moves its placement to the initiative's decisions page and keeps its identity.

## Success, in the owner's terms

Any lead asked to build or revise one of these pages produces the decided convention without being shown the demo:

1. **Initiative home = design 3.**
   - Title, initiative ring and one status key.
   - **Milestones:** the milestone chain as a Mermaid flowchart, with the release as a hexagon and the current milestone with a thick border.
   - **Projects:** projects grouped by initiative level, with arrows only for live project-to-project dependencies.
   - Then the project status table, the pending decisions (every open owner choice linked directly, ordered by milestone and then urgency) and the dated work logs.
   - The initiative's milestone and project nodes carry their single-line title only; state is colour, shape and border.
   - Sources: owner decision 28 Nov, board post `01a22388` ("Experiment 3 is the right direction, get rid of the rest"); single-line titles, posts `01a22393`, `01a2239d-c9f5`.
2. **Mirrored sidebar.**
   - Clicking a milestone shows its deliverables grouped by project.
   - Clicking a project shows its deliverables grouped by milestone, plus "Open Project Overview →".
   - The card is the one the owner approved on Neon's page: title with its status tag, a one-line summary, the ring, the deliverables under each group with chips, then the link. The title appears once, with no frame inside the panel.
   - Sources: posts `01a22388`, `01a22392`, `01a2239d-c9f5`; owner: "i like your sidebar too very nice".
3. **Project overview.**
   - The deliverable picture is the main view: arrows from each prerequisite to its dependent, colour = state. Clicking a deliverable shows its details in the sidebar.
   - Then the four registered design pages, a link to pending decisions, and the work logs.
   - Sources: owner, 26–27 Nov: "for deliverables also I prefer seeing mermaid or connected flowchart map"; "let's use mermaid that has details in the side again"; OD2.
4. **Decisions at the initiative level.**
   - One decisions page holds every open choice and every agent decision, in the standard decision components, filterable by project and milestone.
   - Records keep their project IDs. Archived and superseded items are hidden from open choices by default.
   - Project overviews and project design pages link to it instead of placing decisions themselves.
   - Source: owner decision 28 Nov, board post `01a223b4`.
5. **Four status words everywhere:** Not started, In progress, Blocked (+ reason), Done.
   - Status stays computed from evidence, and the eight internal states appear only as the reason.
   - Roll-up: all Done gives Done; any In progress gives In progress; otherwise any Blocked gives Blocked; otherwise Not started.
   - Source: owner decision 28 Nov, board post `01a223a4`.
6. **Milestones** live at the initiative level and gather deliverables from several projects. A project is a full-stack capability. Every active, non-parked core deliverable belongs to exactly one milestone.
   - Source: owner 28 Nov, board post `01a22306`: "Yes, milestone is initiative level and composes deliverables."
   - The sibling set owns this meaning and its interim home (`milestones.ts` until Demistify supports milestones in `initiative.ts`). These runs only show it.
7. **Data drives everything:** the pages, sidebars and the Map are generated from the records, never hand-written.
   - Sources: the commission; owner, 26 Nov: "seems like this could just be a component that lists everything as a table with link and status automatically? same for work logs along with dates?"
   - The same generated Map serves every page of the initiative (board root `01a222c7`, post `01a222e2`).

The observable success has four parts:
- The lead's page has these regions in this order.
- Each region the lead composes or revises is filled from a generated source.
- Where the bound release lacks a component, the return names that gap instead of filling it with a hand-built copy.
- Each decision has one placement, under its existing qualified ID, and every other page links to it.
- A design review of a four-page project reads the overview and all four design pages, and does not fail the valid split of entity definitions (Specification page) from their bindings (Program Design page).

## Who reaches the skills, and when

- **Another skill:** two callers reach `presentation-html`.
  - `role-lead/SKILL.md:31` today ("place the initiative overview on the initiative's index page through `presentation-html`"); after the sibling lands, `role-initiative-lead`'s initiative setup step, which keeps that route.
  - The design phases, when they write a project's pages.

  `engineering-documents.md`, the design phases and `design-review` load `design-documents.md`. The design phases are reached by the Lead authoring a design; `design-review` by a Lead or Checker reviewing one.
- **An agent unprompted:** a Lead or Initiative Lead asked to "build the initiative home", "fix the project overview" or "put the decisions on one page".
- **A person:** the owner naming the skill.

## Evidence

| Signal | Date | Source |
| --- | --- | --- |
| Lead wrote a project's four-document design home as plain HTML, outside the typed system and the convention | 2026-11-28 | Demistify Lead's commission; not reproduced, and its session was not read |
| Owner: "make sure there's a system"; "I want the convention … skills … components" | 2026-11-28 | `owner-words-sol.txt` 02:28, 02:32 |
| Owner chose design 3 for the initiative home | 2026-11-28 | Demistify board, thread `01a222c7`, post `01a22388` |
| Owner approved Neon's sidebar card and home hierarchy; single-line node titles | 2026-11-28 | posts `01a22392`, `01a22393`, `01a2239d-c9f5`; live page `http://127.0.0.1:8781/2026-11-central-and-mac/index.html` |
| Owner: four status words, computed; roll-up rule | 2026-11-28 | post `01a223a4` |
| Owner: pending decisions list every open owner choice, linked | 2026-11-28 | posts `01a223a3`, `01a223a5` |
| Owner: all decisions at the initiative level, filterable | 2026-11-28 | post `01a223b4`; Demistify Lead's directive `01a223b5` |
| Owner: milestones at initiative level | 2026-11-28 | post `01a22306` |
| Owner: project overview links only; Mermaid with details on the side; only pending decisions on an overview; four design pages per project | 2026-11-26 to 27 | `owner-words-sol.txt` 14:36, 14:54, 17:55, 18:20; 27 Nov 14:53–14:58 |
| OD1 and OD2 settled | 2026-11-28 | round 1 review result, `$TMPDIR/agents/2026-11-overview-convention/review/design-review-result-r1.md` |
| Demo generated from the real records (design 3) | 2026-11-28 | `~/dev/sunstack-tools/docs/wip/2026-11-28-overview-convention/demo/build_demo.py`, `index.html` |
| Convention mock (four page kinds; Map vs details sidebar; deliverable picture from `blockedBy`) | 2026-11-28 | `~/dev/sunstack-tools/docs/wip/2026-11-28-overview-convention/index.html` |
| Released guide: `ex-overview-details` (author-written content), compact `ex-progress`, `ex-project-overview` (four registered design pages), `ex-initiative-overview` (grouped by number) | 2026-11-28 | `https://demistify.getagentstudio.dev/v1/authoring/references/inspection.md`, `small-parts.md`, `typed-design.md`, `typed-design-initiative.md`, fetched this run |
| Released guide: an initiative page places any project's record by its qualified ID (`sessions/D4`); shared records are `initiative/D<n>`; a shared decision or assumption is placed on one declared page | 2026-11-28 | `typed-design-initiative.md` lines 62–66, fetched this run |
| Real four-page projects: entity definitions on `specification.html`, `id="bindings"` on `program-design.html` | 2026-11-28 | `~/code/projects/codex-router.design-central-and-mac/docs/initiatives/2026-11-central-and-mac/projects/*/`, counted with `grep` this run |
| Lint engine field sources: `same_file` reads only the piece's own file; no source reads a sibling file by convention | 2026-11-28 | `skill-rules-config/references/evidence-kinds.md`, "Field sources" table |
| Sibling's in-progress `design-documents.md`: initiative decisions in `initiative-decisions.ts`, interim `milestones.ts` | 2026-11-28 | `~/dev/ai-tools.feat-milestone-and-initiative-lead` working-tree diff |

## Authoring basis

`user-directed intent`. The convention is the owner's decision; the success definition is items 1 to 7 above. The plain-HTML incident shows the gap matters. It is not the basis, and no causal fix is claimed for it, so no reproduction is attempted.

## Non-goals

- **Lead shapes, milestone rules and lead procedures:** the sibling set `~/dev/ai-tools.feat-milestone-and-initiative-lead/docs/wip/skills-authoring/2026-11-28-milestone-and-initiative-lead/`. That covers the Initiative and Milestone Leads, the milestone invariants and order rule, and the decisions ledger's file home in `design-documents.md`. These runs say how pages show those things, and where a decision is placed on a page.
- **The Demistify guide** (`sunstack-tools/packages/demistify/skill/references/typed-design*.md`, `inspection.md`). Component syntax stays with the library and the Sol Lead; guide changes are listed as dependencies.
- **Record contracts:** status computation, milestone fields, decision filters (Neon P0/P1, Sol Lead components). The skills teach against them; unreleased pieces are listed as unverified.
- **Work-log pages.** `presentation-show-worklog` and `work-account-forms.md` own them; the overviews only link the dated logs.
- **Styling** (header height, decision-section grey, chip wrapping): the library owns it ("without depending on the skill").
- **Assumption placement** stays project-local. The owner's initiative-level decision covers decisions, not assumptions.
- Frozen `sunstack-workflow-v1`.
