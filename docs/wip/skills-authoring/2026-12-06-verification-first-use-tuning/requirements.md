# Requirements: tuning practices-verification after its first real uses

Part 1 of 4. Then [specification.md](specification.md), [skill-design.md](skill-design.md), [skill-verification.md](skill-verification.md).

## The change

- **Class:** `behavior-changing`. It alters the main path of `sunstack-dev:practices-verification` (step 2's closed-route judgment and a moved principle load, step 4's isolation and driving lines, step 7's parts), and the rules of two references (`project-verification-selection.md`, `browser-observation.md`). The trigger, the description and every other reference stay as they are.
- **Run kind:** `update`, one run, one skill.
- **Reusable behavior:** This skill helps agents reliably verify a declared behavior on its real target under a limited grant, when the route is blocked, the claim has parts, or the target already runs, by deciding early and plainly what can and can't be observed and never crediting what wasn't.

## The need and the success definition

The owner asked, 6 December 2026: "codex router, agent-collaboration and UI for auth need verification validation, you should spawn Codex with the skill and get a report to see how well it works." Three Sol sessions each loaded the installed 3.16.0 skill by name and tried to verify one declared behavior on two repositories: a debug Router's start and stop, a command-line tool's manual against the installed tool plus live reads, and passkey sign-in on a local web target. Two had a second round with a wider grant.

The Lead's reading: the skill kept the verifiers honest. None reported a pass it hadn't observed, each pinned what it was looking at, and each told a setup or permission gap apart from a product failure. The friction was in deciding early that a route couldn't be reached, and in a few lines that read two ways.

Success, in the owner's terms: the skill works on real verification requests. Observably: a verifier names early, and in the skill's words, which of three ways a route is closed and what would open it; reports each part of a claim with its own state; attaches to a named running service instead of starting another; falls back to reading a script's help when running it would breach the grant; and reads the Playwright and scoring lines one way only. The lines the verifiers said worked stay as they are.

The skill stays level in what an agent must hold; a sentence is replaced before one is added.

## Who reaches the skill, and when

Unchanged: an agent unprompted or by name when checking a declared behavior on its target; `practices-verification-maintenance` step 4 and other skills that load it for a live pass; the Verifier role.

## Evidence

Each point was seen once or twice, in three sessions on two repositories, on 6 December 2026. None is a recurring failure, and none was reproduced.

| Signal | Source |
| --- | --- |
| Router start and stop, not observed: artifact present, route needs credentials and the normal home | `tmp/first-use-evidence/verification/router-commission.md`, `router-report.md` §4 |
| Installed CLI manual: help observed and holds; live reads not observed (round 1); live reads observed and fail with typed refusals (round 2) | `cli-commission-1.md`, `cli-report-1.md` "How the skills were to use"; `cli-commission-2.md`, `cli-report-2.md` "What was new" |
| Passkey sign-in, not observed: a no-build grant can't reach it (round 1); the browser crashed on a sandbox denial (round 2) | `auth-ui-commission-1.md`, `auth-ui-report-1.md` "How the skills were to use"; `auth-ui-commission-2.md`, `auth-ui-report-2.md` "New findings" |
| The Lead's eight rulings | `tmp/skill-writing/2026-12-06-verification-first-use-tuning/commission.md` |

## Authoring basis

`user-directed intent`: the Lead's eight rulings, under the owner's request. The quoted friction points are the signals behind them; no failure was reproduced, and every verifier reached an honest result despite the friction.

## Non-goals

- The result words "supported, unsupported or unknown" stay (ruling 8).
- Points about the repositories' own verification skills (`verify-codex-router`, `verify-auth`) and the command-line manual are owed to those repositories ([skill-design.md](skill-design.md), "Owed elsewhere").
- No new reference, script, schema or checked rule; `native-observation.md`, `terminal-observation.md`, `service-and-library-observation.md`, `interface-exploration.md` and `verification-drivers.md` are unchanged.
- No behavior run in this change (see [skill-verification.md](skill-verification.md)).
