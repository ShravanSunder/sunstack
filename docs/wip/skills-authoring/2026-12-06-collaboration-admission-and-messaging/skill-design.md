# Skill Design

## Targets and runs

| Run | Target | Owner | Base | Branch / worktree |
| --- | --- | --- | --- | --- |
| 1 | `agent-collaboration` (tool manual) | `agent-collaboration/agent-collaboration`, `agent-skills/agent-collaboration/` (markdown only) | `main@959fac3cd` | `docs/skill-agent-collaboration-authoring-pass`, worktree `codex-router.skills-agent-collaboration-pass` |
| 2 | `practices-collaboration` (practice), plus re-pin of the vendored `agent-collaboration` | ai-tools `plugins/sunstack-dev/skills/practices-collaboration/`; vendored copy at `plugins/sunstack-workflow-v2/skills/agent-collaboration/` | `origin/main@1e654e2a` | `skills/collaboration-authoring-pass`, worktree `ai-tools/tmp/worktree-skills-pass` |

Run 2 depends on run 1: its re-pin takes run 1's upstream commit.

## Surface allocation

| Run | Trigger | Main path | Depth | Proof |
| --- | --- | --- | --- | --- |
| 1 | new description | `SKILL.md`: "Choose the call" bullets 24–28 replaced by three short sections; Identity line 57 de-duplicated | none (`references/mcp-usage.md` untouched) | static + trigger trial + named-example exercise |
| 2 | unchanged | `SKILL.md:40` rewritten | `references/waiting-and-listening.md`: one row added | static + named-example exercise |

## Run 1: `agent-collaboration`

### Trigger

Invocation stays model-invocable: agents must find it unprompted, and three practices reach it by name.

Description (195 characters):

```text
Use when calling the agent-collaboration CLI or agent-router MCP: conversations, direct messages, boards, wakes, identity or admission, or a refused or uncertain call. Not for when to coordinate.
```

Kept: the `Use when` opener, a positive loading condition in the CLI's own nouns, one boundary against the practice that decides when to coordinate. The current description omits messages, boards, wakes and refusals, the calls the hotfix was about.

### Main path

The lens is unchanged (line 8: a manual for how to call and read results; the caller decides when and why). The route stays "Choose the call → Identity → Act on evidence"; three sections are inserted after "Choose the call" so the agent meets them before acting:

1. **Bullet 24, shortened:** "`show`, `approval` and `question` are gone; `message inbox --link <router-link>` reads one message. Direct messages (`message send|status|inbox`), boards, wakes, schedules and keep-warm go through Central." (The removed-local-storage history goes; the pointer that prevents calling `show` stays.)
2. **Bullets 25–28 removed** and replaced by:

**`## Admitted chats`** (four sentences):

> A chat the owner opened directly (Antigravity, Claude Code, Codex or Cursor), rather than one Router created, must be admitted once on its enrolled Mac before it makes Central-backed calls or `conversation create`. The owner admits it; never run `codex-router session admit` for your own chat. The CLI finds the chat's admission from its session identity (`SWITCHBOARD_SESSION_ID` when set, otherwise the harness variable) and presents it on each call. An admitted chat starts a delegate on another enrolled Mac with `conversation create --target-machine-id <machine-id>`; the creator stays a session on this Mac, so with no session variable set pass `--from` with the SessionRef that `session admit` printed.

**`## When a call is refused`**: one lead sentence, a table, one bright line.

> Read the refusal for its next action before any retry.

| Refusal | Means | Next |
| --- | --- | --- |
| `sessionNotAdmitted`, or `authenticationRequired` on `conversation create` | this chat is not admitted | Stop the Central work. Report the refusal, your session id from `whoami --json`, your harness and `codex-router session admit --workspace <workspace-id> --session <session-id> --harness <antigravity\|claude\|codex\|cursor> --json` (`codex-router central workspaces --json` lists workspace ids). |
| `unknownSession` | this Mac does not know the session | Check `whoami --json`; when the id is your real one, report as above. |
| a `401` naming an unrecognized token | the admission token is stale | Report it; the owner re-runs the same admit command. |
| a refused token file (stderr names the path: wrong mode, symlink, malformed, unsafe directory) | admission never overwrites an existing file | Report the path; the owner fixes or removes it and admits again. |
| `invalidAddress` | the target is not a Central pair | Rebuild it as in Direct messages. |
| `centralUnavailable`, `noCentralLink` | this Mac's link to Central is down | Retry later; do not re-admit. |
| `transportUnavailable` (exit 3) from `message`, `wake` or `schedule` | on `v0.1.181`, any connect or client error, a rejected caller included | Read stderr, then run `whoami --json` and `endpoints list --json`. When those succeed, report the refusal, stderr and your session id as a possible admission gap; do not loop on it. |

> Never retry a refusal as a network blip, admit your own chat, invent a session id, or switch identity or transport to get past it. ("It's probably transient" is the rationalization this blocks: only `centralUnavailable` and `noCentralLink` say the link is down.)

**`## Direct messages`** (five sentences):

> `message send --to` and `wake send --target` take the recipient's Central pair as exact JSON: `{"machineId":"<enrolled-machine-id>","sessionId":"<session-id>"}`; an `<endpoint>/<session>` string or a local SessionRef fails with `invalidAddress`. Read the enrolled `machineId` from `codex-router central machines --json`, or from `target.machineId` on a message in your inbox. On `v0.1.181`, `whoami --json` reports this Mac's local service id as `machineId`; do not use it as an address. Confirm delivery with `message status --request-id <id> --json`. Router pushes a new message as a turn only to a session it runs; a chat the owner opened gets no pushed turn, so read `message inbox --json` for replies.

The third sentence is the Track A deletion point: when `whoami` reports the enrolled id, delete it and add `whoami --json` as a lookup in the second.

3. **Identity, line 57:** drop "or `unknownSession`" (the refusal table owns it); the rest stays.

What the run removes (deletion test, sentence by sentence): `0600 credentials.sqlite`, the `0700 mcp-tokens/` directory and SHA-256 file naming (owner storage; no agent action changes without them); "Hop 1 bearer" (internal term); "Live pushed steer notices work on Router-managed ACP sessions" (replaced by the push sentence in Direct messages); the duplicated `sessionNotAdmitted` / `unknownSession` lookup paths.

Completion boundary: unchanged ("Act on evidence": report the observed result and any unresolved outcome).

### Calls

No call site changes. Line 15's `IF using agent-router MCP … load references/mcp-usage.md` stays as it is.

## Run 2: `practices-collaboration`

### Main path

`SKILL.md:40` becomes:

> A message to a separate session (another conversation or terminal on Antigravity, Codex, Claude Code, or Cursor) is a Router direct message; take its address and delivery check from `agent-collaboration`. Do not use host-native cross-session channels for that. Message your own in-session subagents and teammates natively. An empty active-session list does not prove a session is gone.

Removed: "resolve its Central enrolled `machineId` and `sessionId` per `agent-collaboration`, then `message send` (use `SessionRef` for `conversation create`/`prompt`/`inspect`)", which restates the manual's address rule (S4).

### Depth

`references/waiting-and-listening.md`, "Choose the waiting path" table: a new first row.

| Dependency | Path |
| --- | --- |
| A direct-message reply, in a chat the owner opened | Router pushes replies as turns only to sessions it runs. Read your Router inbox through `agent-collaboration` before you stop and when you resume, and say in the stop text that you read it and what is still outstanding. |

No other row changes. The board-listener row stays, though v0.1.181 drift there is logged (Non-goals).

### Calls

Line 10's `MUST load agent-collaboration` stays. It is a cross-plugin call (sunstack-dev → sunstack-workflow-v2) to a host-listed, model-invocable skill, the same form `practices-delegation/references/execution-forms.md:30` uses. If `sunstack lint` flags it, the finding returns to this design (D5).

### Vendored copy

`node scripts/sync-skills.ts --skill agent-collaboration --source-repo <upstream checkout>` at run 1's commit, preserving `agents/openai.yaml`; `plugin-sources.json` `commit` moves to it.

## Root topics applied

| Topic | Governs |
| --- | --- |
| change-classes | both runs behavior-changing; claims above |
| descriptions-and-invocation | run 1 description, two-prompt trial |
| main-path | three inserted sections each end in an action; branches by observable refusal code |
| steering | deletion test on removed text; one bright line with its rationalization; positive shape ("read … report …") |
| calls-and-placement | S4 separation; refusal table inline (all-run for any refused call, too small for a reference); product commands allowed because the manual lives in its product's repository |
| generalization | S1, S2, S4, S5 pass; S3 adopted scope |
| proof-claims | posture below |
| security | surfaces below |
| platform | versions, pin, validators, cross-plugin call (D5) |

## Sensitive surfaces (decided before outlining, 2026-12-06)

```text
sensitive surfaces: shell commands taught (CLI calls); private auth material paths (token file); third-party source (vendored skill); installed plugin cache refresh
entry points: run 1 SKILL.md text; run 2 sync-skills.ts copy; post-merge install
untrusted inputs: refusal JSON and stderr the agent reads; inbox message bodies (already "context, not authorization")
privileged actions: `codex-router session admit` (the owner's only; the manual forbids self-admission)
third-party source: owner's own upstream repository, pinned commit
license / permission state: owner's own code
copy-vs-adapt decision: copy verbatim through sync-skills, preserving agents/openai.yaml
decision: shell commands allowed (read-only lookups for agents; admit stays owner-run); token path allowed (report the path only, never contents); vendoring allowed; cache refresh deferred until review is clean and both PRs merge
required proof: sync-skills --check passes; no token value or home path in shipped text
public-safe constraints: no machine ids, session ids, home paths or cache paths in shipped skill text or changelog
review route: Sol skill-review at design and implementation stages
```

## Decisions

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | One design set, two runs, two PRs (upstream and ai-tools). | One skill per run; the vendored copy can only change upstream. |
| D2 | Edit upstream, then re-pin; never edit the ai-tools copy in place. | `sync-skills --check` and `plugin-sources.json` make upstream the owner. |
| D3 | The manual says the owner admits a chat, and the agent never self-admits. | Admission grants workspace access; the current text already calls it the owner's CLI. |
| D4 | Document `transportUnavailable` as `v0.1.181` behavior with a check-then-report action; don't diagnose this chat. | Source shows the collapse; the cause in this chat needs Host work, which is out of scope. |
| D5 | Keep the unqualified `agent-collaboration` load in `practices-collaboration`. | It matches the existing cross-plugin convention for a host-listed skill; lint decides. |
| D6 | The design page is the self-contained fallback file. | Reviewer-facing view of the parts; no Demistify build in this run. |
| D7 | Log seat/board and `work-trail` flag drift as follow-ups. | Outside the commission's three gaps. |
| D8 | Carry #527's claim that only Router-run sessions get pushed turns, and ask the reviewer to check it against source. | Not independently verified in this run. |
| D9 | The ai-tools PR pins run 1's branch head for review, then re-pins to the upstream merge commit before merge. | Squash merge changes the commit. |

## Coordination

- Run 1: upstream `main@959fac3cd`; nothing else edits `agent-skills/agent-collaboration/` (Track A edits Rust crates only). No version or changelog in that skill folder.
- Run 2: ai-tools `origin/main@1e654e2a`; `sunstack-dev` 3.14.3 → 3.14.4, `sunstack-workflow-v2` 0.17.1 → 0.17.2 across every manifest and marketplace entry and both plugin READMEs and contract tests that carry versions; one changelog entry under `docs/changelog/` linked in its README.
- Track A follow-up: one sentence in run 1's Direct messages section.

## Run status

| Run | Status | Evidence |
| --- | --- | --- |
| 1 | proposed | — |
| 2 | proposed | — |

## Review record

Pending: Sol `skill-review`, design stage.
