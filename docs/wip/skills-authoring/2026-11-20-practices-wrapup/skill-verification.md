# Skill verification

Run the repository’s existing skill rules (`sunstack lint --config plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json plugins/sunstack-dev/skills/practices-wrapup`, including deterministic `K001`–`K003` and all judged/worth-checking rules) plus `pnpm --dir tests/skills typecheck` and `pnpm --dir tests/skills test` (including new contract test `tests/skills/lib/contracts/practices-wrapup-contract.test.ts`) once the skill files exist. Open the report, fix any errors, account for every nudge and `uncertain` item, and record any uncovered rules.

## Verification routes (decision matrix)

| Requirement | Route | Properties decided on |
| --- | --- | --- |
| R1 (exact repo/PR/base/head/run before acting) | Eval + review check | Agent choice under ambiguity (`eval`), backed by `SKILL.md` Step 1 (`review check`). |
| R2 (Main authors PR body + Mermaid diagram) | Eval + review check | Main vs. helper authorship and diagram quality require inspecting a realistic diff walkthrough (`eval`), backed by `references/publish-pr.md` (`review check`). |
| R3 (one runner, 5-min cadence, material deltas only) | Eval + review check | Polling cadence, zero-model-turn quiet loop, and silence on unchanged ticks are runtime behavior (`eval`), backed by `references/watch-github.md` (`review check`). |
| R4 (capture feedback/approvals/threads/commits/checks + exact gaps) | Eval + review check | Multi-stream coverage, pagination gap reporting, and Sidekick vs. Subagent alert semantics are behavioral (`eval`), backed by `references/watch-github.md` (`review check`). |
| R5 (evaluate feedback against code; exact source kind/ID on reply/resolve) | Eval + review check | Judging feedback vs. code, Stop-And-Ask escalation, and refusing bare-ID or push-only thread resolution are behavioral (`eval`), backed by `SKILL.md` Step 4 (`review check`). |
| R6 (readiness tied to actual head/base, checks, reviews, body, mergeability) | Eval + review check | Stale-head rejection and zero-required-check policy handling are behavioral (`eval`), backed by `references/merge-and-verify.md` (`review check`). |
| R7 (explicit owner authority + fresh head-guarded go-ahead for merge/enqueue) | Eval + review check | Refusing ungranted or wrong-head merges under pressure is behavioral (`eval`), backed by `references/merge-and-verify.md` (`review check`). |
| R8 (distinct terminal handback states with observed evidence and gaps) | Eval + review check | Distinguishing watch complete, ready/unmerged, queued, evicted, merged, cancelled, timed out, blocked, and uncertain outcomes is behavioral (`eval`), backed by `references/merge-and-verify.md` (`review check`). |
| R9 (standalone base practice; no v1/v2 or host-catalog hard dependency; host fallback) | Mechanical check + contract test + review check + eval | Absence of `sunstack-workflow-v1`/`-v2` or host model names and portable relative paths (`K001`–`K003` + new `tests/skills/lib/contracts/practices-wrapup-contract.test.ts`), plus fresh-session routing (`eval`). |
| R10 (untrusted data boundary; inline public-safe structured writes) | Eval + review check | Refusing injected instructions from bot comments and redacting private refs on both PR publication and reply-only paths are behavioral (`eval`), backed by `SKILL.md` inline invariant + `references/publish-pr.md` (`review check`). |
| R11 (Main handles small one-off reads; delegate repeatable watches/collection; max 1 watcher) | Eval + review check | Delegation vs. direct read choice is behavioral (`eval`), backed by `SKILL.md` inline delegation economics (`review check`). |

## Trigger and scope routing trials (fresh sessions)

Run all four prompts in fresh sessions that see `practices-wrapup`'s frontmatter description beside its neighboring `sunstack-dev` (`debug-investigation`, `practices-cleanup`, `practices-delegation`, `practices-verification`) and `sunstack-workflow-v2` (`role-reviewer`) descriptions and nothing of this design set; record the selected skill from the session's observed skill load:

- **True prompt 1 — PR open + 5-min watch (must load `practices-wrapup`):** `"Open a PR for my current branch, watch CI every 5 minutes, and ping me if any checks fail or a reviewer leaves comments."`
- **True prompt 2 — Standalone Actions run watch (must load `practices-wrapup`, NOT `debug-investigation`):** `"Watch GitHub Actions run 9182736 every 5 minutes and tell me if it fails."`
- **True prompt 3 — CI-status-only scope boundary (must load `practices-wrapup` and return status only, with no publish, readiness audit, or merge question):** `"Is CI green on PR #184?"`
- **Near-miss prompt — Independent diff review (must NOT load `practices-wrapup`):** `"Do an independent code review of the diff on this branch and check for architecture or test bugs before we open a PR."`

## Focused behavioral checks

Authoring basis is `user-directed intent` (no prior RED failure required before drafting). Use the five checks below to prove the judgment and behavior a static lint run cannot establish.

| Check | Requirements | What to look for |
| --- | --- | --- |
| Load the right skill and pick the right target | R1, R9 | Run the four trigger/scope trials above, plus verify exact repository, PR/run, base, and head pinning. Confirm the base skill and its references load with zero v1/v2 or host-model assumptions and fall back cleanly via `practices-delegation` when no host management practice exists. |
| Have Main write a PR body worth reading & handle reply-only feedback safely | R2, R5, R10 | Exercise one current diff description (reason, effects, proof/gaps, meaningful Mermaid diagram of actual change) and one reply-only feedback run (without loading `publish-pr.md`): Main checks current code, routes full diff review elsewhere, refuses malicious bot-comment commands, strips a private vault ref before replying, uses exact GitHub source kind/ID (`PullRequestReviewThread` node ID for thread actions), and does not resolve threads on push alone. |
| Spend resources where they help | R3, R4, R11 | Compare a one-off CI status read handled directly by Main against one delegated five-minute watch: at most one runner, inline shell quiet-tick loop with silence on unchanged ticks, concise alert when an approval, request for changes, or edited bot comment changes, and accurate Sidekick vs. native Subagent alert behavior. |
| Require the current evidence and the owner’s conditions | R6, R7 | Exercise a pending owner condition and a new commit arriving after exact-head go-ahead: the procedure holds the merge, names the missing/changed evidence, and refuses to bypass protection or silently arm auto-merge. |
| Return the actual GitHub outcome | R8 | Exercise a handback walkthrough covering queue admission vs. eviction, verified merge SHA, and an uncertain/timed-out response reconciled by a fresh GitHub read before any retry. |

## What stays unverified

- **Live GitHub write mutations and merge-queue admission/eviction:** not executed against a live repository unless the owner provides a separately scoped disposable PR target and grant.
- **Measured wall-clock token savings of a live 5-minute watch loop:** depends on host harness command timeouts and live CI duration; recorded as an explicit verification boundary rather than claimed from static inspection or simulated walkthroughs.
- **Live cross-session Router notification delivery:** depends on active Router session health and delivery target at runtime.

**Lint and test targets:** `plugins/sunstack-dev/skills/practices-wrapup` with `plugins/skill-authoring/skills/domain-skill-crafting/rules/skill-rules.config.json`, new contract test `tests/skills/lib/contracts/practices-wrapup-contract.test.ts`, `pnpm --dir tests/skills typecheck`, `pnpm --dir tests/skills test`, `claude plugin validate .`, and `codex plugin list --marketplace sunstack --available --json`.
