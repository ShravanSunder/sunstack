---
name: domain-code-standards
description: "Use when writing, changing or reviewing code in any language, especially deciding whose standards apply, where a test goes, how to name a file, or which commands to run."
disable-model-invocation: true
---

# Code standards

Read this skill in full before the code work it governs; your own full read earlier this session counts.

A repository follows one set of coding standards: the owner's, held in this skill and the language skills, or its own. Its instruction file says which one. Code written to two sets at once matches neither, so apply the named set alone.

## Whose standards apply

Before a choice a coding standard governs, such as where a test goes, what to name a file or which command to run, read the `## Standards` section of the repository's AGENTS.md, or CLAUDE.md when AGENTS.md is missing or links to it. Find its "Whose standards" line:

| The line says | Apply |
| --- | --- |
| the owner's (sunstack-dev) | the owner's standards below, then the language skill's |
| this repository's own | the repository's written standards (the files its section links) and its consistent existing practice |

Don't infer the set from who owns the repository or from how its code looks. "It's the owner's repository" and "the code already does it this way" are the guesses the line replaces.

Under either set:

- A repository's standards file adds compatible constraints, or exceptions it states, to its set.
- A statement of how a language or tool behaves still holds. A choice between valid options follows the selected set.
- Run and obey the repository's own commands and tool configs. A language skill's commands are the fallback where the repository defines none.

IF the Standards section or its governing line is missing, neither the repository's standards nor its practice settles a choice, a clause conflicts with the selected set, or a linked standards skill cannot load, load `../practices-decisions/SKILL.md` and deliver the brief to its named recipient, returning the brief's recipient and delivery state. Name any linked skill that could not load in the brief, rather than rebuilding it from memory. Hold every dependent choice until the owner decides.

Return the governing set and quote the line that selects it, or report the brief's recipient and delivery state.

## The owner's standards

These hold when the repository's line names the owner's standards.

### Tests

- A unit test sits beside the module it tests, in the form its language skill names. Swift is the exception: its unit tests live in the package's SPM `Tests/` targets, as `domain-swift` names, and the next three standards don't apply to them.
- A package's `tests/` folder holds only tests that aren't unit tests, in `tests/integration/` and `tests/e2e/`, and the helpers tests share, in one helpers folder: `tests/support/`, or the name the repository already uses.
- In a language whose skill names a beside-the-module form, when a change edits a module, its production code or its tests, and that module's unit tests sit in an older form, move them into the standard form in the same change. The move covers only that module's own unit tests; a repository-wide move is its own PR.
- A folder that already holds unit tests is the old form, not precedent.
- Structure each test as Arrange / Act / Assert. Write few, valuable tests on business logic and critical paths, and skip redundant or brittle cases.
- IF you are about to choose where a test runs, which cases it runs, or how many tests of a kind to write, MUST load `../principle-write-tests-that-can-fail/SKILL.md` and return the wrong behavior each test must catch, the smallest boundary where it stays real, where its expected answer comes from, and which cases it runs. No ratio between unit, integration and end-to-end tests is a goal.
- A test that keeps a process, a socket, real time or real storage real runs in the integration lane, whatever its file is called. Reading a checked-in fixture is not real storage, and a timeout that only stops a hang is not real time. Its file sits where the standards above put a test that isn't a unit test; in Swift, which they exempt, where the repository's convention does. In a language with a beside-the-module form, a test that can only reach what it tests from there stays beside its module, and the repository's runner selects its lane. When no supported placement reaches the code, or the runner can't select the lane, return that as a gap, and don't widen what production code exposes to move the test.
- IF a claim needs generated cases, write every new generated test with Hegel in a TypeScript or Rust repository, and with the repository's own property-testing library in any other language. Tests the repository already has in another library stay as they are; moving them is not part of the job. IF that library is not set up, return that as a gap and add it only when your assignment covers that setup; don't report the rule as tested by examples alone, and don't write the new test in another library meanwhile. A hand-written pin the claim names needs no library: write it, and report it as a pin and never as a test of the rule, which stays a gap until the library is set up.
- Put a test in the permanent suite or an established harness, never in a temporary script or file.

### Files and modules

IF you are about to create a file or module, MUST load `../principle-separate-the-concerns/SKILL.md` and return the one responsibility it holds, or, when no single responsibility fits, the content split first. Split a catch-all such as `utils`, `helpers` or `db` by responsibility. The one shared test-helpers folder under `tests/` is the exception: it keeps the name the repository uses (`support/`, `utils/` or `lib/`), and the files in it still name their responsibility. The language skill gives the case style and its examples.

### Monorepos

In a monorepo:

- Operate from the monorepo root directory and target subdirectories directly (for example `uv run pytest subfolder` or `pnpm run test packages/frontend`); never `cd subfolder && ...`.
- Python projects manage dependencies with uv and run commands through `uv run`, as a uv workspace: `services/py_*/pyproject.toml` for services and `packages/py_*/pyproject.toml` for shared libraries, each with its importable package root. TypeScript projects manage dependencies with pnpm and run commands through `pnpm run`, as a pnpm workspace. Where the repository defines its own command, that command still wins.
- `models/` hold pure data models: no business logic, no dependency on repos or services, and no database-specific DDL. `repos/` interact with the database or external data sources.
- Imports are absolute, from the project or package root; never `../` or `./`.
- Ask for explicit permission before editing `tsconfig.json`, `ruff.toml` or `pyrightconfig.json`.

### Documentation

Explain why, briefly. Don't restate what the code already says. Skip a doc comment's return-type section when the type annotations already say it.

## Signs you skipped it

- A standard applied before the Standards line was read, or the owner's set assumed because the owner owns the repository.
- A new unit test put in a folder because the folder already has tests there.
- One choice taken from the owner's set and another from the repository's.
- A language skill's fallback command run where the repository defines its own.

## Done when

The governing set is named from the line, or the brief for the owner's standards decision has reached its recipient and the choices that depend on it are held. Under the owner's set, the change's own modules, in a language whose skill names a beside-the-module test form, have no unit tests left in an older form.
