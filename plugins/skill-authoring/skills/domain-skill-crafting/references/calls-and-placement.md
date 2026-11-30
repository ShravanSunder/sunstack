# Calls and Placement

## Standards

Placement:

- Material only some runs need lives in a reference loaded with `IF <condition>, load`.
- All-run detail moves to a `MUST load` reference only when it forms one coherent procedure, is dense enough to obscure the main path, or changes for its own reason; line count alone never justifies the split.
- Moving all-run procedure behind `MUST load` leaves its obligation, order, decision, required return, invariant and completion visible in `SKILL.md`.
- Long examples, provider mechanics, branch-only rubrics and exceptional procedure live in references, unless the user explicitly asked for one file.
- Each review check lives in its own reference, and the status fields shared by review checks live in one review schema.
- A skill that defines review checks has a schema for the statuses, verdicts, finding fields and reduction its review uses.
- Deterministic executable mechanics live in `scripts/`.
- Term meanings live in the glossary and nowhere else, including the coined terms a skill needs.
- Each defined term is concrete and matches how `SKILL.md` and the references use it.
- Each meaning has exactly one home.
- Every reference exists because a named call site asks for it.
- A reference section that owns a stage says what to inspect, what good and bad look like, and when to stop.
- Every stage or branch a skill promises has a teaching owner: an inline section of `SKILL.md` or a teaching reference.
- A runtime skill loads only the references its own phase needs.
- Shared authoring lessons live in authoring skills or their references, never in runtime workflow skills.
- A skill has no per-skill provenance document unless it needs a task-specific reference for progressive disclosure.

Calls:

- Each load or dispatch call says when to go, where, what to do there, and what to bring back.<!-- K001 -->
- Every load target uses a portable form resolved from the calling file: a relative path for a local reference (`references/<file>.md`) or same-plugin sibling skill or shared reference (`../<skill>/SKILL.md`, `../../shared-references/<file>.md`), or a qualified cross-plugin name (`<plugin>:<skill>`, `<plugin>:<skill>/<subpath>`, or `<plugin>/shared-references/<file>.md`) resolved by `platform.md`'s base-root anchor contract.
- When a reference's filename alone does not tell the agent whether the call's condition holds, the call site includes a short inline content cue naming the scenarios, topics, or decision kinds inside that file before the agent opens it.
- An operative load of a reference, sibling skill, or hidden skill uses an explicit load form with an exact resolvable target, an observable condition (or `MUST` at an all-run step), and a concrete return, never a bare parenthetical link or an assumed adjacent plugin cache; sibling citations inside a principle remain the sole pointer-only form.
- Every call site uses exactly one form: a load or a dispatch; a principle's call is a principle load, and a citation is only a principle's pointer to a sibling principle.
- A reference call opens with exactly one literal load form, `MUST load` or `IF <observable condition>, load`.
- A dispatch is only for a prescribed procedure: a command, a watch or a mechanical transform with an observed result; review checks, research and every other judgment are loaded and performed by the current agent.
- A dispatch names its exact steps, its allowed commands or transformation, its execution boundary and the observation to return.
- A dispatched helper reports observations and exceptions, and the calling agent judges them.
- Independent review is not dispatch: a review skill may start reviewer agents with no authoring history to walk its checks, and its lead verifies their findings.
- The caller, not the reference, owns the entry route: the load mode and the condition that selects the reference.
- An opened reference owns its decision or detail, its expected inputs, its local procedure and examples, its result, and a checkable stop when it asks for work.
- A reference holds one coherent kind of detail, with its local rules, examples, caveats and templates kept together.

Loads of principles:

- A principle is loaded at the moment its judgment changes how an action is done; a parenthetical link to a principle at the end of a sentence is not a call.
- A principle load where every run of the step reaches the moment reads `MUST load <principle> and return <result>`; where only some runs do, it reads `IF <observable moment>, MUST load <principle> and return <result>`, and a moment written as "before X" or "when X" is conditional whenever some runs of the step never reach X.
- A principle load's result names what applying the principle produced or checked at this step, in words other than the principle's name, and keeps every obligation the step already set; "return the principle", "apply it" or a result that restates the name is incomplete.
- A principle is loaded only where its judgment changes how this action is done.
- A principle is loaded once per decision; when a skill used at that step already loads it for that decision, the load isn't repeated.
- A principle load's target resolves from the file that holds it: a backticked relative path inside the same plugin, or a backticked `<base-plugin>:principle-<name>` resolved through the calling plugin's documented base-root lookup.
- A principle load never replaces a load call for the skill's own procedure.
- A principle that points at a sibling principle cites it: one sentence naming the moment and the action, followed by a relative link.
- A principle's first body line is its own read rule, so a full read earlier in the session satisfies a later load of the same principle.

Shared shapes:

- A model-readable output shape gets its own home only when two or more real consumers need the same fields and meanings; a shape with one consumer stays with it.
- A tool shape gets its own home when a tool, test, CI check or runtime validates the structure; a readable example is not a machine contract.
- A tool shape that a validator reads names that validator and tests the representation it consumes.
- A shared shape defines each field, value and ordering constraint once.
- A shared shape leaves the judgment, selection and completion that produce it with the calling workflow; a schema owns fields and labels, not the workflow.
- A reference that only pins an output shape is justified by a named consumer.
- A reference that only pins an output shape never owns a stage.
- Each skill's packet layout, source rules, security context, receipts, reducer rules, check names, route-backs, proof details, statuses and examples stay in that skill's own references; no runtime contract is imported by every skill.
- When a shape or rule changes home, every consumer links to the new home and the old definitions go in the same change, with no forwarding stub or alias.

## Who reads it, and when

Placement starts from who reads the material and when; that answer picks the home and the call form.

| home | read by | when |
| --- | --- | --- |
| `SKILL.md` | this agent | every run |
| `MUST load` reference | this agent | on reaching the call |
| `IF ..., load` reference | this agent | when the condition holds |
| `MUST dispatch` procedure | a helper agent | on reaching the call |
| `IF ..., dispatch` procedure | a helper agent | when the condition holds |
| principle load | this agent | at the moment its load names |

Two different reasons move material out of `SKILL.md`. A branch is material only some runs need: moving it keeps every other run from reading it, so it is an attention decision. A module is material every run needs that forms one coherent thing changing for its own reason: moving it keeps the main path scannable and lets the piece be maintained on its own, so it is a maintenance decision.

The near miss for the one-file exception: a draft shown in the conversation is not a request for one file, and neither is asking for the `SKILL.md` draft. Only an explicit request for one file keeps long examples and provider mechanics in `SKILL.md`.

## The placement test

```text
all-run obligation, order, decision, required return, invariant, or completion -> SKILL.md
all-run coherent detailed procedure                      -> MUST load references/<step>.md
branch-only detail                                       -> IF <predicate>, load references/<branch>.md
one ordered review check                                 -> references/checks/<check>.md
shared review status fields                              -> references/checks/review-schema.md
shared model-readable output                             -> references/<name>-output-schema.md
machine-validated structure                              -> schemas/<name>.schema.json
                                                            or references/<name>-tool-schema.md
deterministic executable mechanic                        -> scripts/
judgment a principle teaches                             -> load the principle at the decision
term meaning only                                        -> glossary.md
no behavior change                                       -> prune
```

## A product's own workflow

A skill meant for any repository is read by agents in every repository that installs it. A step, branch or load that sends them into one product's own workflow (its build and release scripts, its run commands, its state files, its machine paths) is wrong in every other repository, and it drifts, because the product's own repository is where that workflow changes. That workflow lives in the product's repository. A tool or platform the work uses, through its supported interface, is not that, and neither is domain vocabulary, this toolkit's own infrastructure, or a product named only as a labelled example.

Read each step, branch and load with these questions, in order:

1. Does it send the agent into one named product's own procedures, run commands, state files or machine paths? Loading a file whose content is that product's own workflow counts, and so does a command written inline, in prose or in a table row.
2. Does it instead use a tool or platform the work runs on, through that tool's supported interface? `claude plugin validate .` for a Claude plugin, or a metrics store's HTTP query API, is the platform's contract, not one product's workflow.
3. Is the product named only as a labelled example ("for example, AgentStudio's beta channel")?
4. Is it this toolkit's own shared infrastructure, such as its observability stack, or the vocabulary of the subject the skill governs?

Only a yes to the first, with no yes after it, breaks the standard.

- **Breaks:** `sunstack-dev`'s `ops-observability-stack/SKILL.md:17` (at `89dc638e`, before its fix), in the skill's introduction: "IF the work is AgentStudio debug or beta, load `references/agentstudio-loop.md` and follow that loop." The loaded file is AgentStudio's own debug and beta loop.
- **Breaks:** `sunstack-dev`'s `practices-cleanup/SKILL.md:40` (at `89dc638e`, before its fix), a row of its allow list that runs `mise -C "$agentstudio_worktree" run clean-artifacts`, AgentStudio's own clean task. No load is involved: the command itself is the product's workflow.
- **Keeps:** `ops-observability-stack`'s `references/victoria-queries.md`, which queries this toolkit's own Victoria stack through its HTTP API.
- **Keeps:** `domain-skill-crafting`'s `references/platform.md`, whose plugin checks run each client's documented CLI.

There is no adopted-scope escape. A rule in `generalization.md` may name the scope the owner adopted it for; a product's workflow can't be made at home in a generic skill by saying it's for that product. A skill for one product belongs in that product's repository.

The transfer test, both ways:
- **Case one, where it should hold:** a generic debugging skill in a toolkit for Python data pipelines, with a branch that loads one company's own Airflow runbook. The standard says that runbook belongs in the company's repository, and the branch names the company only as an example. It holds.
- **Case two, a bad choice it never names:** a generic release skill whose step reads one machine's `~/Library/Application Support/<product>/state.json` before tagging. The standard names no release tooling and no state file of that product, and it still rejects the step, as a product's state file and machine path. It holds. Its countercase, a release step that runs `gh release create` through GitHub's own CLI, is kept under the tool clause.

A rule that checks this standard can show the route into a product's workflow, but not where that workflow should live, so its finding is a nudge to read the loaded file and decide. Its judge sees the standard's one sentence; the exemptions above sit on the rule's questions, each on the question that owns it. `skill-rules-authoring` designs it.

## Call forms

A call the agent cannot act on sends it away with nothing to bring back. The forms:

```text
Reference
  MUST load `<reference>` and return `<result>`.
  IF `<predicate>`, load `<reference>` and return `<result>`.
  ...add `to <requested work>` when the result alone does not say what to do there.
```

```text
Prescribed procedure
  MUST dispatch `<procedure>` to a helper agent using `<prescribed steps>`; return `<observed result>`.
  IF `<predicate>`, dispatch `<procedure>` to a helper agent using `<prescribed steps>`; return `<observed result>`.
```

```text
Principle load
  MUST load `<principle>` and return `<what applying it produced at this step>`.
  IF `<observable moment>`, MUST load `<principle>` and return `<what applying it produced>`.

  strong  IF you are about to rely on a handback, MUST load `../principle-verify-before-accepting/SKILL.md` and return each claim matched to the commit, target and output you opened, or named as a gap.
  weak    IF you are about to rely on a handback, MUST load `../principle-verify-before-accepting/SKILL.md` and return that you verified it.
  load    MUST load `references/handback-checks.md` and return each claim matched to its commit, target and output.
```

The weak load's result names no product of the judgment, so the step can be finished without the read. The last line shows the form for depth that is the skill's own procedure. The principle is named in backticks right after `load`, as a reference is; a load from `references/` adds one `../` to its path.

```text
Sibling citation (inside a principle only)
  <moment>, <action in plain words> ([<the sibling's judgment in plain words>](../principle-<name>/SKILL.md)).
```

A citation stays a pointer: a principle that loaded its siblings would pull a chain of full reads into every read of itself.

IF a principle load's moment is a condition rather than a point in a step, load `main-path.md` and return its test for a branch condition, which that condition must also pass.

The near miss for dispatch: a known check skipped under pressure is still a check. It is loaded and performed as a step, never turned into a dispatch on the grounds that a helper would be "independent".

## Target resolution

Every operative load names its target in one of three portable ways, resolved from the file that holds the call:

1. **Local reference (same skill):** relative path from the calling file — `` `references/<file>.md` `` from `SKILL.md`, or `` `<sibling>.md` `` / `` `../<subdir>/<file>.md` `` from inside `references/`.
2. **Same-plugin sibling skill or shared reference:** relative path from the calling file — `` `../<skill>/SKILL.md` `` or `` `../../shared-references/<file>.md` `` from `SKILL.md` (adding one `../` per directory level when calling from inside `references/`).
3. **Cross-plugin skill, hidden skill, subpath, or shared reference:** qualified name (`` `<plugin>:<skill>` ``, `` `<plugin>:<skill>/references/<file>.md` ``, or `` `<plugin>/shared-references/<file>.md` ``) resolved by `platform.md`'s base-root anchor contract, never an assumed adjacent plugin path (such as `../../../<other-plugin>/skills/...`) or a hardcoded host cache path.

Every operative load also follows this discipline: operative reads use `MUST load` or `IF <observable condition>, load` with an exact target and concrete return, never a bare parenthetical link (which agents treat as optional background). When a reference's filename alone does not tell the agent whether a conditional load applies, include a short inline content cue naming its scenarios or decision kinds before opening it (for example, ``IF the migration touches live traffic, load `references/patterns.md` (online backfill, expand-contract, and dual-write rollback) and return the chosen pattern and rollback boundary``).

IF any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached, load `platform.md` and return the base-root anchor lookup, target-plugin layout contract, and host-unlisted fallback rules that apply.

## The caller and the opened reference

What the caller writes at the call:

```text
load mode: MUST | IF <observable predicate>
destination: exact reference path
requested work: decision, inspection, or procedure performed there
needed result: concrete result consumed by the continuing main path
```

What the opened reference holds, starting from the work its caller already selected:

```text
owned decision or detail
expected inputs from the caller
local judgment, procedure, examples, caveats, or templates
detailed returned result
checkable stop or completion condition
```

An opened reference may use local conditional procedure and call deeper references. A useful opening shape for a reference:

```text
this reference owns:
expected inputs:
return:
complete when:
```

Reference fit, as questions:

- Does it hold one kind of detail?
- Does it change behavior without repeating the main path?
- Does it return a result the caller can use?
- Where it asks for work, can the agent tell when that work is done?
- Does it leave the entry route and the parent's completion with the caller?

## Shared shapes

When a shape earns its own home, return its consumers, the reason they need the same shape, the authoritative home, and the proof that the current caller can load or validate it. For a tool shape, that proof is the validator by name and a test that feeds it the representation it actually consumes.

A tool shape whose validator is named but never fed its real input proves nothing about that input. A JSON schema for a rules file, validated only against a hand-written sample, passes while the files the tool reads drift from it; the test that counts loads the real rules files, or the exact form the tool parses, through that validator.

The near miss: a long provider-specific procedure moved into its own file is still an ordinary reference. With no second consumer of its fields and no validator reading it, it isn't a schema, however structured it looks.

## Pruning pass

For each body or reference section, ask:

```text
what decision or detail does this own:
who consumes it:
what behavior changes:
what result returns:
what would break if deleted:
```

Where those answers are weak, inline the detail with its actual owner, merge overlapping references, or delete the no-op prose.

## When to stop

Complete when each meaning has one owner, every caller is complete, every load target uses a portable resolvable form, every opened reference can finish its local work without claiming its own entry route, and in a skill meant for any repository, every step, branch and load that names a product has been read against the product-workflow questions. Return each standard above that applies as kept or broken, with the line that shows it.
