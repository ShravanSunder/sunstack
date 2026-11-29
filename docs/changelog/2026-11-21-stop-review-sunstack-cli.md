# 2026-11-21 Stop review sends session evidence to Sunstack

- The Stop hook uses Sunstack 0.24.0 to capture a bounded session and send one batch to Jev. Injected skill text cannot displace the user request. Tool receipts carry status and recognized exit codes.
- The hook allows up to three continuations per turn. Each follow-up review requires new user direction or a distinct tool result. Overlapping callbacks, repeated evidence, approval waits, and provider failures allow the turn to stop.
- After an uncertain stop, a later turn can use one extra continuation if the user's new message explicitly renews the same assignment and Jev finds an authorized next step. Repeating the instruction without a new tool result does not rearm that extra continuation. An actual approval wait or completed assignment still allows stopping.
- A helper without direct user messages can use Router messages already opened in its Codex turn. Stop review matches the structured Router receipt to the preview, exact recipient, and turn, then sends the delivered body in a separate lane. Router messages cannot supply user approval, and the fallback skips clipped transcripts and unopened or cancelled messages.
- The wait assessment checks whether the user reserved approval. Release readiness remains governed by the applicable review and CI gates. The hook logs the assessment scores.
- Deploy with `CODEX_STOP_REVIEW_SUNSTACK` pointing to the verified native binary and `bash agent-scripts/stop-review/deploy-home-hook.sh`. Sunstack reads its own OpenRouter credential.
- Deployment checks, 20 isolation assertions, and the installed-wrapper integration test passed. A local smoke through the installed wrapper used Jev for an unfinished turn and an approval wait.
- The hook integration test covers running builds, approval waits, duplicate callbacks, Router receipts, and the continuation limit.
- Stop review keeps up to 40 user turns. Assistant history and tool receipts share a 12,000-unit budget with a 75/25 starting split. Either can use leftover space. The next-step question excludes denied tool actions and work assigned elsewhere.
- The hook now measures a direct instruction to keep working and a redundant confirmation ask. Either continuation path still requires evidence of unfinished, authorized work. Explicit waits and completed work route first.
