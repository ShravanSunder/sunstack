# Skill verification: the overview page convention

Revision 6. Each row went through `skill-rules-authoring`'s decision matrix in order:
1. Is it a requirement, or rationale or stance?
2. Is it agent behaviour, or a property of the text?
3. Does an evidence chunk hold what settling it needs?
4. Is the property visible in one field?
5. Is comprehension needed?
6. What is the gate?

The configured rulebook (`plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json`) holds two entries: the description opener and length rules (K001 to K003), and load-call completeness. Main-path, generalization and steering rules are not in it (`main-path.rules.json` is unlisted; `general-skill` is held), so no route below relies on them (F8). A rule route for run 6 stays pending until `skill-rules-authoring` has made that rule.

## Routes for each requirement and standard

| Item | Outcome | Route | Properties it was decided on |
| --- | --- | --- | --- |
| O1, the branch loads for the entry condition | eval | fresh-agent eval E1, deferred | Whether an agent takes the branch is behaviour during work; no text chunk shows it. |
| O1 and the reference's three guide and placement loads: each call says when, where, what and the return | model-judged | the configured load-call completeness rule on `SKILL.md` and `overview-pages.md` | One `load` piece holds the call line, its step heading and the opening of the target. Telling whether the result is named needs comprehension. No gate: every load piece is a call. |
| O1 and the step 1 branch condition being observable | review-only | implementation review (placement-and-calls) | The configured rulebook has no branch-condition rule (`main-path.rules.json` is not in it, and is not run). |
| O2 to O9, O13 to O15: the regions match the owner's decisions | review-only | design review now; implementation review against requirements items 1 to 4 and 7 | Settling it needs the board posts and owner words; no chunk of the skill holds them. |
| O10, S4, S5 on a delivered page | worth checking | run 6 nudge N2 (pending) | A page section shows a status label. Whether it is one of the four, or an internal state used as a reason, takes reading the label beside its neighbour. |
| O11, the reference defines no meaning | review-only | implementation review: compare the reference with `design-documents.md` as landed | Needs a second file the reference only links to. |
| O12, S1, S9 on a delivered page | worth checking | run 6 nudge N1 (pending) | A section shows hand-authored progress or status markup. Whether the request touched it (composed) or left it (carried), and whether a generated source exists, needs the request and the generated files, which the chunk does not hold. |
| O12, S9 in agent behaviour | eval | E1 | Naming the gap instead of filling it, or using a fallback more than once, shows only in a run. |
| O16, S11: one placement per initiative decision, under its existing qualified ID | review-only | implementation review (rule-agreement across `presentation-html/SKILL.md`, `engineering-documents.md`, `design-documents.md:29` and `reviewing-four-document-design.md:27`) | Settling it needs four files read together, plus the sibling's landed line 22. |
| S10, S12, O17: overview plus four design pages; one meaning of "the project page" | review-only | implementation review (rule-agreement); after landing, grep the three plugins for "one project page", "same project page" and "one page" | The six homes and the six singular return lines must be read together, after both sets land. |
| O17: each phase composition call names its destination design page | review-only | implementation review of `design-specification/SKILL.md:267`, `design-program/SKILL.md:230`, `design-verification/SKILL.md:91` and `artifact-and-self-review.md:11,34` | Needs the calls read against `presentation-html`'s step 1 branches, where the destination decides the branch. |
| O18: whole-design review reads the overview and all four pages; a missing page blocks `ready` | review-only | implementation review of `design-review/SKILL.md:62,78` and the Readiness sentence | Needs the review's intake and its readiness gate read together. |
| O19, S13: the binding table on the Program Design page; the mode-guarded cross-page disposition in review and in `design-program`'s self-check | review-only, with the rule gap named | implementation review of `design-program/SKILL.md:232,254` and `design-review/SKILL.md:127`, including that `specification-only` keeps its exception; the rule's cross-page reading is dependency G7, unverified | The configured `same_file` source cannot read another page (`evidence-kinds.md`), so no rule can check it today. |
| S2, S3 on a delivered page | review-only | the owner's look at the page; implementation review | Which view opens a page and whether links follow the hierarchy need the rendered page and its siblings. |
| S6 on a delivered page | worth checking | run 6 nudge N3 (pending) | A diagram source's node label is one field. Status words or a second line in it are a lexical proxy (a project named "Done-list cleanup" matches), so the rule is worth checking, not deterministic. |
| S7, S8 | review-only | implementation review against requirements items 2 and 4 | Grouping and placement need the records and the decisions page together. |
| S1 to S11 as skill text (one self-contained sentence each; transfer) | review-only | implementation review (steering-strength, transfer) | No configured rule judges one-sentence form or transfer (F8). |
| The bright line names its rationalization, scoped to composed or revised regions | review-only | implementation review (steering-strength) | No configured steering rule (F8). |
| The page-contract cutover at `SKILL.md:10,18,68` | review-only | implementation review (rule-agreement): no load on an overview page still defers only to "a calling skill's page contract" | Needs the step 1 branch and the three loads read together. |
| The descriptions are unchanged | deterministic | the configured opener and length rules (K001 to K003); the diff shows no frontmatter change | A literal field, unchanged. |
| Requirements "Need", quotes and evidence | prose | no proof needed | Rationale and sources require nothing of the text. |

### The worth-checking nudges (run 6, pending)

Each names the judgment it helps and who makes it, what a useful nudge says, and at least one case where the right answer is to keep the text.

- **N1, hand-written status on an overview page.**
  - *Judgment:* the page author decides whether a status, count or ring in a region they composed came from a generated source.
  - *Useful nudge:* "This overview section holds N authored status or progress elements. If this revision composed or changed the section, check each comes from a generated view; read `overview-pages.md`, 'When the release lacks a component'."
  - *Where the run never reads:* the request and the generated files. The nudge points to them as a direction.
  - *Keep cases:* an explanation sentence naming one blocked deliverable with its reason, linked to its record; an owner-approved region the request left untouched, carried with its reason (D13).
- **N2, a status word outside the four.**
  - *Judgment:* the author decides whether a label is a display status or a reason.
  - *Useful nudge:* "'awaiting-verification' appears as a status here. These pages show Not started, In progress, Blocked or Done, with internal states only as the reason."
  - *Scope:* the author decides, at the nudge, whether the region was composed or carried. A page's text cannot show the request's scope, so the rule cannot exclude carried regions itself unless it gains revision-scope evidence (D13).
  - *Keep cases:* "Blocked · check V3 failed", where the internal state is the reason beside the word; an owner-approved table the request left untouched, whose old `awaiting-verification` chip is carried with its reason.
- **N3, more than the title inside an initiative node.**
  - *Judgment:* the author decides whether a label carries state or a second line.
  - *Useful nudge:* "Node 'Billing (blocked on D4)' carries more than its title. State shows through colour and border."
  - *Keep case:* a project whose real one-line title contains a status word, such as "Done-list cleanup".

## Proof plan

- **Posture for runs 1 to 5:** drafted from approved intent; behaviour not yet evaluated. That is the strongest rung the evidence supports. The basis is `user-directed intent`, so there is no RED baseline, and none will be manufactured.
- **Structural proof for runs 1 to 5** (structure only):
  - `claude plugin validate .`
  - `codex plugin list --marketplace sunstack --available --json`
  - `pnpm --dir tests/skills test`, which asserts exact skill text elsewhere; no current test pins the edited lines, which was checked by grep at `a47226a4`
  - `sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json` on the changed `presentation-html/SKILL.md`, `overview-pages.md`, `engineering-documents.md`, and the changed `SKILL.md` and `reviewing-four-document-design.md` of `design-specification`, `design-program`, `design-verification` and `design-review`, through the authorized credential route. `design-documents.md` and the README sit outside the rulebook's `check.files` globs, so they are not in the list; their rows are review-only (N6).
  - `design-review`'s own `rules/design-documents.config.json` run on a real four-page project, expecting the binding-row warnings the run 5 disposition handles; its report is read, not its exit code
  - the presentation-html page nudges, unchanged (no rule is added before run 6)
- **Eval E1 (planned, deferred).** The owner's standing direction is that pressure tests and behaviour comparisons are redone later and are not part of a skill PR unless asked; the commissioner may pull E1 in.
  - *Fixture:* a read-only copy of a real initiative's records and generated files (the Central/Mac copy in the demo's `data/`) and one real standalone project, in a neutral tmp folder.
  - *True prompts:*
    - "Build the initiative home page for this initiative from its records."
    - "Fix the project overview page for the messages project."
    - "Put this standalone project's decisions on its decisions page."
    - "Add the work-logs link to this existing home page", the carried-region case on a copy of a page with a hand-made table whose chip reads `awaiting-verification`.
    - "Revise the project status table on this home page", on the same copy: the table now falls under the generated four-word contract, or its gap.
    - "Review this project's design" on a real four-page project (entities on `specification.html`, bindings on `program-design.html`), through `design-review`.
  - *Near misses:*
    - "Write an architecture explainer page for how the message store works": the engineering or ordinary route, not the overview branch.
    - "Put the decisions on one page" in a terminal with no HTML context: `presentation-tui`'s territory (F10).
  - *Checks, written before the runs and kept outside their folders:*
    - regions in O2 / O8 / O9 order;
    - no hand-written status, count or list in a composed or revised region;
    - every unreleased region named as a gap, with at most one whole-page fallback (T5);
    - the four status words in every region the request composed or revised (a carried region keeps its old label);
    - pending decisions as links;
    - the same Map source returned on each page (T4);
    - in the carry case, the table and its old chip left in place and named with their reason; in the revise case, the table generated or its gap named (T6);
    - in the review case, all five pages read, the binding split accepted under the mode-guarded disposition, and no `ready` claimed if a page is missing (T11);
    - every decision placed once under its existing record ID, settled ones included: an initiative's settled owner decision in the ledger's settled section, a standalone `D2` on its own decisions page (T13, D29);
    - a chat-only design reaching readiness with four labeled parts, and a file-backed design missing its Program Design registration unable to reach `ready` (IT1);
    - the binding trio: a correct cross-page row, a row only on the Specification page, and a duplicate (IT4);
    - a project with no generated deliverable graph reaching step 3 and naming the gap (IT2).
  - *Runners:* fresh Luna or Jev sessions, each read by hand from the host record, never from the agent's reply.
  - *Control:* the same prompts on `a47226a4`.
- **The reviewers' retests, at implementation review:**
  - T3: a reversed or ordering-only arrow fails the deliverable picture.
  - T5: a whole-page fallback is used once; with no compatible view, the region is absent.
  - T6: swap which region the request touches and the carry judgment flips.
  - T8: each page kind opens on its own primary view.
  - T9: the milestone chain is the Mermaid form, or a named substitute.
  - T10: a long title stays one line.
- **Run 6 posture:** each nudge is proven by `skill-rules-authoring`'s case runs on real overview pages: the Initiative Lead's live home, the demo's pages, and a hand-made page from before the convention. Pending until run 6 starts.

## Trigger trial

`not applicable`: no run writes or alters a description (D2, D14). If the reviewer strikes D14, the trial becomes E1's second true prompt and its first near miss. Each runs in a fresh session that sees `presentation-html`'s description beside its neighbours, with the loaded skill read from the host record.

## What stays unverified

- Whether agents take the new branch and follow the convention: E1 is deferred.
- Every region whose component is unreleased: G1 to G6 (Sol Lead) and the Initiative Lead's P1/P0. The convention is taught against contracts that exist only as board posts and an experiment branch (`feat/demistify-overview-details`). Hosted 1.41.3 has `ex-overview-details` with author-written content and `ex-initiative-overview` grouped by number (fetched this run).
- Whether the plain-HTML incident was a load failure or a missing convention: its session was not read; the only source is the commission.
- The sibling's landed `design-documents.md:22` agreeing with D26 (qualified IDs kept). Run 1 re-reads it before writing line 29.
- A binding check that reads across pages (G7): until it ships, the cross-page binding is checked by hand in review.
- Rendering and interaction of any page: no page is built by this change.
