# Work-home discovery

Find the one thread that holds this work, or return why there is none. Stop at a chosen thread or at `no-home: <gap>`; do not start the work's first post here.

## Order

1. **Supplied reference first.** When the commission, a checkpoint, or the owner supplies a work reference, check its service and subject, read the root and recent history, and use it. A supplied reference that fails the check is a gap to report, not a reason to search for a replacement silently.
2. **Workspace and area listing.** List admitted workspaces (`workspace list`), then areas (`area list`) and threads (`thread list`), following pagination. Use `post search` when names are broad or the thread isn't immediately visible. If several workspaces or areas could fit, do not select the first match.
3. **Descriptions.** Read the candidate workspaces', areas', and threads' descriptions and recent posts before choosing. `project list` is unavailable in `agent-collaboration` 0.1.233. When the governing files, a checkpoint or a thread reference supplies a project id, read the project's description with `project show`.
4. **Choose the thread.** Reuse the existing work thread for this work when one exists. Otherwise, inside an authorized workspace and area, create the fitting thread. Organize areas and projects only when authorized. Workspaces stay with the owner.
5. **Read before continuing.** Read the chosen thread and relevant history (`thread show` and `post list`), following pagination. Retain the exact reference (service, workspace id, area id, thread id, and project id when applicable) for handoffs and checkpoints. A resumed session has its own participation and reader state but the same discussion.

## Stop conditions

| Found | Return |
| --- | --- |
| a work trail is required and no project id is supplied in governing files or thread references | `no-home: no project id for <work>` |
| an existing or newly created work thread | the exact reference |
| no admitted workspace or fitting area | `no-home: no workspace or area for <work>` |
| access denied or service unavailable | `no-home: access <observed error>` |
| several candidate workspaces, areas, or threads with no way to choose | `no-home: ambiguous <candidates>` |

An empty search does not authorize creating a workspace. An access denial is not evidence that no workspace or thread exists. Report it as observed and do not switch identity, transport, or service to get past it.

Complete when the return is an exact reference that was read, or a `no-home` gap that names what was checked.
