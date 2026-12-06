# UI Acceptance

This reference owns accepting a result that includes a UI or visual claim, whoever collected its proof: you, an Implementer or a Verifier.

Expected inputs: the claim with the surfaces, states and widths it covers, governing spec or project-required pre-code visual/render-gate requirements, any visual reference named by the governing spec or an owner decision (prototype, demo, mock, wireframe, or reference screenshot), open Reviewer UI findings when re-accepting after review, and the proof handed back with its frames captured after the last edit that can change what renders.

Return: how each deciding frame was judged, every missing cell, and the working and quality verdicts separately.

## Judge the deciding frames

The claim's surfaces, states and widths make a grid, and each cell is one frame: one surface, in one state, at one width, with any secondary surface it opens, such as a popover, open. Require frames captured after the last edit that can change what renders; frames taken before an edit that can change what renders are stale, count as missing cells (keeping quality UNKNOWN), and block UI readiness. Open each frame that decides a cell and record what you judged in it: labels and bodies readable, nothing clipped or overlapping, grouping that reads as the design intends, and structural match against any visual reference named by the governing spec or an owner decision. An accessibility tree, a data dump or a passing test can support the working verdict, and settles nothing about how the frame looks. A cell with no current frame anyone judged is a missing cell; name it.

## Report two verdicts

The working verdict says whether the behavior happens: the popover opens, the message sends, the label updates. The quality verdict says whether what the user sees is readable and right in every cell. Report them separately, with the missing cells beside the quality verdict.

A quality verdict of UNKNOWN, or a FAIL in any scoped cell, keeps the UI from being ready. Write "working PASS, quality UNKNOWN" and the cells that are missing, never "UI ready". Hard-reject UI acceptance — never mark it ready — whenever a deciding frame renders a state forbidden by the governing spec, frames are stale from before the last edit that can change what renders, a readable reskin of legacy UI misses a visual reference named by the governing spec or an owner decision, a project-required pre-code visual or render gate was skipped, or an open Reviewer UI defect remains unresolved during post-review re-acceptance. The rationalizations this blocks: `"working checks pass and the visual defect is minor, so I'll call it ready"` and `"working tests pass and the dark reskin looks readable, so UI quality passes even though it does not match the approved prototype"`. A cell the owner accepts as a limit stays FAIL or UNKNOWN, recorded as the owner's decision. A complete quality result for the scoped surfaces closes the claim without a second observation.

## Examples

The surfaces and widths below are illustrative.

### Failed: the Lead's own check

The Lead launches the build, sees the pane open and the line update, and captures the toolbar at one width. It never opens the Messages popover. Working PASS, quality UNKNOWN for the popover and for every other width. Reporting "pane UI ready" turned the missing cells into a pass.

### Failed: the Verifier's card-only matrix

A paired Verifier judges the card at five widths and reports one FAIL at the narrowest and quality UNKNOWN elsewhere, with the popover outside its commission. The Lead accepts "with limits", and a later summary calls the pane ready. Quality was never established, so the pane was never ready.

### Clean: a complete scoped result

The commission named the toolbar and the Messages popover, closed and open, at the three supported widths. The Verifier returns a frame for each cell and a quality PASS for each. The Lead opens every returned frame, both surfaces in both states at all three widths, judges each one, agrees, and accepts. Judging captured frames needs no new observation, so the Lead asks for no other run.

## When to stop

Stop when every scoped cell has a frame you judged or is named missing, and both verdicts are written. Call the UI ready only when every scoped cell passes.
