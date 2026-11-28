# 2026-11-28: Overview pages follow one record-generated convention; a project is an overview plus four design pages

- `sunstack-dev` 3.11.0 and `sunstack-workflow-v2` 0.10.1. The three plugin manifests for each plugin, both versioned marketplaces and both READMEs agree.
- `presentation-html` gains a step 1 branch and the new `references/overview-pages.md`. They cover a typed initiative's home, a typed project's overview and a decisions page (the initiative's, or a standalone project's). Each page kind gets its regions in order, and each region gets its authoritative input and expected generated projection. The convention:
  - the home follows the owner's design 3: header with ring and status key, the Mermaid milestone chain, projects by level with live dependency arrows only, a status table, pending decisions as links, and work logs;
  - milestone and project sidebar cards mirror each other;
  - the project overview opens on its prerequisite-to-dependent deliverable graph;
  - there are four status words (Not started, In progress, Blocked with reason, Done) with a roll-up rule;
  - the same generated Map is used on initiative surfaces.
- Step 3 decides, for each region the request composes or changes, whether its projection and its component are available. It uses a compatible released view or names the gap, and never writes a status, count or list by hand. Regions the request leaves untouched are carried with their reason. "A page contract" now includes this convention, so the status-table and choice loads compose only what it leaves open.
- `design-documents.md` now says:
  - a project has an overview, four design pages and the decisions page its decisions are placed on, and "the project page" names that set;
  - every decision in scope, settled ones included, is placed once on the decisions page of the design's top level, under its existing ID (qualified in an initiative, local when standalone), and other pages link to it;
  - a project's own assumptions stay on its design pages.
- `engineering-documents.md`, `design-specification`, `design-program` and `design-verification` name the design page each phase writes. `design-program` puts the binding table on the Program Design page. `design-review` reads the overview, the four design pages and the decisions page, names each mode's pages, keeps chat-only review on labelled parts, and handles the cross-page binding check by hand until the rule can read across pages. The sunstack-dev and workflow-v2 READMEs and `docs/architecture/skill-system.md` say the same.
- Basis: the owner's convention decisions of 26–28 Nov, and the owner's 28 Nov decision to keep current decision IDs. The design set and its reviews are in `docs/wip/skills-authoring/2026-11-28-overview-convention/`. The design review took five rounds and the implementation review three, ending at `great`, with reviewers of two lineages.
- Proof is structural only: skill-rules lint (0 errors), `tests/skills`, `claude plugin validate .`, and the Demistify check on the design-set page. Agent behaviour is not yet evaluated (eval E1 is deferred).
- Unreleased dependencies: the design-3 home, the four-word key, generated details cards, the generated deliverable graph, decisions-page filters and the generated Map in Demistify; a cross-page binding rule. Until they ship, those regions are named as gaps.
- Codex and Claude installed caches: refresh is deferred to the post-merge release step.
