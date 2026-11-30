# Specification

## What the change must do

1. `domain-skill-crafting/references/platform.md` documents packaging, manifest, marketplace, invocation-control, and validation facts and standards across all four supported harnesses explicitly — **Antigravity (`agy`)**, **Cursor**, **Codex**, and **Claude Code** — including a four-row per-harness fact table that sources every verified cell and marks undocumented cells `not documented / unverified`, states that Cursor and Antigravity (`agy`) currently have no standalone packaging validator CLI, and keeps every shipped client version entry in step with the owning plugin's version on user-visible behavior changes.
2. `domain-skill-crafting/references/platform.md` documents the three skill-reach mechanisms across harnesses (implicit discovery, explicit invocation, and **directed reading**) and specifies host-unlisted fallback via host-native active-install metadata or plugin CLI without hardcoding client cache paths, version directories, or cache hashes.
3. `domain-skill-crafting/references/platform.md` specifies portable cross-plugin base-root anchor resolution: locate one host-advertised anchor skill in the target plugin from its host-reported path, walk `../..` from that anchor skill's directory to the target plugin's installed root, resolve skills, hidden skills, skill references, and shared references beneath it, record the anchor layout in the target plugin's maintainer documentation, and never assume adjacent plugin caches.
4. `domain-skill-crafting/rules/platform.rules.json`, paired with `domain-skill-crafting/references/platform.md` in `rules/skill-rules.config.json` (plus new `rules/evidence/rules/skill-document.yml` and `"skill_document"` evidence kind), enforces three deterministic mechanical `sunstack lint` rules — `platform.no-hardcoded-host-cache-path` (`<!-- K001 -->`, `error`), `platform.no-cross-plugin-relative-traversal` (`<!-- K002 -->`, `warn`), and `platform.cross-plugin-load-declares-base-root-anchor` (`<!-- K003 -->`, `warn`) — while leaving `calls-and-placement.md:26` (`<!-- K001 -->`), frozen `call-completeness.rules.json`, `descriptions-and-invocation.rules.json`, and the five existing evidence kinds byte-identical.
5. `domain-skill-crafting/references/calls-and-placement.md` specifies the four portable target-resolution and operative-load standards — local reference, same-plugin sibling skill or shared reference, qualified cross-plugin name (deferring cross-plugin resolution mechanics to `platform.md` so each meaning keeps one home), and operative loads carrying an exact resolvable target, observable condition or `MUST`, short content cue when loading depth whose scope is not clear from the filename, and concrete return (never bare parenthetical links or assumed adjacent caches) — while leaving line 26 (`<!-- K001 -->`) untouched.
6. `domain-skill-crafting/SKILL.md` (`:39`), `domain-skill-crafting/references/calls-and-placement.md`, and `skill-design/SKILL.md` (`:63`) share one exact observable branch condition routing to `platform.md`: `IF any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached`.
7. `domain-skill-crafting/references/glossary.md` defines `Directed reading`, `Base-root anchor`, and `Content cue` as their single home, and `domain-skill-crafting/references/security.md` broadens its installed-cache-refresh sensitive surface to any supported harness.
8. `skill-creation/SKILL.md` Step 3 remains unchanged because it already loads every topic selected by `domain-skill-crafting/SKILL.md`'s index.
9. `skill-orchestrator/SKILL.md` Step 7 (lines 67–68) runs each applicable validator (reporting harnesses with no standalone validator CLI per `platform.md`'s reporting form) and moves versions across every client manifest and marketplace entry the owning plugin ships as `platform.md` P1 and P3 call for.
10. `tests/skills/tests/support/sunstack-process.ts:50`, `tests/skills/tests/integration/active-rulebook.test.ts`, a new deterministic edge-test file (`tests/skills/tests/integration/platform-loading-rules.test.ts`), `plugins/skill-authoring/README.md:23,25`, and `tests/skills/README.md:130,137` reflect the three new active mechanical platform rules, copy `platform.md` into test fixtures, disambiguate held `general-skill K002` from `platform K002`, and continue locking frozen R02 and the five existing evidence kinds.
11. Every changed file keeps `skill-authoring` standalone (loading or naming no skill from another plugin) and public-safe (zero personal machine paths, home-cache paths, local cache identifiers, or private repository names in shipped skill docs; teaching examples use `<other-plugin>` placeholders rather than concrete directory names).

## Standards the change states

### Platform (`domain-skill-crafting/references/platform.md`)

- **P1** (updates line 8): A skill shared across multiple harnesses (such as Antigravity (`agy`), Cursor, Codex, or Claude Code) is checked against every harness surface the owning plugin ships before shipping: its source files, invocation encodings, plugin manifests, marketplace metadata, version alignment, changelog, and each applicable validator.
- **P2** (updates line 9): A single-harness change says which harness it targets and why, avoiding mirrored churn on unaffected harnesses.
- **P3** (updates line 10): Every client plugin manifest and marketplace version entry the owning plugin ships stays in step with the source plugin's version when user-visible plugin behavior changes.
- **P4** (new): In a marketplace manifest that declares a `pluginRoot` (such as Cursor's `metadata.pluginRoot`), each plugin's `source` is written relative to that root and never repeats the root directory prefix.
- **P5** (updates line 13): An installed-cache or home-level refresh is never proof, on any supported harness.
- **P6** (new): Hiding a skill from automatic discovery disables catalog selection without blocking directed reading of its `SKILL.md` by path, and applies every hiding control required by the harnesses the plugin supports.
- **P7** (new, path-portability judgment): A skill's paths never climb above its own plugin root or name a host's install location.
- **P7a** (new, **marked `<!-- K001 -->`**, deterministic mechanical rule `platform.no-hardcoded-host-cache-path`, `severity: "error"`): Portable skill files contain no hardcoded host plugin cache paths for Antigravity (`agy`), Cursor, Codex, or Claude Code (via `~`, `$HOME`, `${HOME}`, macOS/Linux user-home paths, `$CODEX_HOME`, `${CODEX_HOME}`, `$CLAUDE_CONFIG_DIR`, or `${CLAUDE_CONFIG_DIR}`).<!-- K001 -->
- **P7b** (new, **marked `<!-- K002 -->`**, deterministic mechanical rule `platform.no-cross-plugin-relative-traversal`, `severity: "warn"`): Portable skill files contain no multi-level relative path traversals (two or more `../` segments) into another plugin's `plugins/`, `skills/`, or `shared-references/` directory.<!-- K002 -->
- **P7c** (new, host-unlisted fallback): When a host does not list a needed skill in its catalog, fallback resolution reads the active install through host-native install metadata or plugin CLI and reports the skill unavailable if none resolves.
- **P8** (new, cross-plugin resolution): A skill that reads a skill, hidden skill, or shared reference in another plugin resolves it from one host-advertised anchor skill in that target plugin (walking `../..` from the anchor skill's directory to the target plugin's installed root), never assuming adjacent plugin caches.
- **P8a** (new, **marked `<!-- K003 -->`**, deterministic mechanical rule `platform.cross-plugin-load-declares-base-root-anchor`, `severity: "warn"`): A `SKILL.md` that invokes or loads a qualified cross-plugin target (`<plugin>:<skill>`, `<plugin>:<skill>/<subpath>`, or `<plugin>/shared-references/<file>`) declares a base-root anchor lookup using `../..` to locate the target plugin root.<!-- K003 -->
- **P9** (new): A plugin relied on by cross-plugin callers records its designated host-advertised anchor skill and its `skills/` and `shared-references/` layout in its maintainer documentation so anchor renames are treated as breaking compatibility changes.

*(Note: markers `<!-- K001 -->`, `<!-- K002 -->`, and `<!-- K003 -->` shown above indicate exact placement in `platform.md` when Run 1 is written; markers are qualified by source file and do not collide with `descriptions-and-invocation.md` or `calls-and-placement.md`.)*

### Calls and target resolution (`domain-skill-crafting/references/calls-and-placement.md`)

Added under `Calls:` after line 26 (preserving line 26's `<!-- K001 -->` verbatim):

- **C1** (new, one home — names portable target forms and defers cross-plugin mechanics to `platform.md`): Every load target uses a portable form resolved from the calling file: a relative path for a local reference (`references/<file>.md`) or same-plugin sibling skill or shared reference (`../<skill>/SKILL.md`, `../../shared-references/<file>.md`), or a qualified cross-plugin name (`<plugin>:<skill>`, `<plugin>:<skill>/<subpath>`, or `<plugin>/shared-references/<file>.md`) resolved by `platform.md`'s base-root anchor contract.
- **C2** (new): When a reference's filename alone does not tell the agent whether the call's condition holds, the call site includes a short inline content cue naming the scenarios, topics, or decision kinds inside that file before the agent opens it.
- **C3** (new): An operative load of a reference, sibling skill, or hidden skill uses an explicit load form with an exact resolvable target, an observable condition (or `MUST` at an all-run step), and a concrete return, never a bare parenthetical link or an assumed adjacent plugin cache; sibling citations inside a principle remain the sole pointer-only form.

### Glossary (`domain-skill-crafting/references/glossary.md`)

- **Directed reading:** the third skill-reach mechanism (distinct from implicit discovery and explicit invocation) in which a caller instructs the agent to read a skill's `SKILL.md` in full by path.
- **Base-root anchor:** a host-advertised skill in a target plugin whose host-reported path locates that plugin's installed root (`../..` from the anchor skill's directory) for cross-plugin reads.
- **Content cue:** a short inline preview of what a loaded reference contains (such as its scenarios or decision kinds) placed at a call site when the filename alone does not show whether the call applies.

### Security list alignment (`domain-skill-crafting/references/security.md`)

- Line 24 becomes: `- an installed plugin cache refresh (across any supported harness)`.

## Rules with their transfer tests

Each rule is tested on two cases per `domain-skill-crafting/references/generalization.md`: Case one is a materially different repository where the judgment should hold; Case two is a bad choice built from something the rule never names.

**P1 (check every shipped harness surface before shipping).**
- Case one: a Go CLI team distributes a plugin supporting Claude Code and Antigravity (`agy`); before shipping a skill change, they check both manifests, frontmatter, changelog, and Claude plugin validation (noting Antigravity has no standalone validator CLI). Holds.
- Case two: a team adds a new IDE harness `AcmeCode` with its own `.acmecoder/plugin.json` manifest to their repo and ships a behavior change after validating only Codex. P1 never names `AcmeCode` and rejects shipping without checking every harness surface the plugin ships. Holds.
- Verdict: passes.

**P2 (single-harness change states target and avoids mirrored churn).**
- Case one: a mobile team edits only `agents/openai.yaml`'s default prompt for Codex and leaves their Claude, Cursor, and Antigravity manifests untouched, noting "Codex-only". Holds.
- Case two: a team edits an Antigravity-only `hooks.json` path while silently bumping unrelated manifest fields on another IDE without stating which harness changed. P2 rejects both the unnamed scope and the mirrored churn. Holds.
- Verdict: passes.

**P3 (all shipped client manifest and marketplace versions stay in step).**
- Case one: a Python data-engineering plugin ships Antigravity, Cursor, Codex, and Claude manifests; bumping behavior from `1.2.0` to `1.3.0` moves every manifest and marketplace version entry together. Holds.
- Case two: a plugin adds a fifth harness manifest `extensions/manifest.json` with a `"version"` field and forgets to bump it while bumping the other four. P3 never names `extensions/manifest.json` and rejects the drift. Holds.
- Verdict: passes.

**P4 (`pluginRoot`-relative marketplace `source` never repeats the prefix).**
- Case one: a monorepo marketplace declares `"pluginRoot": "packages"` and lists `"source": "lint-kit"` rather than `"packages/lint-kit"`. Holds.
- Case two: a marketplace declares `"pluginRoot": "bundles"` and writes `"source": "bundles/deploy-kit"`, causing double-prefixed resolution (`bundles/bundles/deploy-kit`). P4 never names `bundles` and rejects it. Holds.
- Verdict: passes.

**P5 (installed-cache refresh is never proof, on any harness).**
- Case one: a security team updates a Cursor-delivered plugin, refreshes their local plugin cache, and reports the refresh separately from behavior proof. Holds.
- Case two: an author refreshes a local `AcmeIDE` extension cache and writes "verified: reloaded plugin in AcmeIDE" as the sole proof of a behavior change. P5 never names `AcmeIDE` and rejects the claim. Holds.
- Verdict: passes.

**P6 (hiding disables discovery without blocking directed reading, using every harness's required controls).**
- Case one: a Rust team ships a hidden `domain-async` skill across Claude Code and Codex using both `disable-model-invocation: true` and `policy.allow_implicit_invocation: false`, and their review skills load it by path. Holds.
- Case two: a team sets only one harness's hide flag so a second supported harness keeps injecting 20 internal domain descriptions into every prompt, or assumes hiding forbids callers from reading `SKILL.md` by path. P6 rejects both without naming the second harness. Holds.
- Verdict: passes.

**P7 (judgment: paths never climb above own plugin root or name a host's install location) vs P7a (`K001`), P7b (`K002`), and P7c.**
- Case one (judgment `P7` + fallback `P7c`): a backend toolkit's skills use relative paths inside their own plugin, resolve cross-plugin skills through a base-root anchor, and when a host omits an unlisted skill from its catalog, fall back to host-native install metadata or report `skill unavailable: domain-sql`. Holds.
- Case two (judgment `P7`, beyond what the narrow regexes check): a skill writes `/opt/acme-agent/installs/v4.2/skills/domain-sql/SKILL.md` or `../../../docs/internal.md` (climbing above its own plugin root into an unrelated folder). `P7` never names `/opt/acme-agent` or `docs/internal.md` and rejects both as naming a host install location or climbing above the plugin root — whereas `P7a` (`K001`) mechanically catches only the four supported harnesses' known cache-path forms (`~`, `$HOME`, `${HOME}`, user-home prefixes, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`) and `P7b` (`K002`) mechanically catches only `../../`+ traversals into `plugins/`, `skills/`, or `shared-references/`. Both the broad judgment (`P7`) and the narrow mechanical claims (`P7a`, `P7b`) are honest about what each enforces.
- Verdict: passes.

**P8 and P8a (`K003`: cross-plugin resolution via host-advertised base-root anchor `../..`, declared in every `SKILL.md` that invokes/loads a qualified cross-plugin target).**
- Case one: a release-workflow plugin depends on hidden compliance skills in a core plugin; every workflow `SKILL.md` declares a base-root anchor lookup locating `core:release-notes` via the host-reported path and walking `../..` to the core plugin root to read `skills/domain-compliance/SKILL.md`. Holds.
- Case two: a workflow `SKILL.md` writes `through core:domain-compliance` or `MUST load core:domain-compliance/references/audit.md` with no base-root anchor lookup (leaving agents on another harness to guess where `core` is installed), or writes `../../../<other-plugin>/skills/domain-compliance/SKILL.md` assuming adjacent caches. P8 and P8a reject both. Holds.
- Verdict: passes.

**P9 (target plugin records its anchor skill and layout as a compatibility contract).**
- Case one: a shared `core-standards` plugin documents in its README that `core-standards:check-style` and its `skills/` + `shared-references/` tree are the compatibility anchor for downstream plugins, so maintainers do not casually rename `check-style`. Holds.
- Case two: a maintainer renames an advertised skill that three downstream plugins silently used as their `../..` anchor because nothing in the target plugin's docs named it as an anchor. P9 rejects leaving the anchor undocumented. Holds.
- Verdict: passes.

**C1 (portable load target resolution across all four forms).**
- Case one: a frontend toolkit's `SKILL.md` loads local `references/a11y-checks.md`, same-plugin `../domain-css/SKILL.md`, same-plugin `../../shared-references/browser-matrix.md`, and cross-plugin `core:audit-headers` resolved by `platform.md`'s anchor contract. Holds.
- Case two: a reference inside `references/checks/db.md` loads `references/schema.md` (wrong relative base) or `/srv/plugins/core/skills/audit/SKILL.md` (machine-specific absolute path). C1 rejects both because neither resolves portably from the calling file. Holds.
- Verdict: passes.

**C2 (content cue when filename alone does not tell the agent whether the condition holds).**
- Case one: a migration skill's conditional load reads `IF the migration touches live traffic, load references/patterns.md (online backfill, expand-contract, and dual-write rollback) and return the chosen pattern and its rollback boundary.` The agent sees what `patterns.md` holds before opening it. Holds.
- Case two: a skill writes `IF the task is complex, load references/notes.md and return the relevant guidance.` Neither the condition nor the opaque filename `notes.md` tells the agent what is inside before opening it; C2 rejects the missing content cue without naming `notes.md`. Holds.
- Verdict: passes.

**C3 (operative loads use explicit load forms with target, condition, and return; never bare parenthetical links or assumed adjacent caches; sibling citations inside principles exempted).**
- Case one: a deployment skill loads a sibling rollback guide with `IF the deploy fails after schema cutover, load ../ops-rollback/SKILL.md and return the rollback steps and verification query`, while an engineering principle keeps a parenthetical relative link to a sibling principle. Holds.
- Case two: a release skill writes "Always check canary health ([canary guide](../ops-canary/SKILL.md))" as an operative requirement with no load form and no return, or links `../../../<other-plugin>/skills/shared-ops/SKILL.md` assuming adjacent plugin installs. C3 rejects both while keeping principle sibling citations intact. Holds.
- Verdict: passes.
