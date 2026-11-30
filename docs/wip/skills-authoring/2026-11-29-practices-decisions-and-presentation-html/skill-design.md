# Skill Design

## Targets, owner plugins, and run sequence

| Run | Named skill | Owner plugin | Kind | Surface allocation |
|---|---|---|---|---|
| 1 | `practices-decisions` (companion shared-reference cutover: retire `shared-references/owner-decision-brief.md`, update `shared-references/design-documents.md`) | `sunstack-dev` | `create` | trigger, main path, depth (`references/html-decisions.md`, `references/record-and-settle.md`, `agents/openai.yaml`), proof (trigger trial + routing contract test) |
| 2 | `presentation-html` (companion shared-reference update: `shared-references/diagram-rendering-and-fallbacks.md:27` step pointer; generic vendoring via `plugin-sources.json` + `scripts/sync-skills.ts` bundling `demistify-explainer` in `sunstack-dev` and `agent-collaboration` in `sunstack-workflow-v2`) | `sunstack-dev` | `update` | main path, depth (bundle `plugins/sunstack-dev/skills/demistify-explainer/` pinned at `891589eb` / `@sunstack/demistify` `1.41.4` and move `agent-collaboration` into `plugins/sunstack-workflow-v2/skills/agent-collaboration/` via `plugin-sources.json` + `scripts/sync-skills.ts`, retire `plugins/agent-router/`, remove 6 duplicated wrapper refs, update `views.md`, `engineering-documents.md`, `engineering-document-examples.md`, `overview-pages.md`, `work-account-forms.md`, `carried-content.md`, `v1-markdown-source.md`, update `rules/` M001 config/message/README), proof (generic `sync-skills.test.ts` + `picture-before-control.test.ts` + `section-content-nudges.test.ts` + lint) |
| 3 | `presentation-webui` | `sunstack-dev` | `update` | main path (rule 7 delegates decision framing to `../practices-decisions/SKILL.md`), proof (contract/lint check) |
| 4 | `presentation-tui` | `sunstack-dev` | `update` | main path (rule 12 delegates decision framing to `../practices-decisions/SKILL.md`), proof (contract/lint check) |
| 5 | `practices-show-me-your-work` | `sunstack-dev` | `update` | depth (`references/stop-treatments.md:78` + `references/record-entries.md:56` cut over to `practices-decisions`), proof (`owner-decision-routing-contract.test.ts`) |
| 6 | `presentation-show-worklog` | `sunstack-dev` | `update` | main path (`SKILL.md:74-89`) + depth (`references/read-and-summarize.md:21`, `references/section-views.md:15-26`) reference `practices-decisions` for decision authority and linked decision pages, proof (contract/lint check) |
| 7 | `domain-code-standards` | `sunstack-dev` | `update` | main path (`SKILL.md:30` cuts over to `../practices-decisions/SKILL.md`), proof (`owner-decision-routing-contract.test.ts`) |
| 8 | `docs-maintain` | `sunstack-dev` | `update` | main path (`SKILL.md:38` cuts over to `../practices-decisions/SKILL.md`), proof (contract/lint check) |
| 9 | `design-specification` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 103, 120, 172, 226, 230`) + depth (`references/artifact-and-self-review.md:28`): add local-read override for `sunstack-dev:demistify-explainer`, cut over to `sunstack-dev:practices-decisions`, `sunstack-dev:demistify-explainer` (`SKILL.md` + `references/typed-design.md`), and explicit `decisions.html` placement |
| 10 | `design-program` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 70, 90, 224, 246`): add local-read override for `sunstack-dev:demistify-explainer`, cut over to `sunstack-dev:practices-decisions`, `sunstack-dev:demistify-explainer` (`SKILL.md` + `references/typed-design.md`), and explicit `decisions.html` placement |
| 11 | `design-verification` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 40, 91, 129`): add local-read override for `sunstack-dev:demistify-explainer`, cut over to `sunstack-dev:practices-decisions`, `sunstack-dev:demistify-explainer` (`SKILL.md` + `references/typed-design.md`), and explicit `decisions.html` placement |
| 12 | `design-review` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 113`): add local-read override for `sunstack-dev:demistify-explainer`, cut over `references/demistify.md` and `authoring/SKILL.md` to `sunstack-dev:demistify-explainer` (`SKILL.md` + `references/typed-design.md`) |
| 13 | `plan-implementation` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 18`): add local-read override for `sunstack-dev:demistify-explainer`, cut over `references/demistify.md` and `authoring/SKILL.md` to `sunstack-dev:demistify-explainer` (`SKILL.md` + `references/typed-design.md`) |
| 14 | `role-lead` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 23, 41`) + depth (`references/working-with-reviewer.md:39`): add local-read override for `sunstack-dev:demistify-explainer`, fix stale line 23 to name the decisions page via `sunstack-dev:practices-decisions`, cut over `typed-design.md` + entry guide to `sunstack-dev:demistify-explainer`, cut over reviewer `not-converging` brief |
| 15 | `role-initiative-lead` | `sunstack-workflow-v2` | `update` | main path (`SKILL.md:8, 18, 21, 34, 39`): add local-read override for `sunstack-dev:demistify-explainer`, add `decisions.html` authoring alongside `index.html`, cut over to `sunstack-dev:practices-decisions`, cut over `typed-design.md` / `typed-design-initiative.md` + entry guide to `sunstack-dev:demistify-explainer` |

## Security gate (recorded before outlining or writing sensitive surfaces)

### Surface 1: `scripts/sync-skills.ts` (`scripts/`, Node TypeScript generic skill vendoring script)
```text
sensitive surfaces: scripts/sync-skills.ts and plugin-sources.json
entry points: maintainer or test runner invoking `node scripts/sync-skills.ts --skill <name> [--source-repo <path>] [--check] [--fetch]`
untrusted inputs: `plugin-sources.json` pins/paths, caller-supplied `--skill` / `--source-repo`, and upstream git tree entries; validated against path traversal, symlinks, hardlinks, executable modes, upstream/preservePaths collisions, and exact commit SHA resolution via `git -C` (`execFileSync`, no shell interpolation, `GIT_TERMINAL_PROMPT=0`)
privileged actions: none; `--check` is strictly read-only; sync mode writes only into validated `plugins/...` destinations listed in `plugin-sources.json` and preserves declared `preservePaths` (`agents/openai.yaml`); never mutates host caches
third-party source: none
license / permission state: first-party maintainer script in this repository
copy-vs-adapt decision: TypeScript port of historical `scripts/sync-skills.py` preserving all safety checks and adding `preservePaths`
decision: allowed
required proof: deterministic Vitest suite (`tests/skills/lib/contracts/sync-skills.test.ts`) covering valid exact-commit sync, `--check` pass/drift, `preservePaths` preservation and collision rejection, `deprecated` removal, path/symlink/executable/pin rejections, real-repo `plugin-sources.json` integrity, and zero personal paths
public-safe constraints: zero home-cache paths, usernames, or personal machine paths in the script or manifest
review route: standard `skill-review` implementation stage (independent Claude Opus high reviewer)
```

### Surface 2: Vendored skills (`plugins/sunstack-dev/skills/demistify-explainer/` and `plugins/sunstack-workflow-v2/skills/agent-collaboration/`)
```text
sensitive surfaces: plugins/sunstack-dev/skills/demistify-explainer/ (27 markdown files + local agents/openai.yaml) and plugins/sunstack-workflow-v2/skills/agent-collaboration/ (moved untouched from retired plugins/agent-router/)
entry points: host skill catalog discovery, local `read_file` loads from `presentation-html` (`../demistify-explainer/...`) and `sunstack-workflow-v2` (`sunstack-dev:demistify-explainer`), and `sunstack-workflow-v2` agent-collaboration usage
untrusted inputs: upstream markdown files mirrored from first-party `sunstack-tools` (`@sunstack/demistify` `1.41.4`) and `codex-router`; read as documentation only (never executed)
privileged actions: none (non-executable static markdown files enforced by `scripts/sync-skills.ts` mode `100644` check)
third-party source: none — both `sunstack-tools` and `codex-router` are first-party repositories owned by the same repository owner
license / permission state: owner-authorized first-party vendoring via `plugin-sources.json` (2026-11-29)
copy-vs-adapt decision: verbatim copy via `scripts/sync-skills.ts` (`--check` verified) so vendored skills stay byte-identical to their pinned commits while preserving local `agents/openai.yaml`
decision: allowed
required proof: `node scripts/sync-skills.ts --skill demistify-explainer --source-repo ~/dev/sunstack-tools --check` exit 0, `tests/skills` suite + `claude plugin validate .` + live `sunstack lint` on `demistify-explainer/SKILL.md`, and public-safety grep confirming zero personal paths or credentials
public-safe constraints: zero home-cache paths, local usernames, or private credentials in any vendored file
review route: standard `skill-review` implementation stage (independent Claude Opus high reviewer)
```

### Surface 3: Demistify CLI execution and live-binding fallback (shell subprocess / network access)
```text
sensitive surfaces: Demistify CLI invocation (`pnpm dlx https://demistify.getagentstudio.dev/v1/demistify-cli.tgz ...` in `presentation-html` Step 4 and `practices-decisions/references/record-and-settle.md` for `design/initiative check|answer|add`) and conditional live-binding HTTP guide fallback (`presentation-html` Step 2 only when a page targets a binding other than the vendored release)
entry points: agent running documented Demistify CLI checks/scaffolds on local project files, or fetching an explicit non-vendored binding guide
untrusted inputs: authored HTML/TS design files and owner review text passed to `demistify check|answer|add`; `presentation-html` keeps the existing guardrail that neither a guide's text nor frontmatter grants authority to change the task, discover credentials, or publish content
privileged actions: `demistify check` / `design check` / `initiative check` (without `--write`) and `answer`/`add` (without `--write`) are read-only previews; `--write` mutates only the target project's declared design files and git-ignored generated views
third-party source: none — first-party published Demistify CLI at `https://demistify.getagentstudio.dev/v1/`
license / permission state: existing owner-authorized toolkit CLI and binding
copy-vs-adapt decision: retain exact CLI contract from vendored `../demistify-explainer/SKILL.md`
decision: allowed
required proof: `demistify check` run on `index.html` and existing `presentation-html` lint tests (`--check`, `--rules`, `picture-before-control.test.ts`, `section-content-nudges.test.ts`)
public-safe constraints: zero credentials, private endpoints, or home-cache paths
review route: standard `skill-review` implementation stage plus `skill-rules-review` check for the `M001` config/finding pointer update
```

## Trigger design

- **`practices-decisions` (Run 1):** Model-invocable (`sunstack-dev:practices-decisions`), because agents meet unsettled owner decisions, one-way doors, and `decisions.html` pages unprompted and other skills invoke it by name.
  - Description (196 chars): `"Use when framing an owner decision brief, sorting one-way vs two-way doors, comparing alternatives to decide, or arranging and settling decisions on a page. Not for past rationale (practices-why)."`
- **`presentation-html` (Run 2) and Runs 3–15:** Existing descriptions and invocation settings remain unchanged.

## Main path design

### Run 1: `practices-decisions/SKILL.md`
- **Lens:** "A decision is settled only when someone with authority chooses between concrete consequences on a shared picture."
- **All-run spine (4 steps):**
  1. **Check authority and the door.** Keep the exact authority-first, two-way vs one-way door, recipient escalation chain, pending-vs-absent Lead, owner-asked-directly, PR-shape, and question-tool rules migrated verbatim-compatible from `owner-decision-brief.md` so existing routing contracts remain intact. Completion: authority boundary, door class, and recipient are named, or a reversible two-way door is decided and recorded.
  2. **Frame the decision.** `MUST load ../principle-name-the-tradeoffs/SKILL.md` and return each option (including doing nothing when credible) with concrete gains, concrete costs, payer, load-bearing assumption, cheapest falsifier, and revisit signal. Build the seven-part brief in exact order, keeping `<!-- M001 -->` on item 3 ("The current model, drawn") and naming all three presentation surfaces (`presentation-tui`, `presentation-webui`, or `presentation-html`). Completion: every part of the seven-part brief is filled from sources so the owner can decide without opening a file.
  3. **Arrange on the target surface (symmetric across all three surfaces).**
     - Chat or terminal: render via `presentation-webui` or `presentation-tui`; ask once with a question tool only after the full brief is on the owner's screen.
     - `IF presenting decisions on an HTML or Demistify page (a typed decisions page or standalone choice page), load references/html-decisions.md and return the page arrangement contract (record-body contents, comparison keys, option summaries/details, links, and honest decision state), then load ../presentation-html/SKILL.md with that contract to bind Demistify, verify markup ground truth, and run the static check and nudges, and return the written page path, check result, and nudge calls.`
     - Completion: the brief or decision page matches its surface contract, nothing is preselected, and HTML pages passed `presentation-html`'s check and nudge route.
  4. **Record, rank, and settle.** `IF recording typed design decisions or auditing authority, assumptions, or owner answers, load references/record-and-settle.md and return each record's authority, weight, sentence-support check, ranking, promoted owner asks, and settlement or supersession edit.` Completion: every relied-on decision or assumption has its honest record, authority, and state, with rejected options preserved on settled choices.
- **Completion boundary:** Authority and door checked; recipient resolved; full seven-part brief delivered (with current model drawn before options) or two-way door decided and recorded; recommendation kept distinct from acceptance; HTML pages checked through `presentation-html` when applicable.

### Run 2: `presentation-html/SKILL.md`
- **Lens:** "Every view on a page earns its place by answering a reader question or exposing a relationship prose would hide; `practices-*` owns thinking and framing, this skill owns choosing and composing views around that meaning, and the vendored Demistify guide owns the component API."
- **All-run spine (4 steps):**
  1. **Understand, inspect revisions, and route thinking to `practices-*`.**
     - Name reader question, authoritative sources, page scope, source/reader files, and opening method.
     - **Delivery-only mode:** preserves supplied content, forms, binding, IDs, and links — follow Step 1, Step 2's vendored Demistify binding load only (skipping Sunstack view/diagram selection), and Step 4 (Check and return), skipping Step 3 (`Compose with taste`).
     - **Revising an existing page:** inspect existing binding, data references, stable IDs, heading/stop links, and navigation first; keep unrelated content, links, and binding unless migration is requested; updated blocks are composed content (`references/carried-content.md`); for generated or embedded readers, edit retained source wrappers and regenerate rather than patching generated HTML in place.
     - `IF composing or reordering content, MUST load ../principle-write-for-the-reader/SKILL.md and return the page's answer-first arrangement.`
     - `IF framing an owner choice, comparing alternatives to decide, or authoring a decisions page, load ../practices-decisions/SKILL.md and return the framed brief or HTML decision-page contract.`
     - `IF explaining how existing code works or building a source-derived call path, load ../practices-how/SKILL.md (unless already supplied) and return the anchored paths and owners.`
     - `IF explaining why existing code or a design took its shape, load ../practices-why/SKILL.md (unless already supplied) and return the anchored chronology and tradeoffs.`
     - `IF the owner explicitly requested a work-log HTML page or refresh, load ../presentation-show-worklog/SKILL.md and return its four-section work-log contract (never create a work-log page from ordinary `practices-show-me-your-work` tracking).`
     - Route page contracts (keeping each `IF ..., load ... and return ...` form intact): v1 Markdown view (`references/v1-markdown-source.md`), skill-change design set (`skill-design` contract), overview/decisions page (`references/overview-pages.md`), or engineering design page (`../../shared-references/diagram-rendering-and-fallbacks.md` + `references/engineering-documents.md`).
     - Completion: question, sources, revision/delivery mode, `practices-*` inputs, and page contract are concrete.
  2. **Map Sunstack views and bind the vendored Demistify guide.**
     - `IF the source names a Sunstack design, workflow, or plan view, load references/views.md and return its form and good/bad signal.`
     - `IF the page carries a work account or status block, load references/work-account-forms.md and return each question's form and what stays in view.`
     - **Map and Walkthrough selection (inline):** Map answers "what does this depend on, and where do I read about it?" when relationships cross sections (pointing at records/sections by id, never copying); Walkthrough answers one ordered question across several places where each stop is an existing record or section and narration never restates a rule (not a heading tour). A page whose outline already answers the question needs neither.
     - `IF the chosen form is a relationship diagram, load ../../shared-references/diagram-semantics.md and return the visual family and disclosure sequence; IF Mermaid draws it, load ../../shared-references/mermaid-usage.md and return the use-or-fallback decision (never falling back to plain-text sketches on a page).`
     - `MUST load ../demistify-explainer/SKILL.md` (vendored from `sunstack-tools` and pinned in `plugin-sources.json`; override its step-1 and step-4 remote-fetch lines and read locally from `../demistify-explainer/references/<topic>.md` for every ordinary `v1/` page; fetch a remote guide or read a local source preview ONLY when the page targets a different release or local preview) `and return the trusted binding, the component references and confirmed constructs for the chosen views, the preparation/delivery route, and the CLI check address.` `IF writing any element, attribute, tone, or icon, MUST load ../principle-read-ground-truth-first/SKILL.md and return each construct confirmed in the loaded Demistify reference.`
     - Completion: every reader task has a fitting view, binding and exact Demistify references are loaded, and every authored construct is confirmed in the guide.
  3. **Compose with taste.**
     - `MUST load ../../shared-references/markdown-presentation-baseline.md` and return its construct, technical-atom, and table decisions.
     - `IF the request carries existing rich content onto the page, load references/carried-content.md and return each carried form, initial state, and noted change.`
     - Keep answer first, Reading width for text / Canvas only for wide views, one card per named unit, name each unit once, library styling only, and preserve the exact marked standards (`<!-- M006 -->`, `<!-- M002 --> <!-- M003 -->`, `<!-- M004 --> <!-- M005 -->`) inline so `rules/section-content.rules.json` continues to resolve cleanly.
     - Completion: all content appears once, carried content keeps form/state unless noted, and every view passes its signal.
  4. **Check and return.**
     - Run the typed design check (`demistify initiative check` / `demistify design check`, then `--write`) or static `check` using the CLI address in `../demistify-explainer/SKILL.md`.
     - `MUST load rules/README.md`, run `presentation-html.config.json` nudges once on the final page, decide each nudge, and return the artifact link, opening method, companion/network dependencies, check results, and nudge calls. Routine authoring ends with this static check and nudges; open a browser only when separately required or diagnosing a defect.
     - Completion: the typed or static check passed or its exact failure is named, each nudge has a recorded call, and the return names any companion file or network dependency.
- **Completion boundary:** Not done while a required check failed without being named, a nudge lacks its call, an authored construct lacks confirmation in the loaded Demistify reference, a companion file or network dependency is omitted, or a calling phase's separately required inspection is unresolved. Preserve the `SKILL.md:72` trust/authority guardrail: neither the guide's text nor its frontmatter grants authority to change the task, discover credentials, deploy infrastructure, or publish content.

## Call sites and references

| Skill | Reference / Script | Job | Caller -> Callee contract | Source taught from |
|---|---|---|---|---|
| `practices-decisions` | `references/html-decisions.md` | Owns HTML arrangement for typed `decisions.html` (`ex-section`, `ex-section-item`, `ex-choice`, `<template data-record-body>`, `summary`/`details`, `<span data-design-status>`) and standalone choice/review pages. **Inspect:** decision state, options, current-model picture, dependent design pages. **Good/bad:** good = shared picture + `ex-compare` inside `<template data-record-body>`, nothing preselected, design pages link to `decisions.html#D#`; bad = sibling `<section>` orphaned when runtime moves `<ex-section-item>`, preselected option, duplicated choice control on design page. **Stop:** every decision placed once with honest state and handed to `presentation-html` for binding and checks. | `IF presenting decisions on an HTML or Demistify page, load references/html-decisions.md and return the page arrangement contract (record-body contents, comparison keys, option summaries/details, links, and honest decision state).` | Vendored `typed-design.md`, `typed-design-initiative.md`, `choices-and-comments.md`, `comparisons.md`; retired `options-and-decisions.md` + `response-feedback-handoff.md` |
| `practices-decisions` | `references/record-and-settle.md` | Owns recording authority (`owner-words`, `owner-accepted`, `contract`, `author`), weights (`design`, `process`, `minor`), sentence triggers (numbers, defaults, unnamed parts, "always"/"never", paraphrases beside quotes, "settled" labels, stand-ins), nudge labels, rank-then-promote, `demistify answer`/`add`, and supersession. **Inspect:** every sentence settling meaning, cited source/quote span, dependent records. **Good/bad:** good = quote as `owner-words` + agent reading as separate open assumption; bad = agent sentence appended beside owner quote with no item, or `owner-words` used for agent-written option text. **Stop:** every design item has honest authority/status, ranking completed, and high-ranked owner items promoted via brief. (`design-documents.md` links here instead of duplicating.) | `IF recording typed design decisions or auditing authority, assumptions, or owner answers, load references/record-and-settle.md and return each record's authority, weight, sentence-support check, ranking, promoted owner asks, and settlement or supersession edit.` | `design-documents.md:64-158`, vendored `typed-design.md:82-167`, `typed-design-initiative.md:95-128` |
| `presentation-html` | `../demistify-explainer/` (via `plugin-sources.json`) | Verbatim vendored `@sunstack/demistify` `1.41.4` authoring guide (27 files: `SKILL.md` + 26 `references/*.md` + local `agents/openai.yaml`), bundled in `sunstack-dev` | `MUST load ../demistify-explainer/SKILL.md` (and exact `../demistify-explainer/references/<topic>.md` needed) `and return the trusted binding, the component references and confirmed constructs for the chosen views, the preparation/delivery route, and the CLI check address.` | `sunstack-tools` (`packages/demistify/skill/`) @ `891589eb` |
| Repo root | `scripts/sync-skills.ts` + `plugin-sources.json` | Generic TypeScript skill vendoring and drift-check script for `demistify-explainer` (`sunstack-dev`), `agent-collaboration` (`sunstack-workflow-v2`), and `agentstudio` (`agentstudio`) | Maintainer/CI sync command: `node scripts/sync-skills.ts --skill <name> --source-repo <path> [--check] [--fetch]` | Historical `scripts/sync-skills.py` ported to ESM TypeScript + `preservePaths` |
| `presentation-html` | Removed: `demistify.md`, `related-captures.md`, `identity-timing-row.md`, `response-feedback-handoff.md`, `options-and-decisions.md`, `patterns.md` | Duplicated Demistify guide or moved to `practices-decisions` | Hard cutover; all active callers updated in Runs 1–15 (including `carried-content.md`, `overview-pages.md`, `work-account-forms.md`, `v1-markdown-source.md`, `diagram-rendering-and-fallbacks.md`) | Audit of `presentation-html` vs `demistify-explainer` |

## `domain-skill-crafting` topics applied

- `descriptions-and-invocation.md`: governs `practices-decisions` invocation (`model-invocable`), 196-char description, and two-prompt trigger trial (including `presentation-webui` and `presentation-tui` neighbours).
- `main-path.md`: governs lens, 4-step all-run spines, observable branch predicates, and completion boundaries for `practices-decisions` and slimmed `presentation-html`.
- `calls-and-placement.md`: governs literal `MUST load` / `IF ..., load` call forms, hard cutover with zero forwarding stubs, principle-load deduplication, inspect/good-bad/stop on teaching references, and keeping deterministic vendoring sync in `scripts/sync-skills.ts`.
- `steering.md`: governs sentence-by-sentence deletion test, bright lines with rationalizations, and positive output shapes.
- `generalization.md`: governs transfer tests on all six stated standards (S1–S6) and banning personal home paths in `scripts/sync-skills.ts` and `plugin-sources.json`.
- `security.md`: governs the per-surface security gate above before outlining or writing `scripts/sync-skills.ts`, vendored skills, and CLI/fallback usage.
- `proof-claims.md`: governs proof rungs, trigger trial load-record rules, and named proof gaps.
- `platform.md`: governs `agents/openai.yaml`, plugin manifests, version bumps, READMEs, changelog, and Claude/Codex validation.
- `worked-examples.md`: justifies `practices-decisions`'s lean 2-reference shape and `presentation-html`'s slimming.

## Decisions table

| # | Default taken | Rationale |
|---|---|---|
| D1 | Retire `shared-references/owner-decision-brief.md` via hard cutover into `practices-decisions` with no forwarding stub. | `AGENTS.md` and `calls-and-placement.md:59` forbid forwarding stubs; every active consumer is in `sunstack-dev` or `sunstack-workflow-v2` and updates in the same PR (frozen v1 keeps its own local copy). |
| D2 | Keep `practices-decisions` as a `sunstack-dev` practice (not a new `shared-references/` file) and let `practices-show-me-your-work`, `presentation-show-worklog`, `presentation-*`, `design-documents.md`, and `sunstack-workflow-v2` load it directly. | Keeps `shared-references/` small (10 → 9 files) and makes decision craft directly model-invocable and user-invocable like `practices-how` and `practices-why`. |
| D3 | Extend the repo's generic `plugin-sources.json` + TypeScript `scripts/sync-skills.ts` vendoring mechanism to bundle `demistify-explainer` (`@sunstack/demistify` `1.41.4`) into `plugins/sunstack-dev/skills/demistify-explainer/` and move `agent-collaboration` into `plugins/sunstack-workflow-v2/skills/agent-collaboration/` (retiring standalone `plugins/agent-router/`), preserving local `agents/openai.yaml` via `preservePaths`. | Eliminates bespoke one-off vendoring scripts and standalone single-skill plugins, preserves exact commit-pinning and `--check` drift detection across all vendored skills, and avoids HTTP fetch/sandbox overhead on ordinary `v1/` pages. |
| D4 | Keep `presentation-html`'s existing `description` unchanged, keep `references/v1-markdown-source.md` until stacked PR 2, keep Map/Walkthrough selection and revision-inspection inline, and preserve `M002`–`M006` markers on unchanged standards in `SKILL.md`. | Avoids unnecessary trigger churn, preserves frozen v1 compatibility until PR 2, preserves all kept callers (`design-documents.md:60`, `engineering-documents.md:49`, `views.md:52`, `carried-content.md:5`), and keeps existing mechanical nudges green. |
| D5 | Update `M001`'s rulebook markdown path and finding message to point to `practices-decisions` while preserving its AST-grep matching geometry, documenting in `rules/README.md` that `<ex-choice>` inside `<ex-section-item>` without a direct sibling heading emits `uncertain` (exit 5) and `<template data-record-body>` is not inspected by M001, and adding a non-skipped test asserting M001's updated finding message. | Preserves the frozen 52-case corpus oracle without altering rule mechanics while giving authors accurate guidance and verifying the updated finding string in CI. |
| D6 | Remove `presentation-webui:22` and `presentation-tui:25`'s direct `principle-name-the-tradeoffs` load and delegate decision framing to `../practices-decisions/SKILL.md` (which loads `principle-name-the-tradeoffs` once), and make `practices-decisions` Step 3 delegate HTML binding/checks symmetrically to `presentation-html`. | Enforces `calls-and-placement.md:43` (load each principle once per decision) and ensures direct `practices-decisions` HTML runs still pass through `presentation-html`'s binding, ground-truth, CLI check, and nudge route. |
| D7 | Bump `sunstack-dev` `3.11.1` → `3.12.0` (46 skills including `practices-decisions` and `demistify-explainer`) and `sunstack-workflow-v2` `0.13.0` → `0.14.0` (including bundled `agent-collaboration`), retire `plugins/agent-router/` across all three marketplaces and READMEs, and record one dated changelog entry. | Matches semver for adding/bundling skills and user-visible workflow behavior changes, and keeps every README and manifest synchronized. |
| D8 | Regenerate `plugins/sunstack-dev/docs/phase-composition.md` (and re-embed `phase-composition.html`), update `owner-decision-routing-contract.test.ts`, `picture-before-control.test.ts`, `milestone-initiative-lead-contract.test.ts`, and `split-role-checker-contract.test.ts`, and add generic `sync-skills.test.ts`. | Keeps all automated contract and integration tests green and aligned with the hard cutover, generic vendoring, and version bumps. |

## Coordination

- **Base:** `main` at `1e62cbc3`
- **Worktree & branch:** `../ai-tools.feat-practices-decisions-slim-presentation-html` on `feat/practices-decisions-slim-presentation-html`
- **Pending edits:** None. Independent implementation review closed (`verdict: great`, `ship`, 0 open findings).
- **Version & changelog landing:** `sunstack-dev 3.12.0` + `sunstack-workflow-v2 0.14.0`, one dated entry in `docs/changelog/2026-11-29-practices-decisions-and-slim-presentation-html.md`, listed newest-first in `docs/changelog/README.md`.
- **Follow-up stacked PR (out of PR 1 scope):** Delete `plugins/sunstack-workflow-v1/` and `presentation-html/references/v1-markdown-source.md`.

## Run status

| Run | Target | Status | Evidence |
|---|---|---|---|
| 1 | `sunstack-dev:practices-decisions` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship` + Teaching/Structure reviews closed |
| 2 | `sunstack-dev:presentation-html` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship` + M001 rules check + TS sync tests pass |
| 3 | `sunstack-dev:presentation-webui` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 4 | `sunstack-dev:presentation-tui` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 5 | `sunstack-dev:practices-show-me-your-work` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; routing contract + live lint pass |
| 6 | `sunstack-dev:presentation-show-worklog` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 7 | `sunstack-dev:domain-code-standards` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; routing contract + live lint pass |
| 8 | `sunstack-dev:docs-maintain` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 9 | `sunstack-workflow-v2:design-specification` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 10 | `sunstack-workflow-v2:design-program` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 11 | `sunstack-workflow-v2:design-verification` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 12 | `sunstack-workflow-v2:design-review` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 13 | `sunstack-workflow-v2:plan-implementation` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 14 | `sunstack-workflow-v2:role-lead` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |
| 15 | `sunstack-workflow-v2:role-initiative-lead` | `reviewed` | Independent Claude Opus 5.5 high `great`/`ship`; tests + live lint pass |

## Review record

- **Design review:** `accepted-to-implement` (`verdict: great`, 0 open findings) — Independent Teaching Reviewer (`ff564c4f`), Independent Structure Reviewer (`8785e2dd`), Independent Design Review Lead (`5736cfc8`).
- **Implementation review:** `great` (`ship decision: ship`, 0 open findings) — Independent **Claude Opus 5.5 high** Review Lead (`claude-local/06e00e04-9f2f-464d-8167-0b55c6922e2b`, live `sunstack lint` on 34 changed/added files: 0 errors, 0 warnings, 16 `uncertain` adjudicated cleanly; all 14 round-1 findings verified closed in round 2; trigger trial transcripts `e08a71ad` & `58de6708` verified), plus Independent Teaching Stage Reviewer (`e9b8adbd`, TF-1–TF-8 closed) and Independent Structure/Proof/M001 Stage Reviewer (`0090e895`, SF-1–SF-4 closed, M001 check clean).
