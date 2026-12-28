# 2026-12-28 One workflow, two new names, and `setup-repo` (`sunstack-workflow-v2` `0.28.0`, `sunstack-dev` `3.22.0`, `scaffold-project` `0.3.1`)

- **Deleted:** the plugin `sunstack-workflow-v1`, with the exceptions, maps and tests that existed only for it.
- **Renamed:** 🐒 Implementer is ⚒️ Builder (`role-builder`, `role: builder`), and `plan-implementation` is `plan-delivery`. Boards and design records keep the stored word `implementer`.
- **New:** `setup-repo` sets up a repository's agent files and keeps them in step; `docs-maintain` teaches what `VERIFICATION.md`, `RELEASE.md` and `AUTOMATIONS.md` hold, and `scaffold-project` leaves agent documents to it.
- **Changed:** a plan's first step runs the whole path with the real programs; the Verifier sends one list of faults; a second round with new faults waits for the Lead; the Verifier starts from `VERIFICATION.md` and a release from `RELEASE.md`.
- **Validation:** results are on the pull request. Behavior is not yet evaluated. In the trigger trial the border between `setup-repo` and `scaffold-project` held, and `setup-repo` did not open on its own two prompts: ask for it by name.
- **Platform / refresh:** after merge, refresh every client on every Mac while no Builder is working; uninstall `sunstack-workflow-v1`.
