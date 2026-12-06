# Specification: tuning the verification-and-review audit

Part 2 of 4. Answers to [requirements.md](requirements.md); designed in [skill-design.md](skill-design.md).

**Revision 3.** The obligations below replace revision 2's list. Revision 2's obligations 1 to 4 (claims counted, the inventory, four groups, the stop in group order), 6 (four exclusive proof states) and 18 (S2-5's mapping) are withdrawn by T1, T3 and T5. Each obligation carries its ruling: R1 to R10 from the Lead's commission, S2-n from steer 2, T1 to T8 from steer 3. "The audit" is `sunstack-dev:audit-verification-and-review`; "the layout reference" is `practices-verification-maintenance/references/project-skill-layout.md`.

**Revision 4.** Obligations 1, 2, 7, 9, 10, 12, 13, 15, 16, 23 and 24 are restated by U1 to U6 from steer 4. Nothing brings back a count of claims, a queue or a new record format.

## What the skills must do

1. The audit's coverage list is what was found: each file in scope and, for a verification skill, each entry of its journey index; nothing counts claims. A file that names further files or entries (the journey index, a file that tells its reader to load others) and was not reached or could not be opened is named with "more may follow", and nothing beyond it is guessed or counted. (T1, U1)
2. Each file and entry on the coverage list ends as read, not reached, or could not be opened (a path the tree lists whose content the clone doesn't hold), and the three are kept apart. An optional file searched for and not in the tree, and a target outside the tree that is not read, are each covered by a result of their own and make no audit `partial`. (T1, U1)
3. Inside a file read, the audit checks what a reader would act on (a command, a path, a number restated from elsewhere, an expected result, a routing row, a load), not prose that only explains, and not an example labelled retired at the line that labels it. (T1)
4. From a file in scope the audit follows what that file tells its reader to load or run; a link cited only as evidence or background is opened only to decide the claim that cites it. (T2)
5. A config or runner the rules govern is checked for what the rule text says about it, not symbol by symbol. (T2)
6. A target outside the repository is listed as not read, a result distinct from "not reached" and from "none found". (T2)
7. The audit reads in one order and stops where it must: current proof (each index entry read together with the command or script source it names); then what sends a reader somewhere or has them run something, a moved path before a stale count; then numbers and lists restated from elsewhere. Steps 3 and 4 are two checks applied to each thing as it is read, not two passes. (T3, U2)
8. A standard's own properties in step 3 are decided for whatever was read, and the report's findings follow the reading order, said once. (T3)
9. The audit is `complete` when every file that names further files or entries was opened, every listed file and entry was read or covered, and every kind of claim has a result for the whole scope; anything else is `partial`, which says where it stopped. (T4, U1)
10. On a stop, each kind reports for what was read: its findings; "none found in what was read" only where it was searched in the part read and nothing turned up; "not reached" where it was never searched. Neither replaces a finding, and a partial audit is never reported as clean. (T4, U2)
11. Step 5 speaks only about claims reached. (T4)
12. A journey or command is observed only when the tree holds a record of a run of the audited commit; the audit carries that record's result (pass, fail or empty) and boundary and never upgrades it. (T5, U6)
13. Otherwise it is unobserved, and the audit names which of these hold, more than one if so: nothing in the tree to run it; something to run it and no record of a run of this commit; a run claimed in prose with no record. (T5, U6)
14. A setting that lives on a host, such as which checks a branch requires, is listed as needing an observation outside the tree, not as a journey. (T5)
15. The layout's script and real-run requirements apply to working scripted journeys, in the writer's standard and the reader section, in one wording. A manual route, a draft not yet usable (whether or not it has some apparatus) and a retired route are recorded as that kind and earn no proof credit. Lacking a script is a finding for one of those only where an adopted source still requires its proof. A command or path inside one written as current is still checked, and an entry that doesn't say which kind it is gets the working-journey test. (T6, U3)
16. An index entry that is not a working scripted journey says which kind it is. A label says what the entry is today: where an adopted source still requires that journey's proof, the missing apparatus stays an open finding whatever the label says, and retiring the obligation goes to whoever owns that expectation. (T6, D19, U3)
17. The app is the one the verification skill names; a second process or host its journeys drive is a boundary inside that app. (R7)
18. The audit's first guarded Git command comes before any read of the audited repository; the request and loaded standards are not the audited repository; a receipt counts only in the tree at the pinned commit, and one kept elsewhere is listed as not read. (R6)
19. An expected outcome's source has three failure states kept apart: no source cited, a finding; a cited path that doesn't exist at the pin, a finding; a cited source that could not be opened, not read and not a finding. (R8)
20. An index entry that names the adopted source for a reference it links cites it for that reference; an index that links a reference with no source cites none. (S2-4)
21. The stale-claims hand-off line tests the rubric against what it already demands and never lets the audit demand a proof nothing requires. (R9)
22. The step that loads the stale-claims reference names none of its kinds. (R10)
23. Return holds the whole report once, in order:
    - repository, commit, scope, and `complete` or `partial`;
    - findings;
    - coverage gaps (not reached, could not be opened, not read, not checked or not checkable by reading, kinds not reached);
    - unobserved claims;
    - candidates;
    - last, the records and the coverage list.

    Step 6 says how each part is decided and points at Return for the order. (S2-6, U4)
24. `practices-verification-maintenance` step 3 takes `complete` or `partial`, the files and journey entries not reached or not opened, and the kinds not reached. A journey counts as checked only when the checks that decide it were reached, not when its index entry and reference were merely opened. (S2-7, D24, U2)
25. The guarded pin, "none is a finding until both sides are open", the separation of "not applicable", "none found" and unknown, and the reader-only carve-outs stay as they are. (Keep)

## Standards the skills state

Every obligation is stated in the skill text as one sentence or a short list under one sentence. Obligation 22 applies the call standard; it is not taught.

## Rules taught, with their transfer cases

Case one: a materially different repository where the rule should hold. Case two: a bad choice the rule never names. Where the round-1 teaching reviewer built a case against a revision 2 rule that still applies, it is used here.

| Rule (obligations) | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| Coverage list and states (1, 2) | A monorepo whose verification skill has 29 references. The run stops before reading one that would load two more scripts. That reference is named "not reached, more may follow", and the scripts nobody listed are neither guessed nor counted. A one-file rubric with its optional review skill searched for and absent is covered, and can be `complete`. | A partial clone whose tree lists a reference whose blob isn't held: the auditor calls it "absent". The rule never names partial clones; it is "could not be opened", not absent and not not-reached. | passes |
| What is checked inside a file (3) | A Terraform repository's rubric opening with rationale, then a routing table: the rows are checked, the rationale isn't. | A reference that labels its first entries "past" and directs readers to retired commands 150 lines later: the auditor skips the whole file as labelled retired. The exclusion is at the line that labels it; the later commands are checked. | passes |
| What is followed (4 to 6) | `REVIEW.md` says "read CONTRIBUTING.md first", and CONTRIBUTING links 40 ADRs as background: CONTRIBUTING is followed; an ADR is opened only when a claim cites it. | A rubric loads a JSON rulebook and a TypeScript runner: the auditor lists every exported symbol as a claim. Checked only for what the rule text says about them; rejected. An installed shared skill named as a load is listed as not read, never "none found". | passes |
| Reading order (7, 8) | A Django repository: a journey reference's setup command is gone, and `REVIEW.md` says "the twelve linters". The index entry is read with the command source it names, and both checks apply as it is read, so the command is decided before the count. | An auditor finishes step 3's properties on every file before opening any command, or walks the stale-claims kinds count-first. The steps are two checks on each thing read, not two passes, in step 2's order; rejected. | passes |
| `complete` and `partial` (9 to 11) | A one-file rubric: every file read and every kind decided; `complete`. | A run opens every reference, searches for commands, finds one stale and stops. The auditor writes "none found in what was read" for the count kind, which it never searched, and drops its command finding for a negative. The count kind is "not reached", and the command finding stands; rejected. | passes |
| Proof (12 to 14) | A Go repository committing `testdata/receipts/login.json` that records a run at the parent commit: something to run it and no receipt for this commit; unobserved. | A CI badge in a README, and a receipt at the exact commit that records zero selected cases: the badge is a run claimed in prose; the receipt is observed with its result, empty, and not upgraded to a pass. A branch's required checks are listed as an observation outside the tree. | passes |
| Journey entries (15, 16) | A Python CLI index row "export: manual, run by hand and compare the CSV": recorded as a manual route, with no script finding and no proof credit. Its `make export` line, written as current, is still checked. A labelled draft whose half-built driver exists is a draft not yet usable. | A maintainer clears an audit finding "script missing" on a journey that the rubric routes as proof by relabelling it "manual". The label describes it; the adopted obligation still requires the proof, so the finding stays open until its owner retires the obligation. An unlabelled entry with no script gets the working-journey test. | passes |
| The app (17) | A web app driving a front end, an API and a worker: one app, three boundaries. | An auditor demands one verification skill per container. Rejected. | passes |
| Guard and receipts (18) | A Rust repository audited on a remote host: request and installed skill read, guard runs, then the tree is read. | A CI artifact downloaded to a shared folder offered as a receipt: outside the tree; listed as not read. | passes |
| Source failure states and the parent index (19, 20) | A library whose journey cites a specification in a submodule the clone lacks: not read, not a finding. An index entry "reset — `references/reset.md`; outcomes from `docs/contracts/auth.md`": the reference cites that contract. | An auditor marks an outcome unsupported because a cited wiki page wouldn't load; rejected. A README "see our specs folder" is not an index entry naming a source; rejected as a citation. | passes |
| Hand-off (21) | A rubric saying changes under `api/` must ask for the API journey, and never routing it: a finding with that line. | A finding that a new subcommand "should have a journey" with nothing requiring it: a candidate at most. | passes |
