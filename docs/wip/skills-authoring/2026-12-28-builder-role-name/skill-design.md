# Skill design

## Runs

Second commit of the shared pull request, after v1 is deleted. It carries all thirteen runs, because the skills call each other by path. Each run names one skill.

| Run | Skill | Files (under the skill's folder) | Words |
| --- | --- | --- | --- |
| 1 | `role-builder`, folder renamed from `role-implementer` | `SKILL.md`, `agents/openai.yaml`, `references/working-with-lead.md`, `references/working-with-verifier.md` | 20 |
| 2 | `practices-manage-agents` | `SKILL.md`, `references/recipient-startup.md`, `references/delegation-examples.md`, `references/implementer-verifier-pairing.md` renamed `builder-verifier-pairing.md` | 41 |
| 3 | `role-lead` | `SKILL.md`, `references/accepting-work.md`, `ui-acceptance.md`, `working-with-reviewer.md`, `working-with-verifier.md`, `working-with-implementer.md` renamed `working-with-builder.md` | 37, and the planning skill's name in 2 |
| 4 | `role-verifier` | `SKILL.md`, `agents/openai.yaml`, `references/working-with-lead.md`, `working-with-implementer.md` renamed `working-with-builder.md` | 44 |
| 5 | `role-initiative-lead` | `SKILL.md` | 7 |
| 6 | `role-reviewer` | `SKILL.md`, `references/working-with-lead.md` | 3, and "author" in 4 |
| 7 | `plan-delivery`, folder renamed from `plan-implementation` | `SKILL.md`, `agents/openai.yaml`, `references/steps-and-proof.md` | 4, and its own name in 2, its title and its label |
| 8 | `design-verification` | `SKILL.md` | 1 |
| 9 | `practices-collaboration` | `SKILL.md` | 3 |
| 10 | `practices-show-me-your-work` | `references/record-entries.md` | 1 |
| 11 | `presentation-show-worklog` | `references/read-and-summarize.md` | 7 |
| 12 | `practices-decisions` | `references/record-and-settle.md` | one gloss |
| 13 | `practices-review` | `references/investigating-the-change.md` | "author" and "the Lead's" |

Beside the runs, in the same commit:

- `AGENTS.md`, `plugins/sunstack-workflow-v2/AGENTS.md` and `docs/architecture/skill-system.md`. The rename makes their words untrue, so they travel with it.
- `plugins/sunstack-workflow-v2/.codex-plugin/plugin.json`: the long description and two default prompts.
- Tests that hold the old paths or heading: `split-role-checker-contract.test.ts`, `v2-cruft-removal-contract.test.ts` and `v2-manage-agents-catalog-contract.test.ts`. The first also gets `role-lead/references/working-with-builder.md` in its list of files that must exist. Tests of recorded cases and of files removed earlier stay.
- Versions and one changelog entry, once for all four commits. The numbers are taken fresh against merged `main` when the pull request opens; #280 and an unfinished design already claim some.

## Surfaces

- **Trigger:** the names of `role-builder` and `plan-delivery`, and one word in the description of `role-builder`. Invocation stays as it is. No other description names the role.
- **Main path and depth:** the same steps, references and call forms. Calls change their target path only.
- **Sensitive surfaces:** the installed-plugin refresh, deferred to the release step below. No script, network or credential surface is touched.
- **Topics applied:** `change-classes`, `descriptions-and-invocation`, `calls-and-placement` (one home after a move, no forwarding stub), `platform`, `proof-claims`, `security`.

## The other repositories

**devfiles**, one pull request from its own worktree: `shared/my_agents.md` lines 59, 61, 64 and 66; line 263, which sends every agent to `sunstack-workflow-v2:plan-implementation` (D7); the matching line 83 in `shared/check-my-agents.ts`, which fails if only one of the two changes; one line in each of the two agent-context templates.

**Verify skills**, one pull request per repository, never with product code. All under `.agents/skills/`:

- Router, `verify-codex-router/references/`: `central-runtime.md`, `client-actions.md`, `d1-central-mail.md`, `input-consumption-ack-proposal.md` (two), `restore-recovery.md`, `s9-new-entry-journeys.md`, `sessions-fixture-receipts.md`, `source-qualified-outcome-proposal.md`, `typed-callbacks.md`.
- Terminal app, `verify-agentswitchboard-tui/`: `SKILL.md` (two), `references/stage1-paging-journeys.md`, `references/staging-wss-cutover.md`.
- The website has none. Neither the website nor the app shows the role on screen today, apart from one made-up name in the website's UI demo.

**Found outside the named scope:** the same word in the verify skills of AgentStudio (two), agent-fleet-sync (two) and sunstack-tools (31, in 22 files). Proposed as the same edit, later.

## Order

All of it in one quiet hour, while no Implementer is working:

1. Merge the skills pull request, refresh the installed plugins for every client on every Mac, and check that `role-builder` and `plan-delivery` are there.
2. Then merge devfiles, so that no agent reads a name that doesn't exist yet.
3. Restart each running Lead, or tell it to reread `practices-manage-agents`.
4. Run the two live checks in `skill-verification.md`.
5. Change the verify skills at any time after that.

## Sessions on the old version

- **A Lead that started before the refresh** still sends `role: implementer`. No `role-implementer` exists any more, and nothing promises what a new helper makes of that word. That is why the switch happens while no Builder is working, and why step 3 comes before new work.
- **Claude Code** keeps older version folders on disk for a while, so a running session still finds the old skill.
- **Codex and Antigravity** keep only the installed version. A running Implementer that rereads its role after a compaction finds no `role-implementer`. Steps 1 and 3 are there for this.
- **Another Mac** that wasn't refreshed has no `role-builder`. Refresh all of them together.

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | No alias, and no mechanism that refuses the old word | This repository leaves no forwarding stubs. The quiet moment does the work. |
| D2 | Ordinary "implementer" stays in the nine design-test places | "Two capable builders" would read as two agents holding the role. |
| D3 | The work log's `who:` tag becomes `builder`, with the older tag still read | No program reads the tag, and the file already treats `who:sidekick` this way. |
| D4 | Typed design records keep `implementer` | Their checker belongs to another repository, and published records use the word. |
| D5 | Dropped: both `AGENTS.md` files travel with the rename | The rename itself makes their words untrue, and the shared rule on such edits allows that. |
| D6 | `plan-delivery` | The owner's word, 28 December 2026. |
| D7 | Line 263 of `my_agents.md` changes too, in the devfiles pull request | It names the old planning skill. That pull request is then more than the Builder swap, so the owner reads it before it merges. |

## Coordination

- **Base:** `main` at `bc5b904d`.
- **Pull request #280** is open since 12 December and conflicts with `main` already. It adds or rewrites five lines that name the Implementer in `role-initiative-lead` and `role-lead`, and it must take fresh version numbers after this change. This change goes first. A new line there can merge without a conflict and bring the old word back, so #280, and the unfinished rework of it, runs the search in `skill-verification.md` before merging.
- **devfiles:** the checked-out `my_agents.md` is the file every session reads, and it has two uncommitted edits. The owner allowed committing them as they are, in a pull request of their own that goes first.
- An open devfiles branch adds a row beside the changed line in both templates. Keep both.

## Run status

All runs: `implemented`.

## Review record

Reviewed once, on 28 December 2026, by two reviewers from different model families. Accepted: the instruction files travel along, "author" in six places, fresh versions, counts by occurrence, the missing existence check, the right seat in the live check, no gloss in the carried guide. Accepted in part: the old call (D1). The second round, on the same day, found the earlier points closed. Accepted from it: the order above, the name check for every skill folder, and fresh versions for #280.
