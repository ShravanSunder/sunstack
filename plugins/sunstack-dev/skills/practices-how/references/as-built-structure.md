# As-built package and component structure

This reference owns read-only structural mapping of an existing change, package set, or subsystem when the caller asks what packages and components exist, how they are structured, or what high-level boundaries and signals matter to assess architecture. It reports observed structure and principle-tagged signals, never a new design or an architectural verdict.

Expected inputs: the target repository and scope (branch, diff range, or subsystem) and a pinned revision or diff base (for example, `base..head` or a commit SHA).

Return: the pinned repository and revision/diff base, the component tree (each package/component with status, responsibility, owned state, public contracts, and directed dependency edges), and principle-tagged structural signals — or an exact source-unavailable gap when the matching repository or revision cannot be read.

## Procedure

1. **Pin the source revision.** Record the repository, exact commit SHA, and diff base (when scoping to a change). If the matching repository, worktree, or revision is unreadable or unavailable, stop and return that exact source-unavailable gap — never fabricate structure from memory or narrative summaries.
2. **Inventory real components, not raw folders.** Read package manifests, entry points, module exports, and the diff in proportion to the scope. Group code by actual package and component responsibility (never dump a raw directory listing as components). Mark each package or component `new`, `changed`, or `untouched`.
3. **Record four facts per component:**
   - **Responsibility and reason to change:** one concrete sentence stating what it owns and why it would change.
   - **Owned state:** persistent or in-memory state this component is authoritative for (or `stateless`).
   - **Public contracts:** exported types, endpoints, CLI commands, events, or interfaces consumed outside the component.
   - **Dependency direction:** directed edges naming what this component depends on and what depends on it (`A -> B`), verified from actual imports or wiring.
4. **Tag structural signals by principle (facts, not verdicts):**
   - IF a component holds two unrelated reasons to change, MUST load `../../principle-separate-the-concerns/SKILL.md` and tag the mixed responsibilities with their file anchors.
   - IF two components write the same persisted or shared state without one authoritative owner, MUST load `../../principle-one-owner-per-truth/SKILL.md` and tag the writers with their file anchors.
   - Note any circular dependency, bypassed boundary, or unowned contract as an observed structural signal with its anchor. Hand architectural judgment ("is this good enough to ship?") back to the caller as an explicit question backed by these facts.

## Completion

Done when the repository and revision/diff base are pinned (or an exact source-unavailable gap is returned), every in-scope package/component carries its status, responsibility, owned state, public contracts, and directed edges grounded in opened files, and observed structural signals are tagged without issuing a design verdict.
