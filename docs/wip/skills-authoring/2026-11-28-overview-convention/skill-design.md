# Skill design: the overview page convention

Revision 6.
- **Round 1** (`targeted-revision`): F1–F11 from the structure reviewer, T1–T10 from the teaching reviewer.
- **Round 2** (`targeted-revision`, converging): F5, T2 and T6 in changed form; N1–N7 new from structure; T11–T13 new from teaching.
- **Round 3** (`targeted-revision`, converging, 7 open): R3-1 to R3-3 from structure; T6, T11, T14 and T15 from teaching.
- **Round 4** (final targeted revision, 3 open plus 2 labels): T16, R4-1, R4-2.
- **Implementation review round 1** (`targeted-revision`, 8 items): I1+I3+IT3 (one placement rule for both shapes), I2, IT1 (blocker: chat-only readiness), IT2 (projection sequencing), IT4, I4, IT5, O-1.

The finding each change answers is noted beside it.

## Targets and runs

Runs 1 to 5 land in one PR, after the sibling set merges (D17, D24). The line 29 hold is lifted (D27). Run 6 is separate and starts after the components ship (D24). Each run names one skill; a shared reference or a plugin README rides as a companion surface of the run whose skill loads or describes it (N1).

| Run | Named skill | Plugin | Surfaces | Sibling overlap |
| --- | --- | --- | --- | --- |
| 1 | `presentation-html`, companions `shared-references/design-documents.md`, and at the pre-PR merge `sunstack-dev/README.md:19` and `docs/architecture/skill-system.md:80` (D28) | `sunstack-dev` | main path: step 1 branch, narrowed engineering condition, step 3 return and completion, page-contract scope at `SKILL.md:10,18,68`, placement at `SKILL.md:10,16,47`. Depth: new `references/overview-pages.md`; `references/engineering-documents.md:3,15,36,43,57`. Companion: `design-documents.md:20,29,33`, plus a "project page" sentence. | sibling edits `design-documents.md:22,32,163–168` |
| 2 | `design-specification` | `sunstack-workflow-v2` | main path: `SKILL.md:12,267`. Depth: `references/artifact-and-self-review.md:11,34` | sibling edits this file (2 lines) |
| 3 | `design-program` | `sunstack-workflow-v2` | main path: `SKILL.md:90,94,230,232,254` (page targets; binding table home; self-check pointer) | none |
| 4 | `design-verification` | `sunstack-workflow-v2` | main path: `SKILL.md:12,91` | none |
| 5 | `design-review`, companion `sunstack-workflow-v2/README.md:37` | `sunstack-workflow-v2` | main path: `SKILL.md:14,32,62,78,127`. Depth: `references/reviewing-four-document-design.md:3,7,27` and its Readiness section. Companion: `README.md:37`. | sibling edits `design-review/SKILL.md:122–126` and the README |
| 6 | `presentation-html` (its `rules/`) | `sunstack-dev` | proof only: up to three worth-checking page nudges via `skill-rules-authoring` | optional; after the components ship (D11) |

The singular "the project page" in the phase returns (`design-specification:92,285`, `design-program:61,268`, `design-verification:123`, `plan-implementation:32`) needs no edit, nor does `canonical-implementation-plan.md:22`'s "project page path". The companion's S12 sentence gives the term one meaning, addressed by the overview's path (N2, R3-2).

## Trigger

- **Invocation decision:** unchanged for every run. All five skills stay model-invocable; `design-documents.md` is a loaded reference.
- **Descriptions:** unchanged (D2, its reason superseded by D14). `presentation-html`'s 224-character description names Demistify artifacts and visual engineering documents. The structure reviewer routed "build the initiative home" and "fix the project overview" to it against `presentation-show-worklog`, `presentation-tui` and `presentation-webui`.

## Run 1: `presentation-html`, with `design-documents.md`

### The lens

An overview page is a *view over the records*; the records are the single source of truth for where the work stands. The leading words are "view" and "single source of truth": a model already knows that a view holds no copy of its data. From the lens alone, a reader predicts the route:
1. find the page kind;
2. take each region the request composes or changes from its generated source;
3. bind the guide and name what the release lacks;
4. carry what the request leaves untouched;
5. write only the explanation by hand.

### `SKILL.md` edits

1. **Line 10** (F3, T2):
   - "A calling skill's page contract decides the forms it names" → "A page contract (a calling skill's, or step 1's overview convention) decides the forms it names".
   - In the paragraph's last sentence, "places every decision and assumption in a section item" → "places every decision and assumption in a section item (in an initiative, a decision is placed on the initiative's decisions page and this page links to it)".
2. **Step 1, new branch** (F1, F6), after the skill-change design-set sentence:
   > IF the page is a typed initiative's home, a typed project's overview, or a decisions page (the initiative's, or a standalone project's), load `references/overview-pages.md` and return the page kind and its regions in order, each with its generated source, and any region the request leaves untouched with its reason. That convention is this page's contract.
3. **Step 1, the engineering sentence:** "(its project page, or a deliverable or plan page)" → "(one of a project's four design pages, or a deliverable or plan page)".
4. **Step 1's completion:** add "on an overview page, every region has its generated source or its carried reason". In "every decision and assumption sits in its section item", add "(or, for an initiative decision, links to its placement)".
5. **Lines 18 and 68:** "for the forms a calling skill's page contract leaves open" → "for the forms the page's contract leaves open" at the `work-account-forms.md` and `options-and-decisions.md` loads. The `identity-timing-row.md` load on line 68 gains ", for the forms the page's contract leaves open" (F3).
6. **Line 47,** the decision row: "The record in its section item; prose that relies on it links to it" → "The record in its section item, or in an initiative a link to its placement on the decisions page; prose that relies on it links to it".
7. **Step 3** (F1, N5, T6): add to its return: "On an overview page, make the already-loaded `references/overview-pages.md`'s guide loads at this binding and return each composed or revised region's component, or its gap." Add to its completion: "on an overview page, each composed or revised region has its component or its named gap; a carried region has its reason".

Revision 6 (D29, D30): the placement short forms in edits 1, 4 and 6 now read "places every assumption in a section item, links every decision to its placement on the design's decisions page", and edits 2, 4 and 7 return each region's authoritative input and expected projection at step 1 and decide availability at step 3. Commit history carries the exact text.

### Branches

| Branch | Observable condition | Different work | Result the main path uses |
| --- | --- | --- | --- |
| overview page (step 1) | the entry condition | the convention is the page contract; steps 2 and 4 compose only what it leaves open | page kind, regions with sources, carried regions |
| no milestones declared (reference) | the initiative declares no milestones where `design-documents.md` says they live | drop the Milestones region and the milestone grouping, as an omission | shortened region list |
| milestones declared, binding can't show them (reference) | milestones exist; the guide documents no milestone view | region left out, gap returned | gap line |
| standalone project (reference) | the design has no initiative | overview plus its decisions page; no home, no milestone layer, no initiative filters | project-only region list |
| release lacks a component (reference) | the bound guide documents no component for a composed or revised region | S9: reuse a released generated view only for the obligation it preserves, a whole-page view at most once; otherwise leave the region out | gap line |
| carried region (reference) (T6) | the request leaves an existing region untouched | carry it, named with its reason; no four-word or component check applies; migrate only when its generated view ships and the request asks | carried region with reason |
| decisions page (reference) (F7, T16) | the page kind is a decisions page | load `design-documents.md` for placement | each placement under its existing record ID (on an initiative's decisions page, the project- or initiative-qualified ID as it is; on a standalone decisions page, the unchanged local ID such as `D2`), and the declared sections |

### The new reference: `references/overview-pages.md`

- **Its job:** the page contract for the three page kinds: which regions each page holds, in which order, what each shows and where its content is generated from. It defines no element or attribute. The guide at step 3's binding owns those, and the reference names each region by role ("the generated milestone view", "the details card a node opens").
- **Caller and callee contract.**
  - Caller: `SKILL.md` step 1, in `IF` form; step 3 makes its guide loads.
  - Expected inputs: the page kind, the design's records and generated files, and, when revising, the existing page and the request's scope.
  - Return at step 1: the page kind; each region in order with its content and generated source; each carried region with its reason.
  - Return at step 3: each composed or revised region's component at the binding, or its gap.
  - Complete when every region is listed with its source or as carried with its reason, and each composed or revised region has its component or gap. No composed or revised region holds a fact about where the work stands that the author wrote.
- **Taught from:**
  - the requirements' evidence: the owner decisions and words;
  - the design-3 demo (`build_demo.py`'s `initiative_page`, `project_page`, `decisions_page`, `project_card`, `milestone_card`);
  - Neon's owner-approved card;
  - the released guide's `inspection.md` ("Bottom workspaces"), `typed-design.md` ("Place a project overview") and `typed-design-initiative.md` (lines 62–66, qualified placement).
- **Its calls** (F2, F7), each in its own section:
  - "IF the page is an initiative home or the initiative's decisions page, load the guide's `references/typed-design-initiative.md` at step 3's binding and return the released component for each composed or revised region, or its gap." A standalone decisions page uses the `typed-design.md` read `demistify.md` already makes (T16).
  - "IF the page has sidebar details cards, load the guide's `references/inspection.md` at step 3's binding and return the details-card component and what its content takes."
  - "IF the page is a decisions page, load `../../../shared-references/design-documents.md` and return each decision's placement in its section item under its existing record ID (on an initiative's decisions page, the project- or initiative-qualified ID as it is; on a standalone decisions page, the unchanged local ID such as `D2`), and the sections the page declares."

  `demistify.md` already makes the project overview's `typed-design.md` read.
- **Outline, with the wording the creation run starts from:**
  1. *Owns / inputs / return / complete when*, as above.
  2. *The model.* "An overview page is a view over the records. The records are the single source of truth for where the work stands; the page arranges generated views of them and adds only the explanation around them." Then:
     - S1, for what the author composes or revises;
     - S2, the primary view per page kind, with node-to-details only where a picture offers it;
     - S3.
  3. *The hierarchy:* initiative home → project overview → its four design pages. The decisions page and work logs are reached from both, and the same generated Map is on all of them (O14).
  4. *Status:* S4 (in composed or revised regions) and S5, with the four words, the roll-up and the one key. S6 for the initiative's nodes.
  5. *The initiative home:* a region table (O2 to O5) with the Mermaid flowchart milestone chain (O3). Then the no-milestones and can't-show-milestones branches. The milestone chain and the decisions filters read the milestone home `design-documents.md` names.
  6. *The sidebar cards:* O6, O7 and S8. Card content order; title once; no frame inside the panel. "The library owns the panel's look: its width, header and greys." Then the `inspection.md` load.
  7. *The project overview:* a region table covering:
     - O8: the directed prerequisite → dependent graph from the generated deliverable dependency view, with the shared key;
     - O15: the registered design pages, naming any of the four not yet registered.

     Then the standalone branch.
  8. *The decisions page:* O9 and S7. Each decision is placed under its existing record ID, with no renumbering: on an initiative's decisions page its qualified ID as it is, on a standalone decisions page its local ID (T13, T16). Then the `design-documents.md` load. The page opens on its open choices (S2); pending decisions elsewhere link into it.
  9. *The Map:* O14.
  10. *When the release lacks a component:* S9 with its bright line and rationalization:
      > Never write a status, count, ring, membership, dependency or list by hand in a region you compose or revise. The excuse to catch: "the component isn't released yet, so I'll build this region by hand for now." A hand-built region is a second copy of the records. It is stale at the next record change, and nobody regenerates it. Reuse a released generated view only for what it actually shows, and only once per page. If nothing fits, leave the region out and name the gap.

      Then the carried-region branch (T6). Every check here (generated source, the four words, component or gap) applies to regions the request asks you to compose or change. An untouched region is carried: name it with its reason, and none of those checks applies to it. "Revise the project status table" makes the table yours, under the generated four-word contract or its gap. "Add the work-logs link" leaves an owner-approved hand-made table, with its old `awaiting-verification` chip, carried.
  11. *A worked example,* illustrative and generic: an initiative of four projects and two milestones.
      - Bad page: a hand-written row "Billing · 3/5 · awaiting-verification", a node labelled "Billing (blocked on D4)", and settled decisions copied onto the home.
      - Good page: the regions in order from generated views; "Blocked · waits on DEL-03" as a reason; pending decisions as links; one named gap ("this binding has no generated milestone chain; the region is left out").
      - Then the carry case, using the same table twice.
  12. *Stop.* "Complete when every region of the page kind is listed in order with its generated source or its carried reason. After step 3, each composed or revised region has its component or named gap and uses the four words. No region you composed or revised holds a fact about where the work stands that you wrote. A carried region completes with its reason."
- **Target size:** about 110 to 140 lines.

### `references/engineering-documents.md` edits (T1, T2, N4)

- **Line 3:** "An engineering design is typed records plus one page per project. … the page explains them in ordinary document flow, in the order why, what, how, proof, … places every decision and assumption in a section item" → "An engineering design is typed records plus a project's four design pages, one per kind of meaning, reached from the project's overview. … each design page explains its kind's records in ordinary document flow, and the four pages run why, what, how, proof, … places every assumption, and every decision a standalone project owns, in a section item, and in an initiative links each decision to its placement on the initiative's decisions page".
- **Line 15:** the full clause: "a decision or assumption sits in its section item (in an initiative, a decision is placed on the initiative's decisions page and this page links to it)".
- **Lines 36, 43 and 57:** the short form "or, in an initiative, links to its placement".

The rule itself lives in the companion, S11.

### Companion: `design-documents.md` (lands after the sibling)

- **Line 20** (S10, S12): "One project has typed records and one page." → "A project has typed records, an overview and four design pages, one for each kind of meaning (Requirements, Specification, Program Design, Verification Design), registered in its Pages. In a phase's inputs and returns, "the project page" names that set, addressed by its overview's path: the overview and the four design pages it links, with each section or placement on the design page of its kind; a phase's "the page's why, what, how or proof part" is the design page of that kind." With that clause, the remaining "page's … part" lines in the phases stay unedited, as the six return lines do (D20, R4-2).
- **Line 29** (S11, T2, N7, T13): replace the scope of "Every decision and assumption is placed in a section item" rather than append to it:
  > A project's own assumptions are placed in section items on its design pages; an initiative's shared assumption is placed once, on one declared initiative page, as the guide's `typed-design-initiative.md` shows. Every decision in scope, settled ones included, is placed once, on the decisions page of the design's top level: the initiative's, under its existing qualified ID, or a standalone project's, under its local ID. Every other page that relies on it links to that placement.

  (Revision 6 text, per D29. The revision 5 wording placed a standalone project's decisions on its design pages.)

  The rest of the bullet (the library moves each placement to the section its state implies; no hand-written `id` or `title`; an unknown id fails the check) stays. Before editing, the sentence is checked against the sibling's landed line 22, which names the ledger file, so the file home is stated once, by the sibling.
- **Line 33:** "The page runs why, what, how, proof. A long page splits by capability, never by kind of meaning." → "The four design pages run why, what, how, proof, in that order; a long design page splits by capability."
- **Consumers re-read in the same change:**
  - `engineering-documents.md:7` (MUST load);
  - the design phases' loads (runs 2 to 4);
  - `design-review` (run 5);
  - `overview-pages.md`'s decisions-page load;
  - `practices-show-me-your-work/references/record-entries.md:106`, whose example already says "a home page and one page per document" and needs no edit.

## Run 2: `design-specification` (after the sibling)

- **`SKILL.md:12`:** "each with its own record kind on one project page (`design-documents.md`)" → "each with its own record kind, explained on its own design page of the project (`design-documents.md`)". The sibling edits two other lines of this file; this line is re-read in its landed form before editing.
- **`SKILL.md:267`** (T14), the composition call: "to write the page's why and what sections" → "to write the Requirements page's why sections and the Specification page's what sections, naming each page as the destination". The record and section contents listed after it stay.
- **`references/artifact-and-self-review.md:11`:** "need and rule records, and the page's why and what parts" → "need and rule records, the Requirements page's why parts and the Specification page's what parts". The chat-only sentence stays.
- **`references/artifact-and-self-review.md:34`:** "A long page splits by capability, never by kind of meaning." → "Each kind of meaning has its own page; a long design page splits by capability."

## Run 3: `design-program` (T11)

- **`SKILL.md:232`:** "Put the entity binding table on the page that holds the entity definitions, in, or directly under the heading of, an element with `id="bindings"`; the design rule reads binding rows only there, on the same page." → "Put the entity binding table on the Program Design page, in, or directly under the heading of, an element with `id="bindings"`. The design rule reads binding rows only on the page that defines the entity, so it warns for each entity the Specification page defines until it can read across pages; `design-review` disposes of those warnings."
- **`SKILL.md:254`** (R3-1), the self-check pointer: "run the design rules over the page with the command in `../design-review/SKILL.md` step 5, and fix or answer each warning before returning; a warning on a link to a record placed on that page is the engine gap step 5 names, so leave it and never add an `id`" → "run the design rules over the Specification and Program Design pages with the command in `../design-review/SKILL.md` step 5, and fix or answer each warning before returning. Two warnings are engine gaps step 5 names, so leave them: a warning on a link to a record placed on that page (never add an `id`), and a binding-row warning for an entity the Specification page defines whose row the Program Design page's `bindings` holds (never add a second binding table)."
- **`SKILL.md:90`** (R3-2): "the page's how sections" → "the Program Design page's how sections".
- **`SKILL.md:94`** (R3-2): "the page's why and what sections" → "the Requirements and Specification pages' why and what sections".
- **`SKILL.md:230`** (T14), the composition call: "to write the page's how part" → "to write the Program Design page's how part, naming that page as the destination".
- The rule's cross-page reading is a named dependency (G7), not changed here.

## Run 4: `design-verification` (after the sibling)

- **`SKILL.md:12`:** "written after Program Design as planned-check records on the same project page" → "written after Program Design as planned-check records, explained on the project's Verification Design page".
- **`SKILL.md:91`** (T14), the composition call: "to write the page's proof part" → "to write the Verification Design page's proof part, naming that page as the destination".

## Run 5: `design-review`, with the workflow-v2 README (after the sibling) (T11, T2)

- **`SKILL.md:14`:** "and explained on its one page (`design-documents.md`)" → "and explained on its four design pages, reached from its overview (`design-documents.md`)".
- **`SKILL.md:32`:** "one project's typed records, its page, its deliverables" → "one project's typed records, its overview and design pages, its deliverables".
- **`SKILL.md:62`:** "the project's record files and page" → "the project's record files, its overview and its registered design pages".
- **`SKILL.md:78`:** each mode names its pages.
  - "`specification-only` reads the need and rule records and the page's why and what parts" → "… and the Requirements and Specification pages".
  - "`program-only` adds … the how part" → "… the Program Design page".
  - "`four-document-design` adds … the proof part" → "… the Verification Design page, with the overview".
- **`SKILL.md:127`** (T11), a new sentence after the link-gap disposition, in the same pattern and guarded by mode: "In `program-only` and `four-document-design`, entities are defined on the Specification page and bound on the Program Design page, which the binding rule cannot yet read across. For each binding-row warning on the Specification page, open the registered Program Design page's `bindings`: a row for the entity means the warning is this known gap, so dismiss it; no row is the finding. If that page cannot be read, that is the mode's input gap." The existing `specification-only` exception ("a binding-row warning is expected") stays as it is.
- **`references/reviewing-four-document-design.md`:**
  - `:3`: "the whole project, its typed records and its page" → "the whole project, its typed records, its overview and its four design pages".
  - `:7`: "the page sections that explain them" → "the design-page sections that explain them".
  - `:27`: "Read the page as its reader would. … each decision and assumption sits in its section item" → "Read each design page as its reader would. … each assumption sits in its section item; each decision sits in its section item or, in an initiative, links to its placement on the initiative's decisions page (`design-documents.md`)".
  - *Readiness,* a new sentence: "A full review reads the overview and all four registered design pages; a registered page the review could not read, or one of the four not yet registered, is a coverage gap that cannot support `ready`."
- **Companion `README.md:37`:** "each as its own typed record kind (need, rule, realization, planned check) on one project page" → "… explained on the project's four design pages, reached from its overview". The sibling edits this file (its line 38); this line is re-read in its landed form.

## Call sites

| Where | Form | Text |
| --- | --- | --- |
| `SKILL.md` step 1 | `IF <condition>, load` | as quoted under step 1 |
| `SKILL.md` step 3 | a call on the already-loaded reference | "make the already-loaded `references/overview-pages.md`'s guide loads at this binding and return …" (the pattern step 5 uses for `demistify.md`) |
| `overview-pages.md` → guide `typed-design-initiative.md` | `IF <condition>, load` | home or decisions page; returns each composed or revised region's component or gap |
| `overview-pages.md` → guide `inspection.md` | `IF <condition>, load` | sidebar details cards; returns the details-card component and its content |
| `overview-pages.md` → `design-documents.md` | `IF <condition>, load` | decisions page; returns each placement under its existing record ID (on an initiative's decisions page, the project- or initiative-qualified ID as it is; on a standalone decisions page, the unchanged local ID such as `D2`) and the declared sections |
| `overview-pages.md` → `design-documents.md` (meanings) | link | milestone, project and ledger meanings and their home |

Runs 2 to 5 add no call: each edits a line that an existing `design-documents.md` load already reaches. No principle load is added.

## Root topics applied

| Topic | Governs | Kept by |
| --- | --- | --- |
| `change-classes.md` | the class and its claim, per run | requirements, "The change" |
| `generalization.md` | S1 to S13 | the specification's transfer table; no standard names Central/Mac |
| `descriptions-and-invocation.md` | the unchanged triggers | Trigger; D14 |
| `main-path.md` | observable branch conditions with concrete returns; lens before detail; completion boundaries at steps 1 and 3, in the reference, and in `design-review`'s Readiness | Run 1 edits; Branches; run 5 |
| `steering.md` | the leading words; the one bright line with its rationalization, scoped to composed or revised regions; positive shape | outline items 2 and 10 |
| `calls-and-placement.md` | branch-only depth in an `IF` reference; complete calls; one home per meaning (S10 to S12 in `design-documents.md`, others link); every consumer of "page contract", "one page" and decision placement cut over in the same change; one named skill per run, with companions | Call sites; Targets; companion consumers |
| `worked-examples.md` | not loaded: the shape is not contested | — |
| `security.md` | no new executable, network, credential or third-party surface. The installed-cache refresh is deferred to a post-merge release step at the owner's direction, with its status in the changelog entry (F11). | none in the change |

## Decisions

Rows are never rewritten; a later row names the row it supersedes.

| ID | Date | Default taken | Rationale |
| --- | --- | --- | --- |
| D1 | 2026-11-28 | One run on `presentation-html`, with a new `IF`-loaded reference | Only overview runs need the convention; `role-lead` already routes the initiative overview there. |
| D2 | 2026-11-28 | Description unchanged | It covers Demistify artifacts and visual engineering documents; a longer one would warn at 225. (Reason superseded by D14.) |
| D3 | 2026-11-28 | The reference names regions by role; element names come from the bound guide | The guide is the only source of the API; a role-named contract survives releases and renames. |
| D4 | 2026-11-28 | Work-log pages out of scope; the overviews link the logs only | `presentation-show-worklog` and `work-account-forms.md` own them. |
| D5 | 2026-11-28 | Panel styling left to the library | The owner wants consistency "without depending on the skill"; step 4 forbids page styling. |
| D6 | 2026-11-28 | Page nudges as optional run 2 | Superseded by D11. |
| D7 | 2026-11-28 | sunstack-dev minor bump | Superseded by D12. |
| D8 | 2026-11-28 | Existing hand-built regions are carried content | Superseded by D13. |
| D9 | 2026-11-28 | **OD1 settled:** implement now; unreleased regions are named as gaps | The Demistify Lead's sequencing call, round 1 result. |
| D10 | 2026-11-28 | **OD2 settled:** a project is an overview plus its four registered design pages; decisions are at the initiative level | The owner, 26 Nov and 28 Nov (post `01a223b4`); confirmed in the round 1 result. |
| D11 | 2026-11-28 | Supersedes D6. Page nudges are the optional last run (now run 6) | Rules need cases from real overview pages, which exist only after the components ship. |
| D12 | 2026-11-28 | Supersedes D7. sunstack-dev 3.11.0 after the sibling's 3.10.1; workflow-v2 0.10.1 after the sibling's 0.10.0 | User-visible behaviour in both plugins (F9). |
| D13 | 2026-11-28 | Supersedes D8. The checks cover regions the request asks to compose or change; an untouched region is carried with its reason and migrates only when its view ships and the request asks | Resolves T6; the carried/updated split `SKILL.md` steps 1 and 4 already use. |
| D14 | 2026-11-28 | Supersedes D2's reason. Description unchanged | Whether the incident was a load failure is unknown (its session was not read). The description names Demistify artifacts, and the reviewer's routing check sent both true prompts to it (F10). |
| D15 | 2026-11-28 | Runs 1 to 3 in one PR after the sibling; run 1 may go first alone | Superseded by D17. |
| D16 | 2026-11-28 | Assumptions stay placed on project pages; only decisions move | Superseded in part by D19, which adds initiative-shared assumptions. |
| D17 | 2026-11-28 | Supersedes D15. All runs land together in one PR after the sibling merges; no early slice | No shipped instruction may point at an authority that has not landed (N3, T12). |
| D18 | 2026-11-28 | `design-documents.md` rides as run 1's companion; the README as run 5's | A run names one skill (`skill-design/SKILL.md:65`); the sibling did the same (N1). |
| D19 | 2026-11-28 | Supersedes D16 in part. A project's assumptions stay on its pages; an initiative's shared assumption is placed once on one declared initiative page | `role-lead/SKILL.md:31` keeps a shared assumption file; the guide places shared records on one declared page (`typed-design-initiative.md:64`) (N7). |
| D20 | 2026-11-28 | "The project page" in phase returns is defined once (S12) instead of editing every return line | One home for the meaning; six return lines stay correct unedited (N2). |
| D21 | 2026-11-28 | The binding table moves to the Program Design page; `design-review` disposes of the rule's cross-page warning, and the rule's cross-page reading is a named dependency (G7), not bent here | Real four-page projects already bind on `program-design.html`. The engine has no cross-file source (`evidence-kinds.md`). The owner's standing rule is to fix the engine rather than bend rules around it. The disposition follows `design-review/SKILL.md:127`'s existing known-gap pattern (T11). |
| D22 | 2026-11-28 | Decisions keep their existing qualified IDs on the initiative decisions page; nothing is renumbered | The owner's 28 Nov direction keeps project namespaces (post `01a223b5`), and the guide places `project/D<n>` on an initiative page (T13). |
| D23 | 2026-11-28 | The PR does not merge while line 29 (S11) is held. Until the owner answers the decision-ID question, every edit that states S11's short form stays unwritten: `SKILL.md:10,16,47`, the placement clauses of `engineering-documents.md:3,15,36,43,57`, `reviewing-four-document-design.md:27`, and the "under its qualified ID" return of `overview-pages.md`'s decisions-page load. Every other edit may be written. | No shipped instruction may cite a placement rule that is not written (R3-3). |
| D24 | 2026-11-28 | Supersedes D17's scope. The grouped landing is runs 1 to 5; run 6 is separate and starts after the components ship | D11 already sends the nudges after the components; "all runs" contradicted it (T15). |
| D25 | 2026-11-28 | The binding disposition is guarded by review mode, and `design-program`'s self-check names the same gap | Avoids a second binding table added to silence the warning, and keeps the `specification-only` exception (R3-1, T11). |
| D26 | 2026-11-28 | **Owner decision: keep current decision IDs.** Qualified project IDs (for example `wakes/D1`) stay; a decision moves its placement to the initiative's decisions page and keeps its identity | The owner's words, relayed by the Demistify Lead on 28 Nov (Router push `01a223f7-59d5-7ab0-b573-d19c34c1d32b`): "yeah I think having current IDs doesn't cause issues." Confirms D22. |
| D27 | 2026-11-28 | Supersedes D23. The line 29 hold is lifted. S11 at `design-documents.md:29` and every short form D23 listed (`SKILL.md:10,16,47`; the placement clauses of `engineering-documents.md:3,15,36,43,57`; `reviewing-four-document-design.md:27`; the "under its qualified ID" return of `overview-pages.md`'s decisions-page load) are written as designed, and the PR merges after the sibling as D24 says. The reactivated return is scoped: "each placement under its existing record ID", qualified on an initiative's decisions page and the unchanged local ID on a standalone one (T16) | D26 settled the question the hold waited on. |
| D28 | 2026-11-28 | Run 1 gains two companions, written at the pre-PR merge: `plugins/sunstack-dev/README.md:19` ("explain them on one project page") and `docs/architecture/skill-system.md:80` ("typed records plus one page per milestone"), both aligned to S10 | Found by the run 1 self-check grep, routed to the Demistify Lead and accepted by them (Router push `01a2240c`, 28 Nov). Same settled meaning as D10. |
| D29 | 2026-11-28 | Supersedes the placement scope of D22, D26 and S11 as written at revision 5. One placement rule for both shapes: every decision in scope, settled ones included, is placed once on the decisions page of the design's top level (an initiative's, under its existing qualified ID; a standalone project's, under its local ID); every other page links to it; a project's own assumptions stay on its design pages; an initiative's shared assumption is placed once on one declared initiative page | Aligns S11 with S7 and with the owner's 26 Nov words "only open decisions, or decisions an agent made that I haven't reviewed" for overviews (implementation review I1, I3, IT3). D26's no-renumbering stands. |
| D30 | 2026-11-28 | Sequence for missing data (IT2): step 1 names each region's authoritative input and expected generated projection, recording a missing projection as pending with its evidence; step 3 decides whether the projection and the component are both available and applies the compatible-fallback-or-gap rule; nobody writes a projection by hand; carried regions stay outside the gate | Without it, step 1 demanded a generated source the setup might not have, before the fallback could run. |
| D31 | 2026-11-28 | The placement short forms at `engineering-documents.md:36,43` change with `:3,15,57` | They restated the old "or, in an initiative" form, which is wrong for a standalone project under D29. This goes beyond the lines the review listed, so it is named in the handback. |
| D32 | 2026-11-28 | Implementation review round 2: the decisions page joins the project's page set (S10, S12; design-review intake and the file-backed readiness list); "every assumption the project owns" at `SKILL.md:10` and `engineering-documents.md:3`; a duplicate Specification-page binding row is a finding whatever D003 reports; the placement check is file-backed, and chat-only resolves each relied-on ID to its single labeled record; the Map field is scoped to initiative surfaces | Matches the owner's 26 Nov words "every project page has 4 design and related decisions page and worklogs"; all inside the accepted boundary (impl review result r2). |

## Decision IDs (T13), settled

The owner decided on 28 Nov to keep current decision IDs (D26). Run 1's line 29 sentence, "placed once, under its existing qualified ID", is written as designed. One alignment remains with the sibling: its in-progress `design-documents.md:22` says initiative decisions are "referenced as `initiative/D<n>`". Under D26 that line should say that project decisions keep their qualified IDs and only their placement moves, with `initiative-decisions.ts` holding the decisions that belong to no single project. The Demistify Lead carries this to the sibling Lead. Run 1 re-reads the landed line 22 before writing line 29, so the ledger's file home is stated once, by the sibling. If the landed line 22 still says initiative decisions are referenced as `initiative/D<n>`, run 1's companion narrows that clause to decisions no single project owns (the guide's `initiative/D1` shared records) and keeps the ledger's file home as the sibling wrote it; the changelog names the edit (R4-1).

## Coordination

- **Base:** worktree `~/dev/ai-tools.skills-overview-convention`, branch `skills-overview-convention`, from `main` at `a47226a4`. After the sibling merges, merge `origin/main` and re-read every quoted line in its landed form. That covers especially `design-documents.md:20–33`, `design-specification/SKILL.md:12`, `design-review/SKILL.md:14` and `README.md:37`.
- **Pending edits elsewhere:** the untracked `docs/wip/skills-authoring/2026-11-20-practices-wrapup/` and `2026-11-22-lean-design-records/` are not this change's. Stage exact paths only.
- **Files both sets edit:**
  - `design-documents.md`: sibling 22, 32, 163–168; this set 20, 29, 33;
  - `design-specification/SKILL.md`: sibling 2 lines; this set 12;
  - `design-review/SKILL.md`: sibling 122–126; this set 14, 32, 62, 78, 127;
  - `sunstack-workflow-v2/README.md`: sibling 38; this set 37.

  All land after the sibling (D17).
- **Sources the pages read, from the sibling:** the milestone home (interim `docs/initiatives/<slug>/milestones.ts`, later `initiative.ts`) and the decisions ledger. The reference names neither file; it reads them through `design-documents.md`.
- **Caller anchor:** `role-lead/SKILL.md:31` today; `role-initiative-lead`'s initiative setup step after the sibling, which keeps the `presentation-html` route (F9).
- **Dependencies on the library (Sol Lead), named, not edited:**
  - G1: the generated design-3 home, replacing "projects grouped by number".
  - G2: the four-word key, with internal states as reasons.
  - G3: generated mirrored details cards.
  - G4: the generated deliverable dependency picture.
  - G5: the decisions page with project and milestone filters, archived or superseded items hidden, and a filtered link from each project overview.
  - G6: a generated Map.
- **Dependency on the rules engine (SDK Lead) and `skill-rules-authoring`:** G7, a binding check that reads the Program Design page's `bindings` for entities the Specification page defines. Until it ships, run 5's disposition handles the warning.
- **Dependencies on records (Neon):** P1 milestones; P0 withdrawn and paused lifecycle.
- **Version, changelog and refresh:**
  - Version files: `plugins/sunstack-dev/.{claude,codex,cursor}-plugin/plugin.json` and `plugins/sunstack-workflow-v2/.{claude,codex,cursor}-plugin/plugin.json`, plus both plugins' entries in `.claude-plugin/marketplace.json` and `.cursor-plugin/marketplace.json`.
  - One dated entry in `docs/changelog/`, with its line in `docs/changelog/README.md`.
  - A refresh/reinstall status line: "deferred to the post-merge release step".

## Run status

| Run | State | Evidence |
| --- | --- | --- |
| 1 | reviewed | implementation review `great` at `7f7e5e6a`; pre-PR merge done after #245: R4-1 not needed (landed line 22 keeps project-local decisions in project files and `initiative/D<n>` for shared, cross-project and milestone-level ones, matching line 29), D28 companions written, versions 3.11.0 / 0.10.1, changelog written |
| 2 | reviewed | implementation review `great` at `7f7e5e6a`; pre-PR merge done after #245: R4-1 not needed (landed line 22 keeps project-local decisions in project files and `initiative/D<n>` for shared, cross-project and milestone-level ones, matching line 29), D28 companions written, versions 3.11.0 / 0.10.1, changelog written |
| 3 | reviewed | implementation review `great` at `7f7e5e6a`; pre-PR merge done after #245: R4-1 not needed (landed line 22 keeps project-local decisions in project files and `initiative/D<n>` for shared, cross-project and milestone-level ones, matching line 29), D28 companions written, versions 3.11.0 / 0.10.1, changelog written |
| 4 | reviewed | implementation review `great` at `7f7e5e6a`; pre-PR merge done after #245: R4-1 not needed (landed line 22 keeps project-local decisions in project files and `initiative/D<n>` for shared, cross-project and milestone-level ones, matching line 29), D28 companions written, versions 3.11.0 / 0.10.1, changelog written |
| 5 | reviewed | implementation review `great` at `7f7e5e6a`; pre-PR merge done after #245: R4-1 not needed (landed line 22 keeps project-local decisions in project files and `initiative/D<n>` for shared, cross-project and milestone-level ones, matching line 29), D28 companions written, versions 3.11.0 / 0.10.1, changelog written |
| 6 | proposed (optional) | D11 |

## Review record

| Round | Revision | Verdict | Reviewers | Result |
| --- | --- | --- | --- | --- |
| 1 | 1 | `targeted-revision`; blocker T6; 21 accepted (F1–F11, T1–T10) | teaching codex-local `01a223d7` (Sol high); structure claude-local `42d4fe90` (Opus high); lead Demistify Lead `aa6c5042` | `$TMPDIR/agents/2026-11-overview-convention/review/design-review-result-r1.md` |
| 2 | 2 | `targeted-revision`, converging; 13 open (F5, T2, T6 changed form; N1–N7; T11–T13) | same | `…/review/design-review-result-r2.md` |
| 3 | 3 | `targeted-revision`, converging; 7 open (R3-1 to R3-3; T6, T11, T14, T15) | same | `…/review/design-review-result-r3.md` |
| 4 | 4, plus D26 and D27 | final targeted revision; 3 open (T16, R4-1, R4-2) plus 2 labels; the Lead checks revision 5 at its anchors, with no further reviewer round | same | `…/review/design-review-result-r4.md` |
| 5 | 5 | **`accepted-to-implement`** (2026-11-28); every anchor checked: T16 (O9; skill-design 65, 82, 102, D27), R4-1 (Decision IDs section), R4-2 (S12; companion line 20), labels. Implementation-review retests: standalone `D2` against `battery/D7` and `charger/D7`; `design-documents.md:22` against `:29` in landed form | Demistify Lead `aa6c5042` (anchor check) | `…/review/design-review-result-r5.md` |
| impl 1 | `be881fe3` | `targeted-revision`; 8 items, all verified at anchors, no owner decision | structure (Claude Opus), teaching (OpenAI Sol); lead Demistify Lead | `…/review/impl-review-result-r1.md` |
| impl 2 | `38cdbae5` | `targeted-revision`; 5 fixes (R2-0, R2-1, R2-2, IR2-T1, IR2-T2) | same | `…/review/impl-review-result-r2.md` |
| impl 3 | `7f7e5e6a` | **`great`** for runs 1–5; retests at source pass (standalone `D2` end to end; binding trio incl. duplicate; chat-only design citing `D2`; standalone decisions page with no Map gap). Ship blocked only by the pre-PR merge | Demistify Lead (anchor check) | `…/review/impl-review-result-r3.md` |
