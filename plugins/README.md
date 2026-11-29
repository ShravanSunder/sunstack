# Plugins

AI tools distributed through the local marketplaces in this repository.

- Codex plugins: [`.agents/plugins/marketplace.json`](../.agents/plugins/marketplace.json)
- Claude Code plugins: [`.claude-plugin/marketplace.json`](../.claude-plugin/marketplace.json)
- Cursor plugins: [`.cursor-plugin/marketplace.json`](../.cursor-plugin/marketplace.json)
- Release notes: [`../docs/changelog/`](../docs/changelog/)

## Installation

```bash
# Add the marketplace
/plugin marketplace add ShravanSunder/sunstack

# Install a plugin (use the IDs in the client table below)
/plugin install <plugin-name>@sunstack
```

Client install IDs:

```text
Codex       scaffold-project@sunstack   dev-workflow-tools@sunstack   sunstack-dev@sunstack   sunstack-workflow-v1@sunstack   sunstack-workflow-v2@sunstack   skill-authoring@sunstack   agent-router@sunstack   agentstudio@sunstack
Claude Code scaffold-project@sunstack   dev-workflow-tools@sunstack   sunstack-dev@sunstack   sunstack-workflow-v1@sunstack   sunstack-workflow-v2@sunstack   skill-authoring@sunstack   agent-router@sunstack   agentstudio@sunstack
Cursor      local plugins via `.cursor-plugin/` manifests, including agent-router and agentstudio
```

Cursor can load these plugins from `.cursor-plugin/marketplace.json` plus each
plugin's `.cursor-plugin/plugin.json`, or via an explicit `--plugin-dir` path.

### Managing Plugins

```bash
/plugin                    # List installed plugins
/plugin disable <name>     # Temporarily disable
/plugin enable <name>      # Re-enable
/plugin uninstall <name>   # Remove completely
```

## Available Plugins

### [scaffold-project](ai-scaffold/)

AI Scaffold (`scaffold-project`) provides project scaffolding with standard dev configs. Supports TypeScript (biome, vitest, Playwright), Python (ruff, basedpyright, pytest), and Swift (swiftlint, swiftformat). Includes cursor rules and Claude hooks.

Install it as `scaffold-project@sunstack` in both Codex and Claude Code. The directory remains `ai-scaffold` for source organization.

- `/scaffold-project` -- scaffold a new project or retrofit an existing one
- `/scaffold-project-update-templates` -- update templates with latest standards

### [dev-workflow-tools](dev-workflow-tools/)

Common development tool skills that work across Codex, Claude Code, and Cursor's explicit `--plugin-dir` loading path.
Currently includes `peekaboo`, an alternative to Playwright for native macOS
app automation via the Accessibility API. The Peekaboo skill uses live CLI
discovery, snapshot-scoped interaction, and progressive references for
troubleshooting and headless mode.

### [sunstack-dev](sunstack-dev/)

The maintained engineering base at 3.12.0: 45 skills for practices (including `practices-decisions`), principles, language standards, research, debugging, verification, discussion, docs, operations and presentation, plus the vendored `@sunstack/demistify` `1.41.4` authoring guide under `vendor/demistify/`.

### [sunstack-workflow-v1](sunstack-workflow-v1/)

Frozen legacy workflow, independently versioned at 1.0.0: 23 roles, orchestrators, design/planning/delivery skills and handoffs. Requires sunstack-dev. Do not edit without explicit owner instruction; its nested AGENTS.md owns the freeze boundary.

### [sunstack-workflow-v2](sunstack-workflow-v2/)

Editable v2 workflow at 0.14.0: four design skills, `plan-implementation`, `practices-manage-agents`, and six role skills (Initiative Lead, Lead, Implementer, Verifier, Reviewer and Operator). Requires `sunstack-dev` 3.12.0 or later. Install as `sunstack-workflow-v2@sunstack`. Frozen v1 remains the archived legacy workflow.

### [skill-authoring](skill-authoring/)

Skill authoring for any repository, standalone from the workflow plugin. Provides:

- **skill-orchestrator** skill -- carries one skill change from design through review, writing, proof, assessment, and release
- **skill-design** skill -- designs one skill change and writes its design set before its files change
- **skill-creation** skill -- writes one skill's files from its accepted design, or makes a mechanical edit
- **domain-skill-crafting** skill -- hidden; holds every standard a skill's text must meet; loaded by the other skills
- **skill-rules-authoring** skill -- decides which skill standards become checked rules, designs each rule or filter from its cases, desk-checks the owner's rulings before any run, and proves it on or held
- **skill-rules-review** skill -- independent review of one skill rule or filter, on the owner's rulings as the model receives them
- **skill-rules-config** skill -- the shipped sunstack lint manual: rulebook files, evidence kinds, lint runs, reports and case runs
- **domain-decision-models** skill -- hidden; the standards for any decision model, loaded by the rules and review skills
- **decision-model-review** skill -- independent review of any decision model
- **skill-review** skill -- independent review of a skill change's design set or skill files by several reviewer agents
- **skill-audit** skill -- audits current skills, session evidence, and upstream inspirations; sends each flagged skill to skill-review and uses its verdict and accepted findings in create/update/merge/skip decisions

- [agent-router plugin](agent-router/) — agent collaboration, shared message boards, wake-ups and schedules; canonical skill maintained in codex-router.

### [agentstudio](agentstudio/)

Agent Studio CLI worktrees, pane messages/context, PR links, HTML drawer pages, terminal operations and discovered App commands, with conditional references and recovery guidance. Install as `agentstudio@sunstack` in Codex and Claude Code, or select `agentstudio` in Cursor's sunstack marketplace.

Version 0.3.0 carries the exact canonical skill source recorded in `plugin-sources.json`; command availability is checked against the installed helper and selected running app. See the [plugin README](agentstudio/README.md) for setup, canonical source and delivery limits.
