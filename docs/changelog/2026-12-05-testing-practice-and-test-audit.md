# 2026-12-05 Add `practices-testing` and `audit-tests`; drop the unit-test ratio

- **Plugins:** `sunstack-dev` `3.14.1` -> `3.15.0` (49 maintained skills); `sunstack-workflow-v2` `0.17.0` -> `0.18.0`, which now requires `sunstack-dev` 3.15.0 or later.
- **Added:** `plugins/sunstack-dev/skills/practices-testing/` (`SKILL.md`, `references/choosing-the-test.md`, `references/generated-tests.md`, `agents/openai.yaml`); `plugins/sunstack-dev/skills/audit-tests/` (`SKILL.md`, `references/false-confidence.md`, `agents/openai.yaml`); `principle-write-tests-that-can-fail/references/oracles_and_generated_cases.md`.
- **Updated:** `principle-write-tests-that-can-fail` (`SKILL.md`, `references/example_scenarios.md`), `domain-code-standards`, `domain-swift`, `role-implementer`, `role-verifier`, the three contract tests that pin the v2 version, plugin READMEs, `docs/architecture/skill-system.md`, and Claude/Codex/Cursor plugin and marketplace manifests.
- **Behavior change:**
  - No shared skill states a ratio between unit, integration and end-to-end tests. A test is chosen by the wrong behavior it must catch.
  - `practices-testing` gives each failure worth guarding one owning test, chooses where a test runs, where its cases come from and what it is compared with as three separate decisions, merges or removes the tests a change makes redundant, and treats a flaky test as a defect.
  - `audit-tests` assesses a few tests, a subsystem or a repository and recommends what to keep, repair, move, combine or remove. It edits nothing.
  - The test principle gains a third decision, which cases a test runs: pin what the claim depends on, walk a space that fits, generate the rest and count what ran.
  - Under the owner's standards a test's lane follows what it keeps real (a process, a socket, real time or real storage); Swift's layer list becomes advice.
  - The Implementer loads `practices-testing` before changing tests; the Verifier returns a test that adds nothing to another, and checks a generated test's reach.
  - Added the same evening: `practices-testing` says how to shape what a generator draws so the hard case comes up, and, when a required generated count is zero, to find where the path broke before changing anything; and how to place a fault at one moment with a held step or a seeded simulation, keeping real whatever owns the failure.
- **Held, not in this release:** vendoring Hegel's published skills and the property-library standard, pending two owner decisions; mutation runs and the tools the language standards name, pending two more.
- **Validation (static):** `sunstack lint` on the seven changed skills (0 errors, 0 warnings, 2 unsure pieces in unchanged lines, read and kept); `pnpm --dir tests/skills test` (44/44 files, 416 passed | 2 skipped) and `typecheck`; `claude plugin validate .` (passed).
- **Proof posture:** drafted from user intent; behavior not yet evaluated. The planned agent tasks and trigger trials have not been run.
- **Platform & refresh status:** `codex plugin list` reads the installed cache, not this branch; Cursor has no standalone validator CLI. Installed caches were not refreshed. A refresh is a separate release step that needs its own authorization and is not evidence for this change.
