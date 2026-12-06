# Specification: tuning the verification-and-review audit

Part 2 of 4. Answers to [requirements.md](requirements.md); designed in [skill-design.md](skill-design.md). **Revision 2** (steer 2): obligations 17 to 20 added, and 1, 3 and 9 restated as the Lead's rulings.

Each obligation carries the Lead ruling it comes from (R1 to R10, numbered as in the Lead's commission; S2-1 to S2-7 from steer 2). "The audit" is `sunstack-dev:audit-verification-and-review`; "the layout reference" is `practices-verification-maintenance/references/project-skill-layout.md`.

## What the skills must do

1. The audit decides only claims a reader would act on: proof offered as current, a routing row, a local rule, a load, a count or list restated from elsewhere, and any other command, selector, path, symbol or link; prose that only explains, or an example the file labels retired, is not a claim. (R1)
2. Before deciding anything, the audit lists each file in scope by path and size, or as absent with the search that showed it, and, per file, each claim once, by the line that states it, with the lines that repeat it. (R2)
3. The audit decides claims in the order of what a reader loses when one is wrong: proof offered as current, then routing rows, local rules and loads, then restated counts and lists, then every other command, selector, path, symbol and link. (R3)
4. When the inventory holds more than one run can decide, the audit stops at a stated point in that order and reports `partial`, with the rows decided, the rows not reached and why it stopped; it reports `complete` only when no row is unreached. (R4)
5. A partial audit is never reported as clean, and "not reached" is a different result from "not checkable by reading" and from "none found". (R4)
6. For each journey, driver or command offered as proof, the audit says whether it is observed with a receipt in the tree for the pinned commit, or which of three unobserved states it is in: its apparatus is not in the tree; its apparatus is in the tree and no receipt for this commit is; or a run is asserted in prose with no receipt; and it credits none of the three as a pass. (R5)
7. The audit's first guarded Git command comes before any read of the audited repository, and the audit's request and the standards it loads are not the audited repository. (R6)
8. From the files in scope the audit follows each load they make, in a link, a table or prose alike, inventories each loaded file, and opens a file a claim only names as evidence for that claim without inventorying what lies behind it; it reads neither the whole tree nor only Markdown links. (R6)
9. A load that leads outside the audited repository, such as an installed shared skill, is a claim to list, not a file to follow. (R6; D12, made a Lead ruling by S2-3)
10. A receipt counts only when it is in the tree at the pinned commit; a receipt kept anywhere else is listed as not read. (R6)
11. The layout reference's reader section returns one record per journey-index entry, naming its kind: a scripted journey, a manual route, a draft with no apparatus, or a retired route; an entry that names a reference or several backends is still one entry. (R7)
12. The layout reference defines an app as the one the verification skill names, and a second process or host that its journeys drive as a boundary inside that app, not a second app. (R7)
13. The audit keeps three failures of an expected outcome's source apart: no source cited, a finding; a source cited at a path that doesn't exist at the pinned commit, a finding; a source cited that this audit could not open, which is not read and not a finding. (R8)
14. The stale-claims hand-off line says it tests the rubric against what the rubric or an adopted source already demands, and never lets the audit demand a proof nothing requires. (R9)
15. The step that loads the stale-claims reference names none of its kinds and returns a result for each kind that reference names. (R10)
16. The guarded pin, "none is a finding until both sides are open", the separation of "not applicable", "none found" and unknown, and the reader-only carve-outs stay as they are. (Keep)
17. An index entry that names the adopted source for a reference it links cites that source for the reference; an index that links a reference and names no source for it cites none, and the reference with no source of its own then has no cited source, the first failure state. (S2-4)
18. The four groups order the journey-entry records step 3 returns and the claims step 4 decides; a standard's own properties in step 3 are all decided, in no order, and never left unreached. (S2-5)
19. The audit's return leads with `complete` or `partial`, then the findings, then what was not reached and what was not checkable, and carries the full inventory last; its length is not bounded. (S2-6)
20. `practices-verification-maintenance` step 3 takes `partial` and "not reached" from the audit, and treats a journey a partial audit did not reach as an open check. (S2-7)

Obligations 1 and 3 include local rules and gates as claims with rows (D11, made a Lead ruling by S2-3); obligation 11's kept-as-kind reading is D15, likewise a Lead ruling now.

Success-definition coverage: "depend on it" (a bounded audit that never passes off unfinished or unrun work as clean) is carried by 2 to 6, 10 and 13; "use it now" (no guess at the first-use rows) by 1, 7 to 9, 11, 12, 14 and 15; "no new mechanisms" by 16 and by the design's no-new-file rule.

## Standards the skills state

Every obligation above is stated in the skill text as one self-contained sentence or a short list under one sentence; no further standard is introduced. Obligation 15 is a call-form standard owned by `domain-skill-crafting/references/calls-and-placement.md`, applied here, not taught.

## Rules taught, with their transfer cases

Case one is a materially different repository where the rule should hold. Case two is a bad choice the rule never names.

| Rule (obligations) | Case one: should hold | Case two: a bad choice it never names | Verdict |
| --- | --- | --- | --- |
| What counts (1) | A Go service whose `REVIEW.md` opens with ten lines on why review matters, then a routing table: the opening is not counted, each routing row is. | An auditor lists every heading of a verification skill as a claim and reports thousands of rows. Nobody acts on a heading; the rule rejects it. | passes |
| The inventory (2) | A rubric that is one review file with no skill: one file row, its routing rows and rules as claim rows; the denominator still closes. | An auditor counts `pnpm test` fourteen times, once per row that names it, and reports fourteen broken commands. The rule lists it once, by its first line, with the repeats. | passes |
| Loss order (3) | A mobile app's verification skill: a journey whose driver is gone is decided before a broken link to a design note. | An auditor spends its run reconciling a changelog's counts and never reaches the journeys. Counts come after proof; rejected. | passes |
| Partial (4, 5) | A monorepo with forty verification references: the audit decides proof and routing, stops, and reports `partial` with the rest unreached. | An auditor samples five references and writes "no further drift found". The unread rows are "not reached", not "none found"; rejected. | passes |
| Proof states (6, 10) | A command-line repository with `scripts/verify-login.sh` in the tree and a README line "verified on 12 Nov": the second and third states, neither a pass. | An auditor credits a green CI badge in a README as proof for this commit. The rule names no badge; a badge asserts a run with no receipt in the tree, so it is the third state and no pass. | passes |
| What is read (7, 8, 9) | A Rust repository audited on a remote host: the request and the installed skill are read, the guard runs, then the tree is read; a loaded checklist named in a table is followed; a test it names is opened as evidence only. | An auditor opens a CI artifact downloaded to a shared folder as the receipt for a journey. It is outside the tree; listed as not read, never a receipt. | passes |
| Journey entries and the app (11, 12) | A web app whose verification skill drives a front end, an API and a queue worker: one app with three boundaries; an index entry "checkout (see `references/checkout.md`; two payment backends)" is one entry. | An auditor demands one verification skill per container in a compose file, or marks an exploratory manual route broken for having no script. Both rejected: one app, and a labelled manual route is a kind, broken only when written as a working scripted step. | passes |
| Source failure states (13) | A library whose journey cites a specification held in a submodule the clone lacks: not read, not a finding. | An auditor marks an expected outcome unsupported because a cited wiki page would not load. Could not be opened is not read; rejected. | passes |
| Parent-index citation (17) | A Ruby app whose verification index row reads "password reset — `references/reset.md`; expected outcomes from `docs/contracts/auth.md`": the reference cites that contract through its entry. | An auditor treats a project-wide "see our specs folder" line in the README as the source for every journey. It is not an index entry naming a source for a linked reference, so each reference without its own source has no cited source; rejected. | passes |
| Return order (19) | A small rubric audited `complete` with two findings: the status, then the two findings, then nothing unreached, then a short inventory. | An auditor puts a 300-row inventory first and the one serious finding at the end. The rule never names inventory size; the order puts the inventory last; rejected. | passes |
| Hand-off consistency (14) | A Python repository whose rubric says changes under `api/` must ask for the API journey, and whose routing never does: a finding with that line. | An auditor writes a finding that a new subcommand "should have a journey". Nothing says changes there must ask for one; a candidate at most; rejected as a finding. | passes |
