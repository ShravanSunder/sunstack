# AI Tools

The maintained engineering base is `sunstack-dev`. The design and delivery workflow, with its roles, lives in [`sunstack-workflow-v2`](plugins/sunstack-workflow-v2/README.md).

Local Codex and Claude Code plugins for AI-assisted development workflows.

## Core Plugins

Install through the local sunstack marketplaces.

```bash
codex plugin marketplace add ~/dev/ai-tools
/plugin marketplace add ShravanSunder/sunstack
```

The plugin IDs below are shared across Codex and Claude Code.

| Client | Scaffolding | Dev workflow | Dev tools |
|--------|-------------|--------------|-----------|
| Codex | `scaffold-project@sunstack` | `sunstack-dev@sunstack` | `dev-workflow-tools@sunstack` |
| Claude Code | `scaffold-project@sunstack` | `sunstack-dev@sunstack` | `dev-workflow-tools@sunstack` |

```bash
codex plugin add <name>@sunstack
/plugin install <name>@sunstack
```

| Plugin | Description |
|--------|-------------|
| [`sunstack-dev`](plugins/sunstack-dev/) | 54 maintained engineering practices (including `practices-decisions`, `practices-testing`, `audit-tests`, `practices-review-maintenance`, `audit-verification-and-review`, `practices-wrapup`, and vendored `demistify-explainer`, `hegel` and `hegel-review`), principles, domains, discussion, presentation, debugging, docs and operations |
| [`sunstack-workflow-v2`](plugins/sunstack-workflow-v2/) | Four design skills, planning, repository setup, six role skills and agent management, plus bundled `agent-collaboration`; requires sunstack-dev |
| [`dev-workflow-tools`](plugins/dev-workflow-tools/) | Common development tool skills, including native macOS UI testing with Peekaboo CLI |
| [`scaffold-project`](plugins/ai-scaffold/) | AI Scaffold project scaffolding with standard dev configs (biome, ruff, vitest, pytest, cursor rules, claude hooks) |

See [`plugins/`](plugins/) for full details.

Release notes live in [`docs/changelog/`](docs/changelog/).

The [architecture guide](docs/architecture/README.md) explains skill layers, role ownership, the design and delivery paths, source inspiration, and how standards become linter checks.

### Shared Observability

`observability/` owns the shared local OpenTelemetry collector plus the
VictoriaMetrics, VictoriaLogs, and VictoriaTraces stack. Use
`sunstack-dev:ops-observability-stack` for producer boundaries,
AgentStudio and Agent VM loops, resource naming, and Victoria query recipes.

---

## Repository Structure

```
ai-tools/
├── plugins/                     # Codex and Claude Code plugins
│   ├── sunstack-dev/             # Maintained engineering base
│   ├── sunstack-workflow-v2/     # Roles, design and planning skills
│   ├── dev-workflow-tools/      # Common tool skills, including Peekaboo UI testing
│   └── ai-scaffold/             # Project scaffolding
├── observability/               # Shared local OTel/Victoria stack
├── scripts/sync-skills.ts       # Generic vendoring sync/check driven by plugin-sources.json
├── plugin-sources.json          # Upstream commit pins for vendored skills
├── AGENTS.md                    # Maintainer and agent instructions
└── CLAUDE.md                    # Claude Code alias for AGENTS.md
```
