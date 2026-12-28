# Requirements

## The change

A new skill, `setup-repo`, sets up a repository for agents and brings an existing one back in step. `docs-maintain` learns what three of the files hold.

- **Class:** `behavior-changing`. It adds a trigger and a workflow, and rules to one reference of `docs-maintain`.
- **Operation:** `create` for `setup-repo`, `update` for `docs-maintain`.
- **Reusable behavior:** this skill helps an agent reliably leave a repository where every role finds its file from `AGENTS.md`.

## The need, in the owner's words

28 December 2026, typing fixed:

- "I wanted to properly have an init skill so that all the repos can be on the same page, or maybe it's not init: setup repo or maintain repo."
- "In a repo, if AGENTS.md doesn't mention the other files, no other agent will always check."
- "Let's make sure all repos have this", about `RELEASE.md`.
- "It can't be a practices one, because it's in the workflow repo." The name `setup-repo` is confirmed.

**Success:** after a run, `AGENTS.md` names every file with who reads it and when, every named file exists, no rule stands twice, and a red required check stops a merge where the host allows that.

## Who reaches it

- The owner or a Lead, by asking to set up a repository or to check one.
- An agent without being told, when a request names the set or shows it is out of step.

## Evidence

Read on 28 December 2026, in four of the owner's repositories:

- No skill in any plugin names `VERIFICATION.md`, `RELEASE.md` or `AUTOMATIONS.md`.
- Two repositories have all five files. One lacks `RELEASE.md`. One lacks three.
- Three copies of `VERIFICATION.md` open with the same section on where rules are read from. That holds in every repository, so it belongs to a skill.
- One repository has a `CLAUDE.md` that says "Read AGENTS.md" in words. By Claude Code's documentation, Claude then loads only `CLAUDE.md`, and sees `AGENTS.md` only if it decides to open it. The other three have no `CLAUDE.md`. Newer versions of Claude Code then load `AGENTS.md`, but not in every session.
- One repository can't have a merge rule: GitHub refuses it for a private repository on its present plan.

**Basis:** `user-directed intent`. **Owner:** no existing skill has this job. `docs-maintain` decides where text belongs, `scaffold-project` writes tool configuration.

## Non-goals

- Linter, type check and build settings.
- The files of the four repositories. They come after the release, by running this skill.
- A program or check script. The reading is short, and nothing has shown that agents get it wrong.
