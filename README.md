# AI Tools

The maintained engineering base is `sunstack-dev`. Frozen roles and phases live in [`sunstack-workflow-v1`](plugins/sunstack-workflow-v1/README.md). Editable six-role design and management lives in [`sunstack-workflow-v2`](plugins/sunstack-workflow-v2/README.md).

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
| [`sunstack-dev`](plugins/sunstack-dev/) | 54 maintained engineering practices (including `practices-decisions`, `practices-testing`, `audit-tests`, `practices-review`, `practices-review-maintenance`, `audit-verification-and-review`, `practices-wrapup`, and vendored `demistify-explainer`, `hegel` and `hegel-review`), principles, domains, discussion, presentation, debugging, docs and operations |
| [`sunstack-workflow-v1`](plugins/sunstack-workflow-v1/) | 23 frozen legacy roles, orchestrators, design/planning/delivery phases and handoffs; requires sunstack-dev |
| [`sunstack-workflow-v2`](plugins/sunstack-workflow-v2/) | Editable v2: four design skills, planning, six role skills and agent management, plus bundled `agent-collaboration`; requires sunstack-dev; does not replace frozen v1 |
| [`dev-workflow-tools`](plugins/dev-workflow-tools/) | Common development tool skills, including native macOS UI testing with Peekaboo CLI |
| [`scaffold-project`](plugins/ai-scaffold/) | AI Scaffold project scaffolding with standard dev configs (biome, ruff, vitest, pytest, cursor rules, claude hooks) |

See [`plugins/`](plugins/) for full details.

Release notes live in [`docs/changelog/`](docs/changelog/).

The [architecture guide](docs/architecture/README.md) explains skill layers, role ownership, the design and delivery paths, source inspiration, and how standards become linter checks.

### Shravan Dev Workflow

The main workflow plugin is organized by namespace and phase boundary:

```mermaid
flowchart LR
    pathfinding["Discuss: Pathfinding<br/>unwritten requirements and decisions"]
    clarify["Discuss: Clarify Mental Models<br/>shared-model reconvergence"]
    spec["spec-*<br/>design, review, handoff"]
    plan["plan-handoff<br/>existing plan portability"]
    impl["implementation-* / practices-wrapup<br/>handoff, PR publish, watch, readiness, merge"]

    pathfinding --> spec
    clarify --> spec
    clarify --> plan
```

Operations skills such as `ops-linear-tracking`, and audit skills such as
`audit-security-review`, sit outside the main phase path.

### Shared Observability

`observability/` owns the shared local OpenTelemetry collector plus the
VictoriaMetrics, VictoriaLogs, and VictoriaTraces stack. Use
`sunstack-dev:ops-observability-stack` for producer boundaries,
AgentStudio and Agent VM loops, resource naming, and Victoria query recipes.

Start with [`plugins/sunstack-dev/README.md`](plugins/sunstack-dev/)
for the full workflow map, phase diagrams, and skill boundaries.

---

## Repository Structure

```
ai-tools/
├── plugins/                     # Codex and Claude Code plugins
│   ├── sunstack-dev/             # Maintained engineering base
│   ├── sunstack-workflow-v1/     # Frozen legacy roles and workflow phases
│   ├── dev-workflow-tools/      # Common tool skills, including Peekaboo UI testing
│   └── ai-scaffold/             # Project scaffolding
├── observability/               # Shared local OTel/Victoria stack
├── scripts/sync-skills.ts       # Generic vendoring sync/check driven by plugin-sources.json
├── plugin-sources.json          # Upstream commit pins for vendored skills
├── AGENTS.md                    # Maintainer and agent instructions
└── CLAUDE.md                    # Claude Code alias for AGENTS.md
```
