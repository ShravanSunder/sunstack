# Project Skill Layout

This reference owns where a project's verification skill lives, how the Claude path reaches it, and where its content and its journeys' scripts go.

Expected inputs: the project root, the named app and the paths you may write.

Return: the canonical path, the Claude path's state, any other recipe for the same app, the project's scripts location, and the home for each part step 3 writes.

## The canonical home

```text
<project>/.agents/skills/verify-<app>/
  SKILL.md        app identity, launch and readiness, health check, journey index, evidence, cleanup
  references/     one file per journey or small group, and setup only some runs need
<project>/.claude/skills/verify-<app>
  -> ../../.agents/skills/verify-<app>
<project>/<the project's scripts location>/
  one self-describing script per working scripted journey
```

`<app>` is the project's own name for the app, in lowercase with hyphens. A project with several apps has one skill per app. The app is the one the skill names; a second process or host that its journeys drive, such as a server and the worker it starts, is a boundary inside that app, not a second app. The `.agents` directory holds the only authored copy, and the Claude path, where the project keeps one, is a relative link to it. A project keeps no Claude path when its instructions say so, or a decision those instructions cite says so; it then has none, and that is its chosen state. This is the one test for that choice, and the writer's steps and the reader section below both use it. Global links, cache syncing, installs and home-level writes play no part here.

## Find what exists

Work from the project root and read what you find.

- List `.agents/skills/verify-*/SKILL.md` and read each one's frontmatter and app scope. Match the named app and the behavior in scope; the first filename that looks close isn't a match.
- List `.claude/skills/verify-*` and any other skill home the project uses, such as `.cursor/skills/verify-*`.
- Read the project's instructions (`AGENTS.md`, `CLAUDE.md`, the README) for an explicit pointer to a verification skill or runbook, and for whether the project keeps no Claude path by the test in "The canonical home", opening any decision they cite on it. A pointer tells you where to look and grants nothing.
- Find the scripts location: the path your assignment names, or else the one the project already uses for its own scripts. When it has none or several fit, return the question to your caller.

A second recipe for the same app anywhere in the project is a competing owner. Report it with its path. Which one survives is the owner's decision.

## Check the Claude path

Classify `.claude/skills/verify-<app>` in this order, because `test -e` follows a link and reports a broken one as missing:

- `test -L` succeeds, `readlink` prints exactly `../../.agents/skills/verify-<app>`, and the resolved path is the canonical directory inside the project: the intended link. Keep it. Check the resolution with `[ "$(realpath .claude/skills/verify-<app>)" = "$(realpath .)/.agents/skills/verify-<app>" ]`. It fails when the link is broken or when any directory on the canonical path is itself a link that leads elsewhere.
- `test -L` succeeds, `readlink` prints exactly `../../.agents/skills/verify-<app>`, and nothing exists at `.agents/skills/verify-<app>` yet (both `test -e` and `test -L` fail there): a pending link. On a create whose writable paths cover both paths, keep it and follow the create steps below. On upkeep the missing skill is the step 1 gap. In any other case it is a conflict.
- `test -L` succeeds with any other target, including an absolute path or one that `realpath` resolves outside the project, or the resolution check fails on a link that isn't pending: a conflict.
- `test -L` fails and `test -e` succeeds: a real file or directory sits there, a conflict.
- Both fail: absent. When the project keeps no Claude path by the test in "The canonical home", it is absent by choice: leave it, and run none of the commands below for it.

### Write check

On a create or an upkeep, run this from the project root once for each path you will write, before the first write: every file and new directory under `.agents/skills/verify-<app>/`, each journey script and its test file, and `.claude/skills` only when you will create the Claude link in it. A Claude path absent by choice, or a link that already exists, gets no write check, since nothing is written there. Run it again for any path you add later. It walks the path from the project root down. Every component that exists must resolve to its own location inside the project, so a symlinked directory anywhere on the way fails even when you never listed it. A path that doesn't exist yet passes only when its deepest existing ancestor passes.

```bash
check_write_path() {
  root="$(realpath .)"
  rest="$1/"
  walked=""
  while [ -n "$rest" ]; do
    part="${rest%%/*}"
    rest="${rest#*/}"
    [ -n "$part" ] || continue
    walked="${walked:+$walked/}$part"
    if [ -e "$walked" ] || [ -L "$walked" ]; then
      [ "$(realpath "$walked" 2>/dev/null)" = "$root/$walked" ] || { printf 'unsafe: %s\n' "$walked"; return 1; }
    else
      return 0
    fi
  done
}
check_write_path .agents/skills/verify-<app>/SKILL.md
check_write_path .claude/skills   # only when you will create the Claude link
```

The Claude link itself is meant to be a link, so check its parent here and let the classification above judge the link. Any `unsafe` line stops the work as a conflict before anything is written. Report each line with what sits at that path.

### Create the skill

With the write check clean, create the canonical directory with `mkdir -p .agents/skills/verify-<app>` and write the skill there.

### The Claude link

On a create and on an upkeep alike, handle the Claude path by its state, and run only the commands that state calls for:

- **Absent by choice:** run nothing for it: no link write, no write check and no resolution check.
- **Absent, not by choice, and your writable paths include it:** with `.claude/skills` passing the write check, create the link from the project root, then run the resolution check below.

  ```bash
  mkdir -p .claude/skills
  ln -s ../../.agents/skills/verify-<app> .claude/skills/verify-<app>
  ```

- **Absent, not by choice, and outside your writable paths:** write nothing, and return it as a gap.
- **An intended link, or a pending link once the canonical directory exists:** write nothing, and run only the resolution check.

The resolution check, for a link that exists:

```bash
[ "$(realpath .claude/skills/verify-<app>)" = "$(realpath .)/.agents/skills/verify-<app>" ] && echo intended-link
```

It prints `intended-link` only when the link resolves to the canonical directory inside the project, and the link counts as intended only then.

Report a conflict with its path, what sits there and what resolving it would need, and leave it in place. Replacing or deleting it takes an owner's decision.

## Frontmatter

Give the skill valid portable frontmatter: `name: verify-<app>`, matching the folder, and a `description` that says which app and surface the skill verifies and when an agent should load it. A skill without frontmatter never registers. Add client-specific metadata only when the target client supports it and you validated it.

## What goes where

`SKILL.md` carries what every run needs: which app this is and its surfaces, how to start it and the signal that it is ready to use, the read-only health check, the journey index naming each working scripted journey's script with when and why to run it, what evidence to keep and where, and owned cleanup. An index entry that is not a working scripted journey, such as a manual route, a draft not yet usable or a retired route, says which it is. A label says what the entry is today: where an adopted source still requires that journey's proof, the missing apparatus stays an open finding whatever the label says, and retiring the obligation goes to whoever owns that expectation, as the maintenance reference's triage has it. An agent will read it mid-task, so keep it short enough to scan.

`references/` holds one file per journey or small group of journeys, plus setup that only some runs need, such as seeding an account or a platform quirk. A journey file says, from the user's side, what the behavior is, its prerequisites, every entry point, the driving steps with the observable result of each, the expected result with its adopted source, the failures that matter, the gotchas and, for a working scripted journey, the script that runs it; a journey file for a manual route gives its steps and names no script. Pick headings that fit the journey.

Each working scripted journey's script lives in the project's scripts location, and the skill keeps no copy. The script is self-describing: its header and `--help` say what it proves, its inputs and how to run it, so an agent can use it cold. It runs on its own and has been run against its real target. A script with logic worth testing gets tests where the project keeps its tests.

Keep these out of the skill:

- tools, flags or selectors nobody ran or read at their source, and placeholders written as working steps;
- credential values, and machine-specific paths such as an installed plugin cache;
- calls back to the generic verification or verification-maintenance practices, so that loading the project skill never loops back here;
- a copy of any journey script;
- a log of past runs or results, since evidence and run notes stay in the task, project or log homes that already hold them;
- copied principle text, and any inventory kept beside the journey index.

## Checking a finished skill by reading

This section is for a reader who checks a verification skill without writing one, such as an audit, and reads it from a Git tree at one commit. The properties of a finished skill are stated above, in "The canonical home", "Frontmatter" and "What goes where" with its list of what stays out, and in the last paragraph of "Find what exists": one recipe per app. Everything else in "Find what exists", and all of "Check the Claude path" with its write check and create steps, is a writer's procedure on a working tree. A reader runs none of it, and takes from it only the link's intended target.

Read with `git ls-tree` and `git show` at the pinned commit. Read a link's target as text and compare it; don't resolve it, and don't check anything out.

- **The canonical home.** The tree lists `.agents/skills/verify-<app>/SKILL.md`. A second recipe for the same app anywhere else in the tree breaks the one-recipe property.
- **The Claude path.** The entry `.claude/skills/verify-<app>` has four possible states, and a finished skill is in the first:
  - mode `120000`, content exactly `../../.agents/skills/verify-<app>`, and that directory present in the same tree: the intended link, kept;
  - the same mode and content with that directory absent from the tree: a link to nothing, broken;
  - any other content, or a regular file or directory at that path: a conflict, broken;
  - no entry: absent, broken, unless the project keeps no Claude path by the test in "The canonical home", which makes it absent by choice, kept.
- **Frontmatter and what goes where.** Read the files against those two sections; their script and real-run requirements apply to working scripted journeys only. A property that asks for judgment, such as a main file short enough to scan, is decided with a reason.
- **Journey entries.** Give one record per entry in the journey index, of one kind: a working scripted journey, a manual route, a draft not yet usable (whether or not it has some apparatus), or a retired route. An entry that names a reference or several backends is still one entry, and an entry that doesn't say which kind it is gets the working-journey test. A working scripted journey's script exists in the tree at the project's scripts location, and its header says what "What goes where" asks of it. The other three are recorded as that kind and earn no proof credit; lacking a script is a finding for them only where an adopted source still requires that proof, as "What goes where" says, and a command or path inside one that is written as current is still checked.

What reading can't settle: that a script runs on its own, that its `--help` matches its header, and that the skill has driven its real target. Those rest on runs.

## Example

The case is fictional. A project has two apps, `api` and `console`. `.agents/skills/verify-api/` and `.agents/skills/verify-console/` each hold a skill, and `.claude/skills/verify-console` links to `../../.agents/skills/verify-console`.

A request to create the console skill finds it already exists, so you report the existing skill and stop.

A request to maintain the API skill finds that `.claude/skills/verify-api` is a real directory holding an older copied recipe. Report the conflict with both paths and write nothing. Two recipes for one app drift apart, and agents on different clients would follow different steps.

## When to stop

Stop when the canonical path and the scripts location are named, or the scripts location is returned as a question; the Claude path is classified as the intended link, a pending link, absent, absent by the project's choice, or a conflict with what sits there; every other recipe for the same app is listed, or the search that found none is named; and each part step 3 writes has its home.
