# Platform

## Standards

- For Codex, shared `SKILL.md` frontmatter carries no `disable-model-invocation` or `user-invocable` field unless the active validator and target client explicitly support it.
- For Claude, frontmatter uses `disable-model-invocation: true` or `user-invocable: false` only when the user requests that behavior or the target client's contract requires it.
- A principle or domain skill carries both hide settings, by the owner's decision: `disable-model-invocation: true` in `SKILL.md` and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
- A skill shared across multiple harnesses (such as Antigravity (`agy`), Cursor, Codex, or Claude Code) is checked against every harness surface the owning plugin ships before shipping: its source files, invocation encodings, plugin manifests, marketplace metadata, version alignment, changelog, and each applicable validator.
- A single-harness change says which harness it targets and why, avoiding mirrored churn on unaffected harnesses.
- Every client plugin manifest and marketplace version entry the owning plugin ships stays in step with the source plugin's version when user-visible plugin behavior changes.
- In a marketplace manifest that declares a `pluginRoot` (such as Cursor's `metadata.pluginRoot`), each plugin's `source` is written relative to that root and never repeats the root directory prefix.
- The Codex marketplace's policy and path metadata changes only when availability, path, category or policy changes.
- A dated changelog entry stays within 20 lines, with longer proof under `docs/changelog/references/`, linked from the entry; the repository's changelog conventions own the entry's shape.
- An installed-cache or home-level refresh is never proof, on any supported harness.
- A refresh happens only when release or readback is explicitly in scope, and is reported as its own shipping status, not as routine validation.
- Every platform surface a change touches is reported as run, not run with its reason, or not applicable.
- When the Codex quick validator's PyYAML need isn't met, it is reported as not run with that reason; nothing is installed to make it run.
- Hiding a skill from automatic discovery disables catalog selection without blocking directed reading of its `SKILL.md` by path, and applies every hiding control required by the harnesses the plugin supports.
- A skill's paths never climb above its own plugin root or name a host's install location.
- Portable skill files contain no hardcoded host plugin cache paths for Antigravity (`agy`), Cursor, Codex, or Claude Code (via `~`, `$HOME`, `${HOME}`, macOS/Linux user-home paths, `$CODEX_HOME`, `${CODEX_HOME}`, `$CLAUDE_CONFIG_DIR`, or `${CLAUDE_CONFIG_DIR}`).<!-- K001 -->
- Portable skill files contain no multi-level relative path traversals (two or more `../` segments) into another plugin's `plugins/`, `skills/`, or `shared-references/` directory.<!-- K002 -->
- When a host does not list a needed skill in its catalog, fallback resolution reads the active install through host-native install metadata or plugin CLI and reports the skill unavailable if none resolves.
- A skill that reads a skill, hidden skill, or shared reference in another plugin resolves it from one host-advertised anchor skill in that target plugin (walking `../..` from the anchor skill's directory to the target plugin's installed root), never assuming adjacent plugin caches.
- A `SKILL.md` that invokes or loads a qualified cross-plugin target (`<plugin>:<skill>`, `<plugin>:<skill>/<subpath>`, or `<plugin>/shared-references/<file>`) declares a base-root anchor lookup using `../..` to locate the target plugin root.<!-- K003 -->
- An operative load call uses a portable target (a relative path, a local skill subpath, or a qualified `<plugin>:<skill>` or `<plugin>/shared-references/<file>` name), never a bare unqualified skill name, a wildcard target such as `ops-*` or `ops-?`, or an absolute path.<!-- K004 -->
- A plugin relied on by cross-plugin callers records its designated host-advertised anchor skill and its `skills/` and `shared-references/` layout in its maintainer documentation so anchor renames are treated as breaking compatibility changes.

## Four-harness facts

| Harness | Install route | Discovery | Invocation controls | Directed reading | Packaging validator |
| --- | --- | --- | --- | --- | --- |
| **Antigravity (`agy`)** | Workspace customization roots (`.agents/`, `.agent/`, `_agents/`, `_agent/` walking up to repo root), user global config, native plugins (`plugin.json`, `.antigravity-plugin/plugin.json`, or `.gemini-plugin/plugin.json` with root `hooks.json`), or `agy plugin install` staging `.claude-plugin/plugin.json` or `gemini-extension.json` | Progressive disclosure of `skills/<name>/SKILL.md` (`name` and `description` frontmatter) | Plugin-level enable/disable (`"disabled": true` in `plugin.json` or `config.json`); skill-level hide key: **not documented / unverified** | Agent reads `SKILL.md` by path | **None (no standalone CLI validator documented / unverified)** |
| **Cursor** | `.cursor-plugin/plugin.json` (with `"skills": "./skills/"` when shipping skills) and `.cursor-plugin/marketplace.json` (`metadata.pluginRoot`-relative `source`, never repeating the `pluginRoot` prefix) | **Not documented / unverified** beyond repo manifests | **Not documented / unverified** | Agent reads `SKILL.md` by path | **None (no standalone CLI validator documented / unverified)** |
| **Codex** | `.codex-plugin/plugin.json` and `.agents/plugins/marketplace.json` (`source.path`: `./plugins/<dir>`) | Frontmatter `name` and `description` | `policy.allow_implicit_invocation: false` in `agents/openai.yaml` (runtime parser ignores unknown frontmatter keys such as `disable-model-invocation: true`, while the quick validator flags non-standard keys) | Agent reads `SKILL.md` by path (`allow_implicit_invocation: false` blocks catalog selection, not file reads) | Codex quick validator (needs PyYAML; flags non-standard frontmatter keys) + `codex plugin list --marketplace <name> --available --json` |
| **Claude Code** | `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json` (`source`: `./plugins/<dir>`) | Frontmatter `name` and `description` | `disable-model-invocation: true` / `user-invocable: false` in `SKILL.md` frontmatter | Agent reads `SKILL.md` by path (`disable-model-invocation: true` blocks model selection, not file reads) | `claude plugin validate .` (packaging shape only) |

Additional per-harness notes:

- **Antigravity (`agy`):** Native plugins place `hooks.json` directly at the plugin root; `agy plugin install` stages `hooks/hooks.json` into `<plugin_dir>/hooks.json` only when importing a `.claude-plugin/plugin.json` or `gemini-extension.json` extension. Rules under `rules/` merge when the plugin is enabled, and `plugins.json` supports explicit registration.
- **Cursor:** When `.cursor-plugin/marketplace.json` declares `"metadata": { "pluginRoot": "plugins" }`, each plugin entry's `"source"` is its directory name beneath `plugins` (for example `"my-plugin"`), never `"plugins/my-plugin"`.
- **Codex:** `agents/openai.yaml` holds Codex UI metadata (display name, short description, default prompt) and `policy.allow_implicit_invocation: false`, which keeps the skill user-invocable but not automatically model-invocable. `references/`, `scripts/`, and `assets/` are optional. The Codex quick validator resolves from the active Codex skill installation or local development environment and allows only standard frontmatter keys; expect it to flag `disable-model-invocation: true` on shared hidden skills even though Codex's runtime parser ignores unknown frontmatter keys.
- **Claude Code:** Skill delivery comes through the plugin source and `.claude-plugin/` metadata when the owning plugin supports Claude Code. In `SKILL.md` frontmatter, `disable-model-invocation: true` removes model invocation and `user-invocable: false` removes user invocation; both are client encodings of the invocation capabilities.

Cursor and Antigravity (`agy`) currently have no standalone packaging validator CLI; report them as `not applicable (no standalone validator CLI)` alongside manifest and `pluginRoot`-relative `source` inspection.

## Three reach mechanisms and host-unlisted fallback

Skills reach an agent through three distinct mechanisms across harnesses:

1. **Implicit discovery:** the host injects frontmatter `name` and `description` progressively so the model selects the skill unprompted when the trigger matches.
2. **Explicit invocation:** a person or host command names the skill directly.
3. **Directed reading:** a caller (another skill or a host instruction) instructs the agent to read the skill's `SKILL.md` in full by path. Hiding controls (`disable-model-invocation: true` and `policy.allow_implicit_invocation: false`) remove a skill from implicit discovery without blocking directed reading. Directed reading is an agent obligation, not guaranteed host injection.

When a host omits a hidden or unlisted skill from its catalog, fallback resolution belongs in host-level configuration (using that host's active-install metadata registry or plugin-list CLI) and reports `skill unavailable: <name>` if no active install resolves. Portable skill text never embeds client-specific cache paths, version directories, or cache hashes.

## Cross-plugin base-root anchor resolution

When a skill in one plugin loads a skill (including a hidden principle or domain skill), a skill reference, or a shared reference from another plugin:

1. **Declare one host-advertised anchor skill** in the target plugin inside the calling `SKILL.md`.
2. **Locate the anchor skill** from the path the host reports for it.
3. **Walk two directories up (`../..`)** from that anchor skill's directory (`skills/<anchor>/`) to the target plugin's installed root.
4. **Resolve every target beneath that root:** `skills/<name>/SKILL.md` (including hidden skills), `skills/<name>/references/<file>.md`, or `shared-references/<file>.md`.

Never assume two plugins share adjacent cache directories (for example, never write `../../../<other-plugin>/skills/<name>/SKILL.md` or climb into another plugin directory via `..` segments), and never hardcode host plugin cache paths. The target plugin records its designated anchor skill and its `skills/` and `shared-references/` layout in its maintainer documentation so anchor renames are treated as compatibility changes.

## Which surfaces a change touches

Walk the change against this list and give each entry its report: `SKILL.md` frontmatter, `agents/openai.yaml`, the plugin's client manifests (Antigravity, Cursor, Codex, Claude Code), marketplace metadata (including `pluginRoot`-relative `source` entries), version alignment across every shipped manifest and marketplace, the changelog entry, cross-plugin base-root anchor declarations, and the validators that read them.

A change to nothing but a skill's `agents/openai.yaml` default prompt is Codex-only; its report says so, and unaffected harness manifests stay as they are.

Running the validators, moving the versions, writing the changelog entry and any scoped refresh are shipping actions, kept by the skill that ships. This topic holds the facts and standards those actions meet.

## Reporting

```text
Codex quick validator: not run (PyYAML is not installed on this host)
Claude plugin validation: run, passed (packaging shape only)
Codex marketplace metadata: not applicable (no availability, path, category or policy change)
Cursor packaging: not applicable (no standalone validator CLI; manifest and pluginRoot-relative source inspected)
Antigravity packaging: not applicable (no standalone validator CLI; manifest layout inspected)
installed caches: not refreshed (release not in scope)
```

Each line names the validator or surface, its state, and the reason for that state.

## When to stop

Complete when each platform surface the change touches is listed with its report, and each standard above that applies is named as kept or broken. Return the list.
