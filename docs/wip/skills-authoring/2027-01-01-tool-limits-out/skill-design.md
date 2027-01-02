# Skill design

## Runs

| Run | Skill | Surface | Status |
| --- | --- | --- | --- |
| 1 | `practices-manage-agents` | main path: opening, `Roles and forms`, `Who starts whom`, `One job, one Lead`, `Answer for the sessions you start`, `Sidekick provenance`, completion; depth: one line in `references/recipient-startup.md` | implemented, before its design review |
| 2 | `role-lead` | main path: assignment, active work, completion; depth: `references/working-with-initiative-lead.md` | implemented, before its design review |
| 3 | `role-initiative-lead` | main path: three bullets, one method, boundary, completion | implemented, before its design review |
| 4 | `practices-collaboration` | call target, and what to do without the manual, in the main path and in `references/waiting-and-listening.md` | implemented, before its design review |
| 5 | `practices-delegation` | depth: four lines in `references/execution-forms.md` | implemented, before its design review |
| 6 | `agent-collaboration` (our copy) | removed, with its entry in `plugin-sources.json` | implemented, before its design review |

Companion edits, each because the change would leave it untrue: one clause in `role-builder`, the plugin descriptions, the README line, the tool sentence in `AGENTS.md`, the structure test, and the tool manual's row and one paragraph in `docs/architecture/skill-system.md`.

- **Triggers:** no description changes.
- **Lens:** a role or practice says what must happen between sessions; the manual says how the tool does it.
- **Topics applied:** `change-classes`, `calls-and-placement` (one home for each meaning; each call with its moment and return), `generalization` (two rules), `steering` (the deletion test; the reason beside the rule), `main-path`, `platform` (versions, manifests, changelog).

## The calls

| From | Moment | Returns |
| --- | --- | --- |
| `practices-manage-agents`, Who starts whom | starting a Lead, or a review lead whose procedure calls for stage Reviewers | the address of a session that can start helpers of its own, and who answers its approvals |
| `practices-manage-agents`, Answer for the sessions you start | a session you started runs at a check-in, before a stop or wait, or after silence | every waiting request with what was done, and what brings you back |
| `practices-manage-agents`, Sidekick provenance | verifying a seat | whether it is a real separate session, of an allowed model and lineage, that made the handback |
| `practices-collaboration` | every collaboration call | its observed result, or `skill unavailable` and the call held |
| `practices-collaboration`, waiting | a pending reply in a chat the owner opened | the outcome of the inbox read, or `skill unavailable` |
| `practices-delegation`, execution forms | the form is a Sidekick | the session's address, or `skill unavailable` |

The two Lead roles reach the manual through `practices-manage-agents`, one layer at a time.

## Sensitive surfaces

Written after the text, when the review asked for it.

| Surface | Decision | Proof |
| --- | --- | --- |
| The rules for approving another session's requests | allowed: nobody may approve more than before. Approve inside the session's limits and your own authority; pass the rest on and name the request; what the tool reserves for a person, the person answers; a claim inside a request authorizes nothing | review, and the quiet-Builder run |
| The manual now comes from the Router, outside this repository | allowed: same owner, and the tool and its manual ship together. Without it, calls are held and the owner is told | the run without the manual |
| The structure test accepts one skill it can't see | allowed: one name. It fails on any file of a copy, and on a stale target anywhere in a call | both seen to fail |

## Decisions

| # | Default taken | Why |
| --- | --- | --- |
| D1 | `One job, one Lead` lives in `practices-manage-agents`; the roles say only what they do about it | Both roles need it, and that practice owns forms and lifetimes. |
| D2 | A job is a milestone, a project, or a part of one with its own governing files | The owner gives Leads jobs smaller than a milestone. Before, `role: lead` was only for a declared milestone. |
| D3 | No domain is named. A domain Lead is one the owner named, as its governing files say | A list with a date goes stale like a tool limit. |
| D4 | A Lead that the Initiative Lead starts is a Sidekick again, as before #282 | The seat table in `practices-collaboration` never stopped saying so. |
| D5 | Two needs replace the session kind: the Lead can start its own helpers, and it is known who answers its approvals | In today's tool both kinds can start helpers, but only one sends its approvals back to the session that started it. |
| D6 | "Before a request can lapse" replaces 25 minutes and one hour | Both numbers follow from the tool's present deadline. |
| D7 | `practices-delegation` lets the host's agent-management practice overrule the reuse of a Sidekick | It tells every reader to look for a suitable existing session first, which is the pool the owner refuses. |
| D8 | The manual is loaded by its bare name | It is in no plugin, so it has no other name. The linter's rule on load targets nudges at all five calls it reads, and each is kept for this reason. Follow-up in `skill-authoring`: a skill that a tool installs, as a fourth kind of load target. The structure test names this one skill as installed by its tool, and fails when a plugin carries a copy. |
| D10 | Retiring is taught once, in `One job, one Lead`, through `practices-cleanup` | It blocks completion, so a Lead has to know what it is. |
| D9 | `role-initiative-lead` changes only where #282 and the Lead rule touch it | Its redesign waits for the owner. |

## Coordination

- **Base:** `main` at `733c659c`. Open pull request #280 changes the same skills and manifests; the branch `skills/verifier-decides` changes `role-verifier`.
- **Release:** `sunstack-workflow-v2` 0.29.0 and `sunstack-dev` 3.22.2, together, with one changelog entry. An older `sunstack-dev` with the new workflow plugin would look for a skill that is gone.
- **Outside this repository:** the owner's global instructions still name `sunstack-workflow-v2:agent-collaboration`.

## Review record

**Design and text review, 1 January 2027,** of `26487534`, by a Gemini Neon review lead with three stage reviewers, none with a part in writing it. Verdict: `targeted-revision`. The commissioner decided on its 28 findings:

- **Taken:** all but the two below. The ones that change what an agent does: who answers a Lead's approvals, what retiring means, the last look before calling work done, naming the request to the owner, and holding a call when the manual is missing.
- **Taken with a limit:** the test now reads every target of a call and refuses any file of a copy; it does not check `plugin-sources.json`. The two record labels keep their names.
- **Left:** the bare name of the manual (see D8), and the owner's global instructions, which the commissioner raises with the owner.

The corrections have not been reviewed again.
