---
name: setup-repo
description: "Use when setting up a repository for agents, or checking that its AGENTS.md, REVIEW.md, VERIFICATION.md, RELEASE.md, AUTOMATIONS.md and required checks fit together. Not for scaffolding tools or config (scaffold-project)."
---

# Set Up a Repository

Base dependency: locate `sunstack-dev:presentation-html` using the host's listed skill path; from its skill directory go up `../..` to the base plugin root. Resolve every `sunstack-dev:<name>` there as `skills/<name>/SKILL.md`, including hidden principles; append reference suffixes beneath that skill. Never assume the two plugin caches are adjacent.

`AGENTS.md` is the only file every agent always reads. Agents reach the other files from there, so a file it does not name counts as missing. A repository is in step when `AGENTS.md` names each file with who reads it and when, every named file exists, and each rule stands in one place.

One question finds that place: does the rule hold in every repository, or only here? A skill says how a role works everywhere. A file says what counts in this repository.

## The set

| File | Who reads it, and when | Who writes it |
| --- | --- | --- |
| `AGENTS.md`, and `CLAUDE.md`, which leads Claude Code to it | every agent, always | `docs-maintain` |
| `REVIEW.md`, and a `review-<repo>` skill where its practice calls for one | 🔎 Reviewer before judging a change, ⚒️ Builder before opening a pull request | `practices-review-maintenance` |
| `VERIFICATION.md` | 🔬 Verifier before observing a change, ⚒️ Builder before handing one over | `docs-maintain` |
| a `verify-<app>` skill, where its practice calls for one | 🔬 Verifier, sent there by `VERIFICATION.md` | `practices-verification-maintenance` |
| `RELEASE.md` | 🦁 Initiative Lead, or whoever releases, before staging, a deploy or a release | `docs-maintain` |
| `AUTOMATIONS.md` | whoever reads a red check or edits CI | `docs-maintain` |

Every repository has the five root files, unless its own instructions name another home for one of them. Where there is little to say, the file is short: a library that is never deployed says so in `RELEASE.md`.

## Workflow

Setup and upkeep are the same run: a missing file is a finding like a stale one.

1. **Name the repository and your grant.** Name the checkout, its default branch and commit, the paths you may write, and whether the request covers the host's merge rule, which refuses a merge while a required check is red. Use a branch that carries no product code.
   Completion: each is named, or the missing one is returned as a question.

2. **Check the set. Change nothing yet.**
   - **Both directions.** `AGENTS.md` names every file of the set with its reader and moment, and every path it names exists.
   - **Claude Code.** The root `CLAUDE.md` is a link to `AGENTS.md` or imports it with `@AGENTS.md`. Words like "Read AGENTS.md" do not load it.
   - **Content.** MUST load `sunstack-dev:docs-maintain/references/doc-roles.md` and return, for each file, what it lacks and what belongs in another file.
   - **Copies.** IF a rule stands in two files, or in a file and a skill, MUST load `sunstack-dev:principle-one-owner-per-truth` and return the rule's one home, and each other copy to delete or turn into a link.
   - **Merge rule.** GitHub keeps it in two places: `gh api repos/<owner>/<repo>/rules/branches/<branch>` and `gh api repos/<owner>/<repo>/branches/<branch>/protection`. Read both, because a 404 from one says nothing about the other. Compare the required names with the jobs of a recent pull request.

   Completion: one list of findings, each with its file and line and its writer from the table; and the merge rule as read, or the host's answer that it can't be set.

3. **Fix each finding through its writer.** Take every fact from this repository's own code, CI and instructions, never from another repository's file. Steps that several repositories share stand in one of them, and the others link there.
   - IF a finding is in `AGENTS.md`, `CLAUDE.md`, `VERIFICATION.md`, `RELEASE.md` or `AUTOMATIONS.md`, load `sunstack-dev:docs-maintain` and return each change with the source of its facts. `AGENTS.md` gets one table near its top: each file, who reads it, when. What else stands in `CLAUDE.md` is kept.
   - IF a finding is in `REVIEW.md` or the review skill, load `sunstack-dev:practices-review-maintenance` and return its outcome, the files it changed and its gaps.
   - IF a finding is in a verify skill, load `sunstack-dev:practices-verification-maintenance` and return its outcome, the files it changed and its gaps.
   - IF you are about to add a file or section the set does not call for, MUST load `sunstack-dev:principle-justify-the-complexity` and return what goes wrong in this repository without it, or leave it out.
   - Change the merge rule only when the request covers it. Otherwise return the exact setting to make. Where the host can't set one, `AUTOMATIONS.md` says that whoever merges reads the checks first.

   Completion: every finding is fixed, or returned with its reason; and every rule you removed has its new home, or the owner decision that retired it.

4. **Read it as a newcomer.** MUST load `sunstack-dev:principle-write-for-the-reader` and return, for each reader in the table and one real change, the way from `AGENTS.md` to the first thing that reader must do, or the place where it breaks. Then run step 2's check again on your branch.
   Completion: no way breaks, and the check finds nothing that is not already returned.

## Return

Return `in step`, `changed` or `blocked`; each finding with its fix; the old and new text of every rule that changed, for the owner to read before the merge; the removed rules with their new homes; the merge rule as it stands; and the gaps.

Not done while a file the set calls for is unnamed or missing, a rule stands twice, a removed rule has no home, the merge rule was not read, or the branch carries product code.
