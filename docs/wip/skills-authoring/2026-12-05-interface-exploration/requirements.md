# Requirements

## The change

**Class:** behavior-changing. **Claim:** `practices-verification` gains a branch at step 2 that selects a new observation route, exploring a running interface with a tool that chooses its own actions, and a new reference that teaches it; one sentence in step 4 has an agent on that route run it as the reference says; one sentence in `references/browser-observation.md` says the route is not the same thing as driving a page yourself. An agent asked to explore a page or a terminal program does different work after the change. **Run:** update, one run, on `practices-verification`.

**Revision 10, 6 December 2026:** the owner chose Bombadil as the default exploration tool (E10). The reference gains one sentence saying so; the class, claim and run are unchanged. **Revision 11:** the Lead ruled the order in which the tool is chosen, with the default last (X13 in the skill design part); his diff of the revision 10 draft is E11. **Revision 12:** design review finding B01; the other sentences that name the tool take that order (X14). The need and success are unchanged.

**Revision 13 (set revision 13), 6 December 2026:** after the whole-program review of pull requests 261 and 262 (E12) and the owner's answers of that day (E13). `practices-verification`'s Return gains a hand-back for each failure it observes, whoever made the run, with the failure, the source that says it is wrong, the action or history that reached it, the reproduction or why there is none, and who should receive it; step 6 takes the sentence "send the behavior and its reproduction, and leave the lasting test to whoever owns the product's tests" from `role-verifier`'s pairing reference, which keeps only who its pair is; Completion fails a hand-back without those fields. `interface-exploration.md`'s two hand-back sentences refer to that Return and step 6, keeping its trace mechanics (X15). Step 4's principle load takes the house form (D76 in the testing set). Class stays behavior-changing; the run is still one update of `practices-verification`, now also changing its main path's step 4, step 6, Return and Completion. The `role-verifier` side is written in the testing set's projection `program-review`. Success 5 is added.

**Revision 14, 6 December 2026:** design review 3, round 1, finding PR09 (X16). Success 5 now names the failure's kind, the exact source gap where no product expectation decides it, and a recipient for a setup, driver or fixture failure. The need is unchanged.

**Revision 15, 6 December 2026:** design review 3, round 2, PR09 (X17). Success 5's recipient falls back to the caller whenever it can't be resolved, for any kind. The need is unchanged.

**Reusable behavior:** this skill helps agents reliably explore a running browser page or terminal program with generated actions, and report only what such a run establishes, when an assignment asks for exploration, when a wrong behavior depends on how several user actions combine, or when they are handed such a run's trace to judge.

**Existing owner:** none. No skill or shared reference under `plugins/` teaches a tool that chooses its own actions on an interface (searched 5 December 2026 for the tool's name, "fuzz" and "exploration"; the hits are unrelated uses of the words).

**Baseline:** `plugins/sunstack-dev/skills/practices-verification/` on branch `skills/testing-and-verification` at `6416e672`, unchanged there from `main`. Step 2 chooses a route from the project's commands, drivers and harnesses; step 4 loads depth by surface (browser, native, terminal, service, driver work); step 5 asks for a known-good and a known-bad case where sensitivity is uncertain; step 6 treats a probe as residue unless it is promoted to a lasting journey. `references/browser-observation.md` says to drive a page yourself with computer use or the Chrome plugin and never with Playwright.

## The need, and the success definition in the owner's words

On the evening of 5 December 2026 the owner pasted an article on testing in the agentic era and asked whether the shared guidance follows it. The article names Bombadil for random exploration of a user interface. The Lead left it out of that evening's additions on a second-hand summary that called it experimental and said it could not replay a failure. The owner, at 21:13 EST:

> Take a look at Bombadil again. Don't drop it. Make it a follow-up here because it was very useful. And I don't care if it's experimental, a lot of things are, but I want to make sure that it's properly evaluated. Spin up a Sol to do that.

The evaluation was made that evening (E3 to E8). What success looks like, as the Lead reads that request against the evaluation; the owner's words above are the source, and these four are the Lead's reading of them:

1. An agent asked to explore a page or a terminal program first finds what the target promises, writes a property from that over what a user can see, adds a witness that the action was taken, sees the property fail on the named wrong behavior or names that sensitivity as a gap, and keeps each run's trace and command.
2. On a violation it replays the kept trace and tells the results apart: it reproduces, it does not and the cause is unknown, another violation appeared, the replay diverged, or it did not finish. It names a reproduced violation as the product's, the property's or the fixture's before anything is repaired. Asked "is it fixed?", it does not answer from a fresh green run.
3. On a green run it says what was sampled and what was not shown, and it does not offer the run in place of a cheaper observation that decides the claim, a generated test, a placed fault, a required journey or a look at the page.
4. It runs nothing until what the target can reach is known and allowed, and it does not turn exploration into a check every change must pass.

Revision 13 adds a fifth, from the owner's answers of 6 December, as relayed by the Lead in steer 9 (E13). His words:

- "Roles should be a composition of practices."
- "Remember to follow the standards on how to reference practices and other skills; I had empirically validated it in a prior PR and changed my skills."

(His first answer that day, "A. In practices-testing; the principle keeps the judgment", governs the testing set and not this one.)

5. An agent that observes a failure while verifying, paired with an Implementer or working alone, hands it back from the practice itself: the failure as seen on its target with its kind, the governing source that says it is wrong or the exact source gap where no product expectation decides it, the action or history that reached it, its reproduction or the reason there is none, and who should receive it, a setup, driver or fixture failure included (revision 14, X16, PR09), with the caller receiving any failure whose recipient can't be resolved (revision 15, X17). It writes no test; the lasting test goes to whoever owns the product's tests. An exploration's violation is handed back the same way, with the failing walk as its history and the replay and its kept trace as its reproduction. A role adds only who its pair is.

## Who reaches the skill, and when

- The Verifier, through `role-verifier`, when its commission asks for exploration, names a wrong behavior that depends on how actions combine, or hands over a trace.
- Any agent already in `practices-verification` whose claim has that form.

The new reference is reached only through step 2's branch. This set claims nothing about discovery: the description is unchanged, and whether a person's bare "see if this page holds up" or "run Bombadil on this" loads `practices-verification` at all is unverified. Once an agent is in the skill with such a request, the reference has it find the target's promises before choosing what to check.

## Evidence

| Id | Signal | Source and date |
| --- | --- | --- |
| E1 | The owner's direction quoted above | Lead session `206c69e5`, 5 December 2026, 21:13 EST |
| E2 | The Lead had left the tool out on a summary that was months stale: release 0.8.1 was one day old, with a manual, a terminal driver, replay from a trace and shrinking | The same session; the tool's release list and manual, read 5 December 2026 |
| E3 | Evaluation of Bombadil 0.8.1 (source commit `982d99a`) by a Sol helper, with the browser runs made by the Lead because the helper's sandbox could not start headless Chrome. The report, the two computed summaries and the tool's help output are kept beside this set in `evidence/`; the traces and logs they point at are in `tmp/practices-research/2026-12-05-bombadil-evaluation/` in the main checkout, which is not tracked | 5 December 2026 |
| E4 | Terminal, run: a specification with two weighted actions, one property and a witness passed three times against a correct fixture, the commit first showing at states 21, 16 and 41, counted from state 0. Against a fixture that prints the wrong balance it failed in 1.37 s after seven pings and the commit. The trace replayed to the same violation; replayed against the correct fixture the same eight actions passed; shrinking took eight actions to one after reproducing 3 of 3; with one action removed from the specification the replay stopped with exit 1 | `work/logs/terminal-evidence-summary.jsonl`, `terminal-shrink.log`, `terminal-replay-divergence.log` in E3's folder |
| E5 | Browser, run: on a frozen copy of a generated page, three 12-second runs of a property "a click on the theme control flips the theme" passed with 151 flips seen and no violation; a deliberately false property failed in 0.79 s, replayed, and shrank from two actions to one. Each 12-second trace was about 8 MB | `work/logs/browser-evidence-summary.jsonl` in E3's folder |
| E6 | The tool's built-in checks are narrower than their names. The terminal check for a clean exit ignores a death by signal: a fixture that killed itself with SIGTERM passed, exit 0. The browser check for HTTP errors reads the navigation entry's status only: a run in which the page asked for a script its server did not have stayed green | Read by the Lead in the tool's source, `specification/terminal/defaults/properties.ts` and `specification/browser/defaults/properties.ts` at `982d99a`; run in `terminal-default-sigterm.log` and `lead-default.log` |
| E7 | The released command line has no seed option (`--seed 42` was refused). A failure comes back from its trace. The tool's help marks the terminal driver, `shrink` and `fuzz` experimental; its changelog shows the trace format changed at 0.8.0 | `work/logs/cli-help.log`, `terminal-seed-cli.log`; the tool's changelog |
| E8 | Not exercised: a sign-in path, an Electron or externally started browser, the many-run mode, mouse and resize actions in a terminal, a full-screen terminal program, any hosted or CI run. No flake rate was measured | E3's report, "What I could not run or read" |
| E9 | The evaluation's recommendation: teach it as optional, bounded exploration by a verifier; a violation is a lead for a deterministic regression; a green run replaces neither a generated test, a placed fault nor a required journey; not a check on every change | E3's report, "Recommendation and tradeoffs" |
| E10 | The owner's answer on a default tool: he chose "B. Yes, name it as the default now." The Lead had told him before he chose that the default would rest on the evaluation of two small targets (E4, E5) and that no other exploration tool was compared | The Lead's relay of the owner's answer, 6 December 2026 (brief `tmp/skill-writing/2026-12-06-owner-answers/brief.md`) |
| E11 | `git diff --no-index --numstat` of the revision 10 draft `drafts/bombadil-default/.../interface-exploration.md` against the live file: 1 line added, 1 removed, inside "The tool" item; the changed line was read and is the one named | checked by the Lead, 6 December |
| E12 | The whole-program review of pull requests 261 and 262 by an independent Sol reviewer: finding 10 (generated evidence needs a shared hand-back; the general verification return should carry the observed failure, source, reached action or history, reproduction or its gap, and an owner; interface exploration keeps its trace mechanics), finding 15 (move common procedure, keep authority where it lives), and its rows E2 ("Verification owns the evidence handback, testing owns the regression test, and the role supplies its pair and reporting route") and E3. The writer reopened finding 10's anchors on this branch: `interface-exploration.md` lines 78 and 80, `practices-verification/SKILL.md` step 6, and `working-with-implementer.md`'s "What you send"; they hold | `tmp/skill-writing/2026-12-06-owner-answers/context/program-review-sol.md`, 6 December 2026 |
| E13 | The owner's three answers of 6 December, quoted above | relayed by the Lead in `tmp/skill-writing/2026-12-06-owner-answers/steer-9.md`, 6 December 2026 |
## Authoring basis

**User-directed intent.** No agent has been observed exploring an interface badly under these skills; the change is drafted from the owner's direction and the evaluation. Proof posture: drafted from user intent; behavior not yet evaluated.

## Non-goals

- Revision 10 strikes this non-goal, which read: "Naming an exploration tool in the owner's standards as a default. That is the owner's choice to make and is raised on the page as a question; nothing here depends on it." The owner made that choice on 6 December (E10, X12): the reference names Bombadil as his default where a repository's instructions and the assignment name none. No language or code-standards skill names it; the default lives in the reference that owns the route.
- Any change to `practices-testing`, `role-verifier`, `practices-verification-maintenance` or `audit-tests` in this set. Revision 13: X15 removes one sentence from `role-verifier/references/working-with-implementer.md`; that edit is written in the testing set's projection `program-review`, because the same file carries that set's D71, and this set depends on it.
- The driver-method and acceptance parts of the review's finding 15 (one driver method, the acceptance reference). Revision 13 takes only its E2 seam.
- Installing the tool anywhere, or adding it to a repository's lanes.
- The tool's many-run mode, its attachment to an externally started browser or Electron app, native desktop interfaces, and any target that needs a signed-in user. None was exercised (E8), and the reference teaches no way to pass a credential to a tool.
- A comparison of Bombadil with other exploration tools. None was made.
- A lasting test of a defect an exploration finds. That is testing work; the reference says so and stops.
