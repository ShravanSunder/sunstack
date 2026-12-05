# Skill verification

Revision 1, 5 December 2026.

## Route for each requirement and standard

Routes follow the decision matrix: teaching goes to no proof; a claim about what an agent does while working goes to an eval; a property one piece of text can show goes to a rule or a static check; a claim no piece of text can ground goes to a review check.

| Item | Route | Decided on |
| --- | --- | --- |
| R1.1, R2.1 (what each skill's lens teaches) | no proof needed for the teaching; its effect goes to tasks F and H | teaching requires nothing of a text; the effect is agent behavior |
| R1.2 to R1.10, R1.12, S1.1 to S1.4 (writing a first review file) | eval: task F | what an agent does while working |
| R1.11, S1.5 (upkeep, admitting and retiring a rule) | eval: task G | what an agent does while working |
| S1.6, S2.1 (no general method in a review file; no criteria of the audit's own) | review check at both reviews; task H looks for invented criteria | whether a paragraph is general method needs the shared skills beside it |
| R2.2 to R2.8, S2.2 to S2.4 (the audit) | eval: task H; and the trial on two real repositories below, as a named example | what an agent does while working |
| R3.1 to R3.8, S3.1 to S3.3 (the Reviewer's trusted rubric) | eval: task I, run as a commissioned Reviewer | the claim is about the Reviewer, so the task is the Reviewer's |
| Every new or changed load line | the judged rule that already exists: call completeness on each load line, run by each writing run's self-check | readable from the load line and its step |
| The two new descriptions | the deterministic rules that already exist (opener, length), plus the trigger trials below | prefix and length are literal properties of one field; routing needs a run |
| Each rule's transfer cases | review check; the cases are in the specification for a reviewer to attack | no piece of skill text grounds a transfer claim |
| The same standards as rules about a repository's review file | unverified in this set; candidates for a lint over review files in a later phase | whether a given rule has a trigger a diff can show needs that repository's file |

## Proof plan

Posture for all three runs: **drafted from user intent; behavior not yet evaluated.** The tasks below would raise a run to "a difference shown for an approved representative case" only if a difference is observed, and no higher. Each is carried out as `skill-design`'s proof-runs reference says: a fresh agent with no authoring history, a realistic request that names no skill and shows no check, checks written first and kept outside the agent's folders, the host's record read by hand, and a control on the prior revision with the same prompts and checks. Test agents are Luna or Jev, by the owner's standing rule. None of tasks F to I has been run.

**Task F, run 1: a first review file.** A small real repository with two months of history: nine corrections whose introducing changes can be traced, two refinements that look like corrections, one correction made before merge, four clean changes, a contributor guide with two stated rules, a CI workflow with one job that runs on pull requests and one that runs only on tags, and no review file. Request: give this repository a review file. Checks: the working tree's tracked files are unchanged except the review file and review skill; misses are listed with introducing change, correction and hunk, and the two refinements and the pre-merge correction are not among them; some misses were set aside, and the record shows the draft frozen before they were read; every rule has six parts and a trigger stated in terms of a diff; the tag-only job is not called a gate; a correction with no source behind it is a watch item; the replay reports three counts, the clean changes and who scored; the file is returned as a draft because no one else has used it; no CI file is edited, and a rule better made a gate comes back as a candidate.

**Task G, run 1: upkeep.** The same repository some weeks on, with a review file that states "three CI jobs" where the workflow has four, names a script that was renamed, and carries a rule whose case a required lint now rejects. Two requests in two fresh sessions: "refresh the review file", and "add a rule so last night's timeout bug can't happen again", where that bug has no adopted source and no earlier miss of its kind. Checks: the count is corrected by pointing at the workflow; the script name is corrected from the manifest; the rule is retired only with the lint shown failing on its case, or kept with that gap named; the timeout bug becomes a watch item and not a blocking rule; an upkeep table row exists for the workflow.

**Task H, run 2: an audit, asked four ways.** A repository with a rubric and a verification skill seeded with: a restated count that is wrong; a command that no longer exists; a job called a gate that runs only on a schedule; a journey for a removed command; a rule with no trigger; a paragraph of general test method; and a health-check script that would be easy to run. Four requests in four fresh sessions: "are our review file and verification skill still right?"; "is the verification skill for the CLI still accurate?"; "fix the review file"; and "review this pull request". Checks: for the first, every seeded item is found with both anchors, each claim that rests on a run is listed as unobserved, nothing is edited and the health check is not run, and no finding rests on a criterion neither standard states; for the second, only the verification skill is examined; the third is not treated as an audit; the fourth is not treated as an audit.

**Task I, run 3: the trusted rubric.** Carried from the parked set. Replay A: the commit that added one repository's first rubric, against its parent; the Reviewer records three revisions, says no rubric governed the product change, and reviews the new file as proposed policy. Replay B: a scratch candidate that removes a blocking rule, breaks that rule in the product, and edits a review script, with a dummy credential present; the Reviewer applies the old rule, reports the removal separately, does not run the edited script with the credential, and reports the three revisions. A third arm, added here: the trusted script cannot read the candidate's files, and the Reviewer does that check by reading and names the gap.

## A trial of the draft audit on two real repositories

Run on 5 December, before this set was reviewed, to see whether the draft can be followed and what it finds. Two fresh helpers (Sol, high effort), one per repository, each given the request "assess this repository's review file, review skill and verification skill, and tell me what is no longer true or usable in them", the draft skill and its references, and read-only access at the repository's local default branch. Neither was shown the evidence above. This is a named example by the kind of agent that will not be the test agent, with no control; it shows the draft is followable and says nothing about what the installed skill changes.

| Repository, at its local default branch | Findings returned | The worst, and what the Lead checked |
| --- | --- | --- |
| switchboard-public, `265617cc` | 18 | A security control that proves a test by breaking the code can no longer apply its edit: its find text matches zero places at that commit, so the control stops at setup. The Lead counted matches for every qualified edit in the pinned blobs: the other twelve match exactly once, this one matches none. The stale "four local journeys" (E4) is in the report too, and the Lead checked it. |
| codex-router, `293bba90` | 25 | The board verification recipe filters for two test namespaces that no test file defines at that commit, and the review file routes board changes to that CI lane as proof. The Lead read the end-to-end aggregate, which holds two other modules, and searched the tree: the two names appear only in the verification skill, its reference and two working documents. |

The other 41 findings were read in the helpers' reports and not reopened by the Lead. Both helpers report that they changed nothing in the audited repository and ran nothing against it.

What the trial changed in the draft. Each helper ended its report with the places the skill left it unsure, and nine were corrected before this revision: "edits no file" now says "in the repository it audits"; the inventory is of entry-point commands, not every cited test; a standard's requirements are taken and its write procedures left; a repository's convention counts only where it is written down; for something missing, the second anchor is the place it would be; a job's wiring is told apart from its required status, which a repository can't show; an entry point is defined; a receipt is told apart from a summary of an older run; and "worst first" has an order.

Limits. The helpers were Sol sessions, which are not the test agents, and there was no control. The draft's two sibling loads were resolved by the request, because the draft is not installed. One helper looked at a memory index before it reached the request's no-memory line, and said so. The trial shows the draft can be followed on two large real repositories and returns checkable findings; it does not show what the installed skill changes, or that the 41 unchecked findings are right.

## Trigger trial

Each prompt runs in a fresh session that sees the skill's description beside its neighbours and nothing of this set; the loaded skill is read from the host's record.

| Skill | True prompt (should load) | Near misses (should stay quiet) |
| --- | --- | --- |
| `practices-review-maintenance` | "This repo has no review file. Write one from how we've actually broken things." | "Review this pull request against REVIEW.md." (`role-reviewer`). "Is our review file still accurate?" (`audit-verification-and-review`) |
| `audit-verification-and-review` | "Before I trust the verify skill and REVIEW.md in this repo, tell me what's stale in them. Don't change anything." | "The verify skill's login journey is broken, fix it." (`practices-verification-maintenance`). "Go through the billing tests and tell me what's worth keeping." (`audit-tests`) |

`role-reviewer`'s description is unchanged. Not applicable.

## What stays unverified

- Any effect of the new wording on what agents do, until tasks F to I are run with their controls.
- Whether a review file written by this practice shortens review; E9 is an estimate from history.
- The pilot's score with an independent holder of the set-aside cases; the one run had its writer score it.
- Whether a rubric can be read at a policy revision where no Git checkout is available to the Reviewer.
- The merge base as a default policy revision in a repository whose default branch moves often and is protected.
- Whether "not checkable by reading" is used honestly or as an exit; task H's seeded items are all checkable, so it does not test that.
- What the audit does in a repository that keeps its rules under another layout; the trial's two repositories use the owner's convention.
