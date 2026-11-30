# Skill design

## Targets and runs

Owner plugin: `skill-authoring` (`plugins/skill-authoring/`). Three sequenced runs, each naming **exactly one skill**:

| Run | Skill | Files touched | Job |
| --- | --- | --- | --- |
| 1 | `domain-skill-crafting` | `SKILL.md`, `references/platform.md`, `references/calls-and-placement.md`, `references/glossary.md`, `references/security.md`, `rules/platform.rules.json` (new), `rules/evidence/rules/skill-document.yml` (new), `rules/skill-rules.config.json` | Land four-harness platform facts table & standards for Antigravity (`agy`), Cursor, Codex, and Claude Code (P1–P9), portable target resolution & operative load standards (C1–C3), exact observable Topics routing for `platform.md`, glossary terms (`Directed reading`, `Base-root anchor`, `Content cue`), multi-harness cache-refresh surface in `security.md`, and three deterministic mechanical `sunstack lint` rules (`K001`, `K002`, `K003`) paired with `platform.md` |
| 2 | `skill-design` | `SKILL.md` | Add the conditional `platform.md` load under Step 4 ("The calls and the depth") using the exact same observable condition as `domain-skill-crafting/SKILL.md:39` and `calls-and-placement.md` |
| 3 | `skill-orchestrator` | `SKILL.md` | Align Step 7's validator bullet (line 67) and version-bump bullet (line 68) with Run 1's four-harness platform standards (P1, P3) so neither contradicts `platform.md` |

Checked consumers requiring no edit:

- `skill-creation/SKILL.md`: Step 3 (line 42) dynamically loads every topic selected by `domain-skill-crafting/SKILL.md`'s Topics index; Run 1's update to `domain-skill-crafting/SKILL.md:39` routes `skill-creation` to `platform.md` automatically (D2).
- `skill-review/references/checks/placement-and-calls.md` and `skill-review/references/design-review.md`: both dynamically load `calls-and-placement.md` and `domain-skill-crafting/SKILL.md` and judge by their returned standards (D3).

## Per-run surface allocation

| Run | Trigger | Main path | Depth & rules | Proof |
| --- | --- | --- | --- | --- |
| 1 (`domain-skill-crafting`) | unchanged (`disable-model-invocation: true`, `agents/openai.yaml` `policy.allow_implicit_invocation: false`) | `SKILL.md:39`: widen `platform.md` Topics index `IF` condition to include `OR any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached` | `references/platform.md`: update Standards to P1–P9 (preserving lines 5–7, 11–12, 14–16; placing `<!-- K001 -->` on P7a, `<!-- K002 -->` on P7b, and `<!-- K003 -->` on P8a); add the 4-row per-harness fact table (**Antigravity (`agy`)**, **Cursor**, **Codex**, **Claude Code**) marking undocumented cells `not documented / unverified` and noting Cursor/Antigravity have no standalone validator CLI; add **Three reach mechanisms & host-unlisted fallback** and **Cross-plugin base-root anchor resolution** (using `<other-plugin>` placeholders in examples); update Reporting & surfaces checklist for all four harnesses. `references/calls-and-placement.md`: append C1–C3 under `Calls:` after line 26 (keeping line 26 `<!-- K001 -->` verbatim and untouched; C1 defers cross-plugin mechanics to `platform.md`); add **Target resolution** documenting the 4 portable forms and conditional load of `platform.md`. `references/glossary.md`: add `Directed reading`, `Base-root anchor`, and `Content cue`. `references/security.md:24`: generalize installed-cache refresh to any supported harness. `rules/`: add `platform.rules.json` (`K001`, `K002`, `K003`) and `evidence/rules/skill-document.yml`; pair `platform.rules.json` and add `"skill_document"` kind in `skill-rules.config.json` (leaving `call-completeness.rules.json`, `descriptions-and-invocation.rules.json`, and the five existing evidence kinds byte-identical). | `sunstack lint --check` + `--rules` (7 active rules); `sunstack lint --all --evidence skill_document`; `sunstack lint --all --prepare` (94 `SKILL.md` / 402 files / 2,388 sections); `sunstack lint` on changed files; `skill-rules-review` (Opus 5.5 high); deterministic edge tests (`platform-loading-rules.test.ts`) + updated `sunstack-process.ts` & `active-rulebook.test.ts`; public-safety grep receipt; `tests/skills` suite |
| 2 (`skill-design`) | unchanged | `SKILL.md:63` (Step 4, **The calls and the depth**): add one `IF` branch loading `../domain-skill-crafting/references/platform.md` with the exact observable condition (`IF any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached`) | unchanged | `sunstack lint` on `skill-design/SKILL.md`; diff against design set; implementation review |
| 3 (`skill-orchestrator`) | unchanged | `SKILL.md:67–68` (Step 7, validator & version bullets): align line 67 with `platform.md` P1 ("each applicable validator", noting harnesses without a standalone CLI such as Cursor and Antigravity) and replace line 68's Claude-only version wording with multi-harness version wording delegating to `platform.md` P3 | unchanged | `sunstack lint` on `skill-orchestrator/SKILL.md`; rule-agreement check vs `platform.md`; Step 7 platform validation & shipping receipts |

## Trigger

No run alters a skill's frontmatter `description` or invocation capability:

- `domain-skill-crafting` remains hidden from model invocation (`disable-model-invocation: true` in `SKILL.md`, `policy.allow_implicit_invocation: false` in `agents/openai.yaml`), reached only via directed reading by other `skill-authoring` skills.
- `skill-design` and `skill-orchestrator` remain model-invocable and user-invocable with their current descriptions untouched.

## Main path

Each run preserves the owning skill's mental model, all-run spine, and completion boundary:

- **Run 1 (`domain-skill-crafting/SKILL.md`):** keeps the four-surface model and "Where the standards live" stance unchanged; updates line 39's branch condition in `## Topics` so crossing plugin boundaries, hiding a skill, or changing how a hidden skill is reached are observable conditions selecting `references/platform.md`.
- **Run 2 (`skill-design/SKILL.md`):** keeps the 6-step spine and Step 4's completion criterion unchanged; adds one observable `IF` branch under Step 4's **The calls and the depth** bullet using the identical observable condition so designing a skill with cross-plugin calls or hidden-skill reach brings back `platform.md`'s anchor-lookup, layout-contract, and harness packaging facts without requiring a client-specific invocation-control request.
- **Run 3 (`skill-orchestrator/SKILL.md`):** keeps the 7-step spine and Step 7's completion criterion unchanged; updates line 67 (applicable validators + reporting harnesses without a standalone validator CLI) and line 68 (moving versions across every client manifest and marketplace entry the owning plugin ships per `platform.md`).

## Call sites, in their forms

Every new or edited call site satisfies `calls-and-placement.md:26` (`<!-- K001 -->` — when, where, what to do, what to return) and uses the identical observable predicate (F5):

1. `plugins/skill-authoring/skills/domain-skill-crafting/SKILL.md:39` (updated):
   ```text
   - IF the change touches frontmatter encodings, `agents/openai.yaml`, a plugin manifest, marketplace metadata, a version, the changelog, or platform validation, OR any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached, load `references/platform.md` and return the facts and standards for each platform surface it touches.
   ```
2. `plugins/skill-authoring/skills/domain-skill-crafting/references/calls-and-placement.md` (new, inside `## Target resolution`):
   ```text
   IF any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached, load `platform.md` and return the base-root anchor lookup, target-plugin layout contract, and host-unlisted fallback rules that apply.
   ```
3. `plugins/skill-authoring/skills/skill-design/SKILL.md:63` (new, appended to **The calls and the depth** bullet):
   ```text
   IF any call crosses plugin boundaries, or the change hides a skill or changes how a hidden skill is reached, load `../domain-skill-crafting/references/platform.md` and return the base-root anchor lookup, target-plugin layout contract, and harness packaging facts that apply.
   ```
4. `plugins/skill-authoring/skills/skill-orchestrator/SKILL.md:65` (existing call site unchanged; lines 67–68 bullets under it updated):
   ```text
   - Run each applicable validator from that topic: the Codex quick validator for the target skill, the Codex `skill-creator`'s validation scripts when they fit the repository, and Claude plugin validation when the owning plugin supports Claude; report harnesses with no standalone validator CLI (such as Cursor and Antigravity) in that topic's reporting form.
   - Move the versions as that topic's version standard calls for, across every client manifest and marketplace entry the owning plugin ships.
   ```

## Four-harness fact table (`platform.md`, F6)

`domain-skill-crafting/references/platform.md` carries this four-row fact table, keeping every verified cell source-backed and explicitly marking undocumented cells `not documented / unverified`:

| Harness | Install route | Discovery | Hide control | Directed reading | Packaging validator |
| --- | --- | --- | --- | --- | --- |
| **Antigravity (`agy`)** | Workspace roots (`.agents/`, `.agent/`, `_agents/`, `_agent/`), user global config, native plugins (`plugin.json`, `.antigravity-plugin/plugin.json`, `.gemini-plugin/plugin.json` with root `hooks.json`), or `agy plugin install` staging `.claude-plugin/plugin.json` / `gemini-extension.json` | Progressive disclosure of `skills/<name>/SKILL.md` (`name` + `description`) | Plugin-level enable/disable (`disabled: true` / `config.json`); skill-level hide key: **not documented / unverified** | Agent reads `SKILL.md` by path | **None (no standalone CLI validator documented / unverified)** |
| **Cursor** | `.cursor-plugin/plugin.json` (`"skills": "./skills/"`) and `.cursor-plugin/marketplace.json` (`metadata.pluginRoot`-relative `source`, never repeating prefix) | **Not documented / unverified** beyond repo manifests | **Not documented / unverified** | Agent reads `SKILL.md` by path | **None (no standalone CLI validator documented / unverified)** |
| **Codex** | `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json` (`source.path`: `./plugins/<dir>`) | Frontmatter `name` + `description` | `policy.allow_implicit_invocation: false` in `agents/openai.yaml` (`codex-rs/skills/src/parser.rs` ignores unknown frontmatter keys, while the quick validator flags `disable-model-invocation: true`) | Agent reads `SKILL.md` by path (`allow_implicit_invocation: false` blocks catalog selection, not file reads) | Codex quick validator (needs PyYAML; flags non-standard frontmatter keys) + `codex plugin list --marketplace <name> --available --json` |
| **Claude Code** | `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (`source`: `./plugins/<dir>`) | Frontmatter `name` + `description` | `disable-model-invocation: true` / `user-invocable: false` in `SKILL.md` frontmatter | Agent reads `SKILL.md` by path (`disable-model-invocation: true` blocks model selection, not file reads) | `claude plugin validate .` (packaging shape only) |

## Mechanical `sunstack lint` rules design (Run 1)

Designed per `skill-rules-authoring` (Step 4) and `skill-rules-config` (engine verified at `sunstack 0.25.0`). All three rules are 100% deterministic mechanical checks (no `questions`, no model requests, skipping `skill-rules-authoring` Steps 3, 6, and 8; reviewed by independent `skill-rules-review` at Step 7 on Claude Opus 5.5 high; proven by deterministic edge tests at Step 9). All three pair with `domain-skill-crafting/references/platform.md` so `calls-and-placement.md:26` (`<!-- K001 -->`) and frozen `call-completeness.rules.json` remain byte-identical.

### Config pair and evidence addition (`rules/skill-rules.config.json`)

- Add one pair to `rulebook`:
  ```json
  {
    "markdown": "../references/platform.md",
    "rules": "platform.rules.json"
  }
  ```
- Add one new ast-grep rule file `rules/evidence/rules/skill-document.yml` (auto-loaded by `rules/evidence/sgconfig.yml` `ruleDirs: ["rules"]`, leaving every existing `.yml` file untouched):
  ```json
  {
    "id": "skill-document",
    "language": "Markdown",
    "files": ["**/SKILL.md"],
    "rule": {
      "kind": "section",
      "has": {
        "kind": "atx_heading",
        "regex": "^# [^#]"
      }
    }
  }
  ```
- Add one new kind `"skill_document"` under `evidence.kinds` in `skill-rules.config.json` (leaving the five frozen kinds `skill`, `section`, `load`, `branch`, and `rule_question` byte-identical):
  ```json
  "skill_document": {
    "rule": "skill-document",
    "max_chars": 100000,
    "fields": {
      "body": {
        "from": "remainder"
      }
    }
  }
  ```
  - Why `"skill_document"` is needed: existing `skill` collects only `description` + `opening` (H1 + first H2), missing cross-plugin calls in later H2 sections; existing `section` splits H1 from child H2 sections, separating an H1 anchor declaration from an H2 call; existing `load` scans `references/**/*.md` too, which legitimately rely on their parent `SKILL.md`'s anchor declaration. Matching the single H1 `section` of every `**/SKILL.md` (`94/94` existing skills match; max size 43,130 bytes < 100,000) gives `body` as one plain `text` field containing the full skill body.

### Rule 1 (`K001`): `platform.no-hardcoded-host-cache-path` (on P7a)

- **Judgment & owner:** deterministic structural breach (`error`); fixed by the skill author before shipping. Its `pass` claims only absence of the four supported harnesses' known cache-path forms named in P7a (not the broader P7 judgment).
- **Chunk & evidence:** existing `"section"` kind (`**/SKILL.md` and `**/references/**/*.md`), field `"body"`. No gate (every section of every portable skill or reference is governed).
- **Mechanical check (`regex`, Rust `regex` syntax, no lookarounds):**
  ```text
  (?:~|\$\{?HOME\}?|/(?:Users|home)/[^/\s`]+)/(?:\.(?:claude|codex|cursor)/plugins|\.gemini/config/plugins)(?:/|\b)|\$\{?(?:CODEX_HOME|CLAUDE_CONFIG_DIR)\}?/plugins(?:/|\b)
  ```
  - Covers tilde (`~/`), `$HOME/`, `${HOME}/`, macOS/Linux user-home paths, `$CODEX_HOME/`, `${CODEX_HOME}/`, `$CLAUDE_CONFIG_DIR/`, and `${CLAUDE_CONFIG_DIR}/` across Antigravity (`.gemini/config/plugins`), Cursor (`.cursor/plugins`), Codex (`.codex/plugins`), and Claude Code (`.claude/plugins`).
  - Empirical repo check (`1e62cbc3`): **0 hits** across all 409 skill+ref Markdown files (402 files / 2,388 `section` pieces).
  - Self-safety: `platform.md` obeys `security.md:9` and contains zero literal home-cache paths, so `K001` stays clean on `platform.md` itself.
- **Finding (`at: "body"`, `severity: "error"`):**
  `"Section contains a hardcoded host plugin cache path; resolve cross-plugin reads through the target plugin's base-root anchor or host-native install metadata instead."`

### Rule 2 (`K002`): `platform.no-cross-plugin-relative-traversal` (on P7b)

- **Judgment & owner:** deterministic structural nudge (`warn`); skill author or reviewer confirms no relative path climbs out into another plugin's tree.
- **Chunk & evidence:** existing `"section"` kind (`**/SKILL.md` and `**/references/**/*.md`), field `"body"`. No gate.
- **Mechanical check (`regex`, Rust `regex` syntax, no lookarounds):**
  ```text
  (?:\.\./){2,}(?:plugins/|[a-z0-9][a-z0-9-]*/(?:skills|shared-references)/)
  ```
  - Why lowercase `[a-z0-9]` start and `{2,}`: ignores valid same-plugin `../../shared-references/...`, `../../../shared-references/...`, `../../../domain-skill-crafting/references/...`, valid project-local `../../.agents/skills/verify-<app>` symlinks (leading `.`), and teaching examples using `<other-plugin>` placeholders (leading `<`), while catching `../../plugins/...`, `../../../plugins/...`, and `../../../other-plugin/(skills|shared-references)/...`.
  - Empirical repo check (`1e62cbc3`): **0 hits** across all 409 skill+ref Markdown files (402 files / 2,388 `section` pieces).
- **Finding (`at: "body"`, `severity: "warn"`):**
  `"Section uses a multi-level .. relative path into another plugin's directory; resolve cross-plugin reads through the target plugin's base-root anchor instead."`

### Rule 3 (`K003`): `platform.cross-plugin-load-declares-base-root-anchor` (on P8a)

- **Judgment & owner:** deterministic contract nudge (`warn`); skill author or reviewer confirms the `SKILL.md` declares a portable `../..` base-root anchor lookup for its cross-plugin calls.
- **Chunk & evidence:** new `"skill_document"` kind (`**/SKILL.md`), field `"body"`.
- **Two-step mechanical graph (zero model requests):**
  1. **Gate (`has_cross_plugin_load`, `regex` on `body`):**
     ```text
     \b(?:load|dispatch|through)\s+`[a-z0-9][a-z0-9-]*(?::[a-z0-9][a-z0-9-]*(?:/[^`]+)?|/shared-references/[^`]+)`
     ```
     - Catches `load`, `dispatch`, and `through` calls targeting `<plugin>:<skill>`, `<plugin>:<skill>/<subpath>` (such as `<plugin>:<skill>/references/<file>.md`), or `<plugin>/shared-references/<file>`. Narrowed from `load|dispatch|through|read|open|use` per Opus Round 2 minor finding N1 so prose like `use \`path:line\` anchors` stays `not_applicable` while still matching all 35/35 cross-plugin skills.
     - `no` → `"not_applicable"` (skills with no qualified cross-plugin call — including all of `sunstack-dev` and `skill-authoring` — are gated out cleanly).
     - `yes` → `"declares_base_root_anchor"`.
  2. **Check (`declares_base_root_anchor`, `regex` on `body`):**
     ```text
     (?is)(?:\.\./\.\..{0,200}(?:plugin\s+root|base\s+root|installed\s+root)|(?:base\s+dependency|base[- ]root|anchor\s+skill).{0,200}\.\./\.\.)
     ```
     - `yes` → `"pass"`.
     - `no` → finding (`at: "body"`, `severity: "warn"`):
       `"Skill invokes or loads a cross-plugin skill or shared reference without declaring a base-root anchor lookup (walking ../.. from an advertised anchor skill to the target plugin root)."`
- **Empirical repo check (`1e62cbc3`):** across all 94 `SKILL.md` files, gate matches **all 35 cross-plugin skills** (23 in `sunstack-workflow-v1`, 12 in `sunstack-workflow-v2`; **0 false matches** on `sunstack-dev`, `skill-authoring`, or any other plugin), and **35/35 pass** `declares_base_root_anchor` (0 fail).

## References

No new teaching reference file is added. Existing references edited in Run 1:

| Reference | Owns | Caller & callee contract | Sources (Step 2) |
| --- | --- | --- | --- |
| `domain-skill-crafting/references/platform.md` | Four-harness fact table & packaging (Antigravity (`agy`), Cursor, Codex, Claude Code), manifests, marketplaces, validation, invocation controls, three reach mechanisms, host-unlisted fallback, cross-plugin base-root anchor resolution, and host markers `<!-- K001 -->`, `<!-- K002 -->`, `<!-- K003 -->` | Callers: `domain-skill-crafting/SKILL.md:39`, `descriptions-and-invocation.md:43`, `calls-and-placement.md` (new), `skill-design/SKILL.md:61,63`, `skill-orchestrator/SKILL.md:65`, `skill-review/references/checks/sensitive-surface.md:18`, and `rules/platform.rules.json`. Inputs: touched platform surfaces or cross-plugin/hidden-skill loading needs. Returns: applicable facts, standards (kept/broken), and per-surface report lines. Stop: each touched surface reported and each applicable standard judged. | `2026-10-12-principles-layer/spec.md` (D2, D31); `2026-11-09-workflow-v1-split/skill-design.md` (line 9); `docs/architecture/skill-system.md` (line 9); repo manifests & marketplaces; Antigravity `agy-customizations` docs; owner host-unlisted fallback practice |
| `domain-skill-crafting/references/calls-and-placement.md` | Placement, call forms, four portable target-resolution forms (deferring cross-plugin resolution mechanics to `platform.md`), operative-load discipline (including content cues), principle loads, sibling citations, and shared shapes | Callers: `domain-skill-crafting/SKILL.md:33`, `skill-design/SKILL.md:63`, `skill-creation/SKILL.md:42` (via index), `skill-review/references/checks/placement-and-calls.md:14`. Inputs: draft or changed call sites, references, and depth split. Returns: applicable standards as kept/broken with lines. Stop: existing stop extended to confirm every call target resolves portably. | `2026-10-12-principles-layer/spec.md` (D27); `2026-11-26-principle-must-load/requirements.md`; `2026-11-09-workflow-v1-split/skill-design.md` (line 9) |
| `domain-skill-crafting/references/glossary.md` | Single-home definitions of coined terms (`Directed reading`, `Base-root anchor`, `Content cue`) | Callers: `domain-skill-crafting/SKILL.md:40`, `skill-review/references/checks/rule-agreement.md:15`. Inputs: term to look up. Returns: authoritative definition. | Same Step 2 sources (D31 for `Directed reading`) |
| `domain-skill-crafting/references/security.md` | Sensitive-surface term set and security standards (line 24 broadened from Codex/Claude to any supported harness) | Callers: `domain-skill-crafting/SKILL.md:38`, `skill-design/references/security-gate.md:3`, `skill-creation/SKILL.md:33`, `skill-orchestrator/SKILL.md:72`, `skill-review/references/checks/sensitive-surface.md:14`. | Aligned with `platform.md` P5 |

Shared shapes: `rules/platform.rules.json` and `rules/skill-rules.config.json` are machine-validated tool shapes consumed by `sunstack lint` (validated by `sunstack lint --check`, `tests/skills/tests/integration/active-rulebook.test.ts`, and `platform-loading-rules.test.ts`). `platform.md`'s `## Reporting` block gains example lines for Antigravity (`agy`) and Cursor (noting neither has a standalone validator CLI) and remains an ordinary reference example.

## Root topics that apply

| Topic (`domain-skill-crafting/references/`) | Governs |
| --- | --- |
| `change-classes.md` | `behavior-changing` classification and surface claim in `requirements.md` |
| `platform.md` | Four-harness fact table & packaging (Antigravity (`agy`), Cursor, Codex, Claude Code), reach mechanisms, cross-plugin anchor resolution, version sync, and validation (updated by Run 1) |
| `calls-and-placement.md` | Target resolution (C1, one home), content cues (C2), operative load forms (C3), call-site completeness, tool-shape proof (`sunstack lint`), and one home per meaning (updated by Run 1) |
| `main-path.md` | Identical observable branch condition across Run 1 (`SKILL.md:39`, `calls-and-placement.md`) and Run 2 (`skill-design/SKILL.md:63`), and all-run spine preservation |
| `steering.md` | Positive shape for P1–P9 and C1–C3, bright lines against hardcoded cache paths and bare parenthetical links, and deletion test (justifying zero edit to `skill-creation/SKILL.md`) |
| `generalization.md` | Two-case transfer tests for every rule (P1–P9, C1–C3) in `specification.md`, distinguishing broad `P7` judgment from narrow `P7a`/`P7b` regex checks |
| `descriptions-and-invocation.md` | Consulted: no description changes; hidden-skill invocation rules align with P6 |
| `proof-claims.md` | Proof posture (`drafted from user intent; behavior not yet evaluated`), real-text negative evidence vs missing real-history positives, and unverified gaps in `skill-verification.md` |
| `security.md` | Sensitive-surface gate below, public-safety constraint (zero home-cache paths or cache identifiers in shipped docs), and line 24 multi-harness alignment |
| `glossary.md` | Single-home definitions for `Directed reading`, `Base-root anchor`, and `Content cue` |

## Sensitive surfaces

`domain-skill-crafting/references/security.md:24,33` places installed plugin cache refresh guidance in scope even as prose, and `platform.md` documents platform validation/install CLIs (`claude plugin validate .`, `codex plugin list`, `agy plugin install`) and host-unlisted active-install resolution. This gate is recorded here per `skill-design/references/security-gate.md` before any skill or rule file is written:

```text
sensitive surfaces: installed plugin cache refresh guidance (prose only in platform.md and security.md); documented platform CLI commands in platform.md (shell commands, prose only); host-unlisted active-install resolution guidance (prose only; prohibits home-cache paths in shipped docs); detection regex in platform.rules.json matching generic harness plugin-cache prefixes
entry points: none executed by this change outside sunstack lint static rule evaluation and Vitest integration tests (no scripts/, hooks, assets/, or package scripts added or modified)
untrusted inputs: Markdown skill files scanned statically by sunstack lint's Rust regex engine (no shell execution or interpolation)
privileged actions: none in this change; installed-cache refreshes remain gated behind explicit user release/readback scope per platform.md
third-party source: none copied; Antigravity (agy) facts synthesized from built-in agy-customizations documentation; Codex parser facts cited from prior repository research record (spec.md D2)
license / permission state: not applicable (no third-party source or assets copied)
copy-vs-adapt decision: not applicable (facts, standards, and regexes written fresh; zero upstream prose copied)
decision: allowed (recorded in skill-design.md prior to outlining or writing any skill or rule file)
required proof: public-safety scan verifying zero personal machine paths (macOS/Linux home prefixes with real usernames), zero local cache identifiers/hashes, and zero private repository names across all changed files, design set, and changelog, plus zero home-cache paths in shipped Markdown skill docs and changelog; deterministic edge tests for all three mechanical rules in Vitest; static packaging validation at Step 7
public-safe constraints: shipped Markdown skill docs and changelog carry no personal machine paths, no home-cache paths, no local cache identifiers/hashes, and no private repository names or credentials; platform.rules.json, this design set, and Vitest edge-test fixtures carry only generic synthetic harness-prefix patterns with zero real machine paths, versions, or cache hashes
review route: design review (this gate record), skill-rules-review on platform.rules.json (Claude Opus 5.5 high), and implementation review (sensitive-surface check)
```

## Decisions

Defaults taken with rationale; the owner may strike any row:

| # | Default taken | Rationale |
| --- | --- | --- |
| D1 | Keep `skill-authoring` standalone: name Antigravity (`agy`), Cursor, Codex, and Claude Code only as platform interfaces or labelled examples, and name zero skills from other plugins. | `plugins/skill-authoring/README.md:19` requires the plugin to stand alone in any repository; naming skills from another plugin breaks portability and `calls-and-placement.md`'s product-workflow rule. |
| D2 | Leave `skill-creation/SKILL.md` unchanged (no run). | `skill-creation/SKILL.md:10,42` already dynamically loads every topic selected by `domain-skill-crafting/SKILL.md`'s Topics index; Run 1's update to `SKILL.md:39` routes `skill-creation` to `platform.md` automatically. Adding a redundant branch fails `steering.md`'s deletion test. |
| D3 | Leave `skill-review` unchanged (no run). | `skill-review/references/checks/placement-and-calls.md:14` dynamically loads `calls-and-placement.md`, `design-review.md:30` dynamically loads `domain-skill-crafting/SKILL.md`, and `skill-review/SKILL.md:33` already routes rulebook/evidence changes to `skill-rules-review`. |
| D4 | Add Run 3 (`skill-orchestrator/SKILL.md:67–68`) to align both its validator bullet and its version-bump bullet with `platform.md` P1 and P3. | Line 67 currently mentions only Codex/Claude validators without noting harnesses lacking a standalone CLI, and line 68 names only the source plugin plus Claude's manifest and marketplace; leaving either unchanged creates a divergent home (`rule-agreement` defect). |
| D5 | Pair three mechanical rules with `platform.md` (`platform.rules.json`, markers `K001`, `K002`, `K003`) and leave `calls-and-placement.md:26` (`<!-- K001 -->`), frozen `call-completeness.rules.json` (R02), `descriptions-and-invocation.rules.json`, and the five existing evidence kinds byte-identical. | Splitting cache paths (`K001`, `error`) from relative traversal (`K002`, `warn`) keeps each rule's claim narrow and exact (F1/F2) while preserving calibrated frozen R02 and landing portable mechanical enforcement inside `skill-authoring`'s active `sunstack lint` rulebook. |
| D6 | Add `"skill_document"` (`rules/evidence/rules/skill-document.yml`, matching the single H1 section of `**/SKILL.md` with `body: remainder`, `max_chars: 100000`) for `K003`, rather than repurposing `load` or `section`. | `load` also scans `references/**/*.md` (which legitimately rely on their parent `SKILL.md`'s anchor) and `section` separates H1 from H2 sections; `"skill_document"` evaluates the whole `SKILL.md` with zero false positives (35/35 cross-plugin skills pass; 0 false matches on `sunstack-dev`/`skill-authoring`) while leaving all five frozen evidence kinds untouched. |
| D7 | Teach host-unlisted fallback and prohibited path rules in `platform.md` and `calls-and-placement.md` without writing literal home-cache paths in shipped Markdown skill docs, and use angle-bracket placeholders like `<other-plugin>` (not concrete names like `../../../core/skills/...`) in teaching examples; keep the detection regexes in `platform.rules.json`. | Satisfies `security.md:9` ("Shipped skill docs carry no home-cache path or local cache identifier") and prevents `K001` or `K002` from firing on `platform.md` or `calls-and-placement.md` themselves (F2). |
| D8 | Set `K001` (`platform.no-hardcoded-host-cache-path`) to `severity: "error"`, `K002` (`platform.no-cross-plugin-relative-traversal`) to `severity: "warn"`, and `K003` (`platform.cross-plugin-load-declares-base-root-anchor`) to `severity: "warn"`. | Hardcoded host cache paths are unconditional portability/security breaks (`error`); multi-level `..` traversals and omitted anchor phrasings on a `SKILL.md` are structural nudges (`warn`) matching `skill-description.starts-with-use-when` (F1/F2). |
| D9 | Use small/fast models only (Hydrogen, Haiku, Luna — never frontier models) for any future behavior or trigger trials; keep independent review (`skill-review` + `skill-rules-review`) on Claude Opus 5.5 high. | Owner model policy: keeps routine test trials fast and low-cost while preserving high-judgment independent review. |
| D10 | Land version bump `skill-authoring` `0.13.0` → `0.14.0` across `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `.claude-plugin/marketplace.json`, and `.cursor-plugin/marketplace.json`, leaving `.agents/plugins/marketplace.json` untouched, with one dated changelog entry (`≤20` lines) and updated `plugins/skill-authoring/README.md` + `tests/skills/README.md`. | `.agents/plugins/marketplace.json` carries no `version` field for `skill-authoring` and no availability, path, category, or policy changes (`platform.md:11`). All five manifests/marketplaces carrying `skill-authoring`'s version stay in lockstep per P3, and both READMEs stay aligned with the 7 active rules and disambiguated held `general-skill K002`. |

## Coordination

- **Base branch and commit:** `main` at `1e62cbc3`; isolated branch `feat/skill-authoring-multi-harness-loading`.
- **Pending edits:** none besides this design set. The worktree inherited three untracked `docs/wip/` folders from the base checkout; stage exact paths only.
- **Test-suite updates (with Run 1):**
  - Update `tests/skills/tests/support/sunstack-process.ts:50`: add `"platform"` to the reference list copied by `createRulebookFixture()` (`["general-skill", "descriptions-and-invocation", "calls-and-placement", "platform"]`) so `active-rulebook.test.ts` and `call-evidence.test.ts` resolve `../references/platform.md` (blocker 2A).
  - Update `tests/skills/tests/integration/active-rulebook.test.ts`:
    - lines 79–82: add `"platform.rules.json"` to expected `rulebook` pairs;
    - line 169: preserve `expect(config["evidence"]["ast_grep"]).toBe(evaluatedConfig["evidence"]["ast_grep"])`, assert `Object.keys(config["evidence"]["kinds"]).sort()` equals the 5 frozen kinds (`branch`, `load`, `rule_question`, `section`, `skill`) plus `"skill_document"`, and assert each of the 5 frozen kinds individually equals `evaluatedConfig["evidence"]["kinds"][kind]`;
    - lines 174 & 196–203: retitle the test accurately (`"active native lint prepares six mechanical rules and R02 without model dispatch"`) and assert all **7 active rules** (`skill-description.starts-with-use-when`, `skill-description.longer-than-225-characters`, `skill-description.longer-than-300-characters`, `load-call.names-when-where-and-result`, `platform.no-hardcoded-host-cache-path`, `platform.no-cross-plugin-relative-traversal`, `platform.cross-plugin-load-declares-base-root-anchor`), since `not_applicable` rows appear in `report.results`.
  - Add `tests/skills/tests/integration/platform-loading-rules.test.ts`: deterministic edge tests executing real `sunstack lint` on temporary rulebook fixtures for `K001`, `K002`, and `K003` (including F1/F3 probe strings).
- **Maintainer docs (with Run 1):**
  - Update `plugins/skill-authoring/README.md:23,25`: line 23 lists 6 mechanical checks (three description checks + three multi-harness platform-loading checks) plus R02 `load-call.names-when-where-and-result`; line 25 disambiguates `"general-skill K002 and the kind filter remain held"` so it does not collide with `platform` `K002`.
  - Update `tests/skills/README.md:130,137`: line 130 lists 6 mechanical checks + R02; line 137 disambiguates `general-skill K002`.
- **Independent review gates:** Stage 1 design review (`skill-review` design stage) + `skill-rules-review` for `platform.rules.json` (Step 7 of `skill-rules-authoring`, per `skill-review/SKILL.md:33`) + Stage 2 implementation review (`skill-review` implementation stage), all on **Claude Opus 5.5 high**.
- **Version and changelog landing:** `skill-authoring` `0.13.0` → `0.14.0` across `plugins/skill-authoring/.claude-plugin/plugin.json`, `plugins/skill-authoring/.codex-plugin/plugin.json`, `plugins/skill-authoring/.cursor-plugin/plugin.json`, `.claude-plugin/marketplace.json`, and `.cursor-plugin/marketplace.json`. Changelog: `docs/changelog/2026-11-30-skill-authoring-multi-harness-loading.md` (≤20 lines), indexed newest-first in `docs/changelog/README.md`. Lands at Step 7 after Runs 1–3 pass review.
- **Installed cache refresh:** not in scope for PR readiness; report `installed caches: not refreshed (release not in scope)` unless explicitly scoped post-merge.

## Run status

| Run | Skill | Status | Evidence |
| --- | --- | --- | --- |
| 1 | `domain-skill-crafting` | `reviewed` | `SKILL.md`, `references/{platform,calls-and-placement,glossary,security}.md`, `rules/{platform.rules.json,skill-rules.config.json,evidence/rules/skill-document.yml}`, test/README updates, and manifests verified; Stage-2 implementation review returned `great` (`PR-ready candidate`) |
| 2 | `skill-design` | `reviewed` | `SKILL.md:63` updated with unified F5 `IF` branch; Stage-2 implementation review returned `great` (`PR-ready candidate`) |
| 3 | `skill-orchestrator` | `reviewed` | `SKILL.md:67–68` aligned with `platform.md` P1 & P3; Stage-2 implementation review returned `great` (`PR-ready candidate`) |

## Write-time deviations

- **N1 (inside accepted boundary, from Opus Round 2 review):** narrowed `K003` gate verbs from `(?:load|dispatch|through|read|open|use)` to `(?:load|dispatch|through)`. Empirically verified on all 94 `SKILL.md` files: still matches all 35/35 cross-plugin skills (23 `sunstack-workflow-v1` + 12 `sunstack-workflow-v2`; 0 misses) while returning `not_applicable` for prose such as `"use \`path:line\` anchors"` (covered by an explicit edge test in `platform-loading-rules.test.ts`).
- **D7 self-check catch in `platform.md:65`:** replaced inline example `../../plugins/<other-plugin>/...` with prose ("climb into another plugin directory via `..` segments") after `sunstack lint --all --prepare` caught `../../plugins/` under `K002`; rerun confirmed 0 findings across all 2,391 sections.
- **Stage-2 review fixes (A1–A4, inside accepted boundary):** restored Claude Code (`disable-model-invocation: true` removes model invocation; `user-invocable: false` removes user invocation) and Codex (`policy.allow_implicit_invocation: false` keeps the skill user-invocable but not automatically model-invocable) flag meanings in `platform.md:40–41` and relabeled the fact-table column `"Invocation controls"` (`platform.md:29`); changed `calls-and-placement.md:166,172` from "four portable ways" to "three portable ways" plus a standalone discipline paragraph with double-backtick CommonMark escaping; aligned `requirements.md:22` to N1's three gate verbs (`load`, `dispatch`, `through`).

## Review record

| Round | Reviewers | Verdict | Decision | Findings & disposition |
| --- | --- | --- | --- | --- |
| 1 | Claude Opus 5.5 high Review Lead (`claude-local/f0f1588b`, live-tested on `sunstack 0.25.0`) + independent Structure & Rules reviewer (`89c71933`) | `targeted-revision` (`K001`/`K002` `needs-revision`) | `revise-first` | All findings closed in revision 2: **F1+F2** split Rule 1 into `K001` (`error`, widened host cache prefixes) and `K002` (`warn`, relative `../../`+ traversal), separated broad `P7` judgment from narrow `P7a`/`P7b` hosts, updated D7 (`<other-plugin>` placeholders) and P7 transfer tests; **F3+1A** widened `K003` gate, empirically verified 35/35 cross-plugin skills pass with 0 false matches; **F4+2A+2B+3A** added `sunstack-process.ts:50` fixture copy, exact `active-rulebook.test.ts` assertions (all 7 active rules + individual frozen evidence kinds), disambiguated `plugins/skill-authoring/README.md:23,25` (`general-skill K002`) and `tests/skills/README.md:130,137`; **F5** unified one exact observable branch condition across `SKILL.md:39`, `calls-and-placement.md`, and `skill-design/SKILL.md:63`; **F6** added 4-row per-harness fact table with honest `not documented / unverified` cells; **F7** aligned `skill-orchestrator/SKILL.md:67` + `platform.md` for harnesses with no standalone validator CLI; **F8** renamed to `Directed reading` and deferred cross-plugin resolution mechanics in `C1` to `platform.md`; **F9** recorded repo-wide negative tally and named absence of real-history positives as a proof gap. |
| 2 | Claude Opus 5.5 high Review Lead (`claude-local/f0f1588b`, live-tested on `sunstack 0.25.0`) + second independent reviewer (`89c71933`) | `great` (`K001`/`K002`/`K003` all `ready` for their development run; all checks `complete — clean`) | `accepted-to-implement` | All 13 Round 1 findings verified closed. Minor note **N1** (narrow `K003` gate so `"use \`path:line\` anchors"` stays `not_applicable`) resolved cleanly inside the accepted boundary during Run 1 implementation. |
| Stage 2 (Impl) | Claude Opus 5.5 high Review Lead (`claude-local/f0f1588b`, independently re-ran `sunstack lint` + `tests/skills`) + second independent reviewer (`89c71933`) | `great` (`K001`/`K002`/`K003` all ready to switch on; 0 open findings) | `PR-ready candidate` | Caught and closed **A1** (restored Claude/Codex invocation-flag meanings in `platform.md:29,40-41`), **A2/A3** (`three portable ways` + standalone discipline paragraph with double-backtick escaping in `calls-and-placement.md:166,172`), and **A4** (`requirements.md:22` N1 alignment + re-embedded `index.html`). All four anchors verified closed by both reviewers; `pnpm --dir tests/skills test` 39/39 files (390 passed, 2 skipped), live `sunstack lint` 0 errors / 0 warnings, `claude plugin validate .` passed. |
