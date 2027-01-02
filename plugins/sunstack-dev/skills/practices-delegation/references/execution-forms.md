# Execution forms

This reference owns how a helper's conversation is created, reused, continued and recovered. Inputs: the chosen form and model, and the role when the host's workflow gives one. Return the supported route, the lifecycle and the history boundary for that form. Complete when the route, lifecycle and history boundary are chosen and the identities you'll keep are named. For a Sidekick, unless its role gets a new session for each job, that means a suitable existing session was looked for and reused if found; only when none exists is a new one created, and a failed lookup is not proof that none exists. A native Subagent is spawned through its host's tool, with no existing session to look for.

The role, when there is one, decides what the helper owns. The form decides only who manages its conversation and how long it lives; neither form grants design, acceptance or wider work.

## Subagent

A Subagent is a native subagent its parent spawns and manages. It lives for one bounded job, through that job's corrections, and returns its result to the parent. It contributes to the parent's trace and opens none of its own. It opens no separate sessions; further decomposition stays under the parent's job and host concurrency limits. A Subagent may have a thread id of its own, but other sessions can't address it through agent-router.

## Sidekick

A Sidekick is a separately managed session, addressed through the collaboration tool and reused across related work. Keep the model and effort it was created with. Reuse it across follow-ups, idle time and a cold cache; replace it only when its context is wrong or it is gone, and record why. When the host's agent-management practice gives a role a new session for each job, that rule decides. Apply the title the commissioner supplies, and check that it saved.

To create a session without starting its work, use agent-router's conversation create, which returns the address and starts nothing.

Keep one current row per Sidekick before any prompt that relies on its history: name, address, worktree, model and effort, status, last prompt, and what is expected back. Label each id with its transport (agent-router SessionRef or provider-native id); they are not interchangeable.

| When | Do |
| --- | --- |
| reconnect requested, or the local record is missing | find the session for the same worktree and resume it |
| auth or permission failure | fix it or report blocked; never widen permissions unasked |
| selected model or effort rejected or substituted | verify the effective model ID and effort, then report any mismatch as a capability gap |
| provider session limit | reuse or resume where the role allows it, otherwise report the capability gap; stop creating new ones |

## Choose the route

The exact model id follows the exact-id rule in `SKILL.md`.

- IF the form is Sidekick, load `agent-collaboration` and return the session address, or `skill unavailable: agent-collaboration` when the host does not list it.
- IF Codex spawns a Subagent, load `references/native-providers-codex.md` and return the spawn encoding.
- IF Claude spawns a Subagent, load `references/native-providers-claude.md` and return the spawn encoding.
- IF Cursor spawns a Subagent, load `references/native-providers-cursor.md` and return the spawn encoding.
- If the selected native form cannot run the required model or meet the assignment's access or history boundary, return that gap to the caller. Use another form only when the assignment's owner or the host's agent-management practice selects it under the same grant.
- IF agent-router can't meet the model, effort, access or title, report that gap to the commissioner. An access denial needs the grant, not a route switch.

## Continue

For a follow-up or correction, update the sources it points to and send it to the same agent in the same scope, in the call shape the host's workflow defines, or as a brief. Keep model, effort, identity and correlation in the supported tool metadata. Repeated delivery does not authorize replaying completed effects. A queued or delivered message is a stage, not a result: wait for the reply or result the job declares. When you're waiting on another agent's reply or on board activity, `practices-collaboration` owns how to wait.

IF a helper with write access or any external effect (a push, post or publish) ends or goes silent without a handback, then before you resume, replace or re-dispatch its job, MUST load `../../principle-design-for-failure/SKILL.md` and return what it may already have changed (worktree, branch, PR, posts) with the source you checked for each, and whether the next run adopts that change, cleans it up or waits.
