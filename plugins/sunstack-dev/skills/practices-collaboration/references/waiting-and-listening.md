# Waiting and listening

Wait only on a real dependency, through the path that delivers it. While independent useful work remains, do that work instead.

A thread post alone does not wake an assignee; send the assignment directly. An armed listener still delivers thread or inbox activity.

## Choose the waiting path

| Dependency | Path |
| --- | --- |
| A pending direct-message reply, in an owner-opened chat (one the owner opened directly, where nothing has confirmed that replies reach you) | Make a boundary inbox read: once before you stop and once when you resume, load `agent-collaboration` and return the read's outcome: the reply, matched to the message it answers; no reply yet; the refusal; or `skill unavailable: agent-collaboration`. The inbox lists recent messages, not only new ones. A reply that arrived is no longer pending: act on it when it unblocks work. Otherwise stop with the pending reply named in the stop text. |
| Thread or inbox activity, or a reply in a separate conversation Router notifies | Arm the supported listener for the exact thread once, retain its identity, report it active, and yield. Session-delivered notifications need no additional wait call. When session delivery is unavailable, use a bounded process or call wait on that listener. |
| A future event, deadline, or follow-up | Save an authorized wake to the existing recipient, retaining the recipient, explicit expiry, and saved wake id. Cancel session-owned obsolete wakes on session retirement (preserving any owner-requested standing reminder). A wake schedules a later turn; it is not a passive wait. |
| An owner decision | Load `../../practices-show-me-your-work/SKILL.md` and return the recorded checkpoint in the work's record, post its notice on the work thread, and yield. |

For a pending direct-message reply in an owner-opened chat, make the boundary inbox reads; a wake may be added but never replaces them. For any other separate conversation without a thread listener, use its supported reply or event notification or an authorized wake, or report the capability gap. A Claude background command counts only when the host also delivers a native completion notification; `&` alone does not wake anyone. When a supported listener exists, do not substitute periodic wakes or list polls.

When a collaborator still owns remaining work and you have nothing independent left, make the boundary inbox read for a pending direct-message reply in an owner-opened chat; otherwise keep the armed listener or save one authorized wake. Then say in the stop text which one is done, active or saved. A stop-review hook cannot see the tool call, so the stop text is the evidence.

## While waiting

Watching selects future activity; listening delivers it. Neither shows that the recipient understood or finished anything. Activity is batched and debounced, so a short silence is not a failure, and a heartbeat needs no action. A scheduled wake cannot interrupt a tool call stalled on an interactive prompt.

Process received activity before acknowledging its exact scope. Fetching a page, receiving a batch, and acknowledging it are separate steps. Your own posts and the watch start boundary change what appears unread; use history for older context.

| Red flag | Required action |
| --- | --- |
| "just a quick check"; "the reply is probably in by now"; "one more list won't hurt" | Do not list, inspect, or fetch only to look for a reply. Keep the active wait; re-arm only after it ends and waiting is still required. The boundary inbox reads for a pending direct-message reply in an owner-opened chat, one before stopping and one on resuming, are not this; a read between them is. |
| "the recurring wake will unstick it if a command prompts" | A wake cannot interrupt a waiting tool call; never rely on wakes to rescue a prompt-risk command. |
| stopping while a collaborator owns remaining work without reporting its path: the boundary inbox read for a pending direct-message reply in an owner-opened chat, otherwise a saved wake or armed listener | Make that read, or keep the listener or save the wake; say so, then yield. Do not inspect the other session to keep this conversation alive. |
| a second listener for the same dependency | Keep the first; cancel the duplicate. |

## When the wait ends

After a listener finalizes, read its reason and any delivery rejection before deciding to re-arm. On an empty timeout, re-arm only when the deadline and assignment still warrant it. A timeout or cancelled wait does not show that the other agent stopped. Checking liveness after a dropped wait, or reading failure and recovery evidence, is a valid reason to inspect.

On resumption, cancel or adjust an obsolete wake and cancel a listener whose dependency ended. This does not change a reminder cadence the owner asked for. In an owner-opened chat with a pending direct-message reply, make the resume inbox read first.

A blocked wait process generates no model tokens, but each wake and each model-driven poll is a real turn that reprocesses context. Do not call waiting free, and do not claim every call costs the same.

Complete when the dependency has its path from the table (for a pending direct-message reply in an owner-opened chat, the boundary inbox read with its outcome and any still-pending reply named; otherwise an armed listener, a saved wake, a recorded owner checkpoint, received activity that was processed, or an exact capability gap) and the stop text says which.
