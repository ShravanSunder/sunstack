# Requirements

## The change

The plugin `sunstack-workflow-v1` goes, with everything that exists only for it.

- **Class:** `behavior-changing`. Five skills lose a branch, a condition or a record field, and one reference file goes.
- **Operation:** `update`, five skills, one run each.
- **Reusable behavior:** none is added. An agent finds one workflow instead of two.

## The need, in the owner's words

28 December 2026: "We can delete the v1 plugin."

**Success:** the plugin is gone from the source and the three marketplaces, no live file sends an agent to it, and the skill tests show no new failure.

## Who reaches it

Nobody by choice. The plugin is switched off in both clients where it was found installed. Agents still meet its rules in the base skills, which each carry an exception for it.

## Evidence

Read at `bc5b904d`:

- The plugin holds 160 files and 9,813 lines.
- 20 live files outside it name it. More depend on it without the name: a phase map that lists only v1's phases, an index whose owners are v1's skills, and three folders of test samples that no test opens.
- Both copies of `role-implementer` and `plan-implementation` would otherwise stand beside the new names of the next change.

**Basis:** `user-directed intent`.

## Non-goals

- Design documents that v1 produced in other repositories. They stay as they are.
- Old changelogs, old specs and recorded test cases. They describe the past.
- `plugins/sunstack-dev/retired-skills/`, until the owner answers the question in `skill-design.md`.
