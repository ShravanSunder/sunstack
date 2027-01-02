# Specification

## What must be true afterwards

- **O1.** The role and phase skills and `practices-manage-agents` name no session kind, command, error or time limit of the collaboration tool. The quota commands beside the model table stay. `endpointId` and `sessionId` stay as our own labels for a record.
- **O2.** `practices-manage-agents` says that the tool's abilities and present limits are read from its manual, its help and its refusal.
- **O3.** The Initiative Lead starts a Lead itself and doesn't wait for the owner to open a session.
- **O4.** Each job gets a new Lead, which stays until the work is merged and recorded, and then retires. The reason and what retiring means stand beside the rule.
- **O5.** A domain Lead, named by the owner, is used again inside its domain only.
- **O6.** Lead, Builder, Verifier and Reviewer are separate sessions, never a subagent or a fork of the author.
- **O7.** Whoever starts a session answers for its approvals, looks for waiting ones at the moments named, and makes sure to be woken in time. Whoever starts a Lead knows who answers that Lead's approvals.
- **O8.** Every skill in both plugins that needs the manual loads the one the Router installs. An agent whose host doesn't list it reports `skill unavailable: agent-collaboration`.
- **O9.** No plugin here carries a copy of the manual, and `sunstack-dev` loads nothing from `sunstack-workflow-v2`.
- **O10.** The five workflow files together are shorter than before.

## The rules it adds, in two cases each

**"Every job gets a new Lead, which stays until that work is merged and its receipts are recorded, and then retires."**

| Case | What the rule says | Right? |
| --- | --- | --- |
| Where it should hold: a team with another tool gives a data migration to its agents the day after they shipped a web form | A new Lead, with the files it needs | Yes |
| A bad choice it never names: two small jobs go to one Lead at the same time, because both are small | Refused: each job has its own Lead | Yes |

Verdict: passes. Its exception names no domain: a domain Lead is one the owner named, and its governing files say so. That holds for a team with other domains, and it refuses a Lead that calls itself a domain Lead because it knows the code.

**"What the tool allows today stands in its manual, in its help and in its refusal, never in a skill of ours."**

| Case | What the rule says | Right? |
| --- | --- | --- |
| Where it should hold: another collaboration tool that can't start a session on another machine | The agent asks that tool and reports the refusal | Yes |
| A bad choice it never names: a practice that lists which models the tool offers this week | Refused: that is a present limit of the tool | Yes |

Verdict: passes.
