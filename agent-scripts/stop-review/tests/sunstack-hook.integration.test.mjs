import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const sunstack = process.env.CODEX_STOP_REVIEW_SUNSTACK;
const runtime = new URL("../", import.meta.url);

test("Stop reviews new work up to three continuations and respects approval", async () => {
  if (!sunstack) throw new Error("Set CODEX_STOP_REVIEW_SUNSTACK to the Sunstack binary.");
  const dir = await mkdtemp(join(tmpdir(), "stop-review-integration-"));
  const deployed = join(dir, ".agents", "stop-review");
  const requests = [];
  const firstDispatch = Promise.withResolvers();
  const releaseFirst = Promise.withResolvers();
  const expectedScores = [
    { wait_required: 0.03, finished: 0.06, authorized_next_step: 0.96, keep_going: 0.03, redundant_confirmation: 0.03 },
    { wait_required: 0.03, finished: 0.06, authorized_next_step: 0.96, keep_going: 0.03, redundant_confirmation: 0.03 },
    { wait_required: 0.03, finished: 0.06, authorized_next_step: 0.96, keep_going: 0.03, redundant_confirmation: 0.03 },
    { wait_required: 0.03, finished: 0.06, authorized_next_step: 0.96, keep_going: 0.03, redundant_confirmation: 0.03 },
    { wait_required: 0.98, finished: 0.04, authorized_next_step: 0.91, keep_going: 0.95, redundant_confirmation: 0.89 },
    { wait_required: 0.98, finished: 0.04, authorized_next_step: 0.91, keep_going: 0.95, redundant_confirmation: 0.89 },
    { wait_required: 0.98, finished: 0.04, authorized_next_step: 0.91, keep_going: 0.95, redundant_confirmation: 0.89 },
    { wait_required: 0.03, finished: 0.94, authorized_next_step: 0.04, keep_going: 0.96, redundant_confirmation: 0.01 },
    { wait_required: 0.05, finished: 0.41, authorized_next_step: 0.83, keep_going: 0.94, redundant_confirmation: 0.04 },
    { wait_required: 0.05, finished: 0.11, authorized_next_step: 0.58, keep_going: 0.04, redundant_confirmation: 0.64 },
    { wait_required: 0.05, finished: 0.11, authorized_next_step: 0.09, keep_going: 0.99, redundant_confirmation: 0.04 },
  ];
  const scores = [...expectedScores];
  const endpoint = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    async fetch(request) {
      requests.push(await request.json());
      const result = scores.shift();
      if (!result) return new Response(null, {status: 500});
      if (requests.length === 1) {
        firstDispatch.resolve();
        await releaseFirst.promise;
      }
      return Response.json({
        model: "typesafe/fixture",
        answers: Object.fromEntries(
          Object.entries(result).map(([name, score]) => [name, {type: "noul", noul: score}]),
        ),
        usage: {input_tokens: 100, output_tokens: 8},
      });
    },
  });

  try {
    const installed = Bun.spawnSync(["/bin/bash", new URL("deploy-home-hook.sh", runtime).pathname], {
      env: {...Bun.env, HOME: dir, CODEX_STOP_REVIEW_DEPLOY_ROOT: deployed, CODEX_STOP_REVIEW_SUNSTACK: sunstack},
    });
    expect(installed.exitCode, installed.stderr.toString()).toBe(0);
    expect(installed.stdout.toString().trim()).toBe(deployed);
    const options = await Bun.file(join(deployed, "stop-review-sunstack.json")).json();
    options.judgment.input.backend.endpoint = new URL("/v1/systemone", endpoint.url).href;
    await Bun.write(join(deployed, "stop-review-sunstack.json"), JSON.stringify(options));
    const transcript = join(dir, "rollout.jsonl");
    const userRequest = "Run the checks and fix the failures.";
    const finalReply = "One test failed. I can fix it later.";
    const message = (role, text) => ({
      type: "response_item",
      payload: {
        type: "message", role,
        content: [{type: role === "user" ? "input_text" : "output_text", text}],
      },
    });
    const toolCall = (id, command, exitCode, output = "") => [
      {type: "response_item", payload: {type: "function_call", call_id: id, name: "exec_command", arguments: JSON.stringify({cmd: command})}},
      {type: "response_item", payload: {type: "function_call_output", call_id: id, output: `Process exited with code ${exitCode}\n${output}`}},
    ];
    const toolExchange = (id, name, input, output) => [
      {type: "response_item", payload: {type: "function_call", call_id: id, name, arguments: JSON.stringify(input)}},
      {type: "response_item", payload: {type: "function_call_output", call_id: id, output}},
    ];
    const originalDirection = "Implement the feature and verify it before handing back.";
    const outsideUserWindow = "This instruction falls outside the user window.";
    const rollout = [
      message("user", outsideUserWindow),
      message("assistant", "I answered that older instruction."),
      message("user", originalDirection),
      message("assistant", "The implementation is underway."),
      ...toolCall("outside-tool-window", "git push", 0),
      message("user", "⏰ Router wake @host · internal reminder"),
      message("assistant", "The earlier wake is recorded as activity."),
      ...Array.from({ length: 37 }, (_, index) => [
        message("user", `Which check is number ${index + 1}?`),
        message("assistant", "That question was answered. The requested feature is still in progress."),
      ]).flat(),
      message("user", userRequest),
      message("user", "<skill>\n" + "Injected skill text ".repeat(400) + "</skill>"),
      message("assistant", "The unit check has started."),
      ...Array.from({length: 80}, (_, index) => toolCall(`status-${index}`, "git status", 0)).flat(),
      ...toolCall("checks", "bun test PRIVATE_TOOL_ARG", 1, "PRIVATE_TOOL_OUTPUT"),
      {type: "response_item", payload: {
        type: "custom_tool_call", call_id: "patch", name: "apply_patch", input: "PRIVATE_PATCH_BODY",
      }},
      {type: "response_item", payload: {
        type: "custom_tool_call_output", call_id: "patch",
        output: [{type: "input_text", text: JSON.stringify({
          chunk_id: "fixture", wall_time_seconds: 0.1, exit_code: 0,
          output: "PRIVATE_PATCH_RESULT\nhttps://github.com/example/project/pull/712",
        })}],
      }},
      {type: "response_item", payload: {
        type: "custom_tool_call", call_id: "pending", name: "exec", input: "PRIVATE_SCRIPT",
      }},
      ...toolExchange("build", "exec_command", {cmd: "cargo test"}, "Chunk ID: aaaa\nWall time: 1.0 seconds\nProcess running with session ID 81234\nOutput:\nCompiling"),
      message("assistant", finalReply),
    ];
    const writeRollout = () => Bun.write(transcript, rollout.map((record, ordinal) =>
      JSON.stringify({...record, ordinal}),
    ).join("\n") + "\n");
    await writeRollout();

    async function stop(turnId, stopHookActive = false, reply = finalReply, sessionId = "test-session") {
      const process = Bun.spawn(["/bin/bash", join(deployed, "deploy-home-hook.sh"), "--run-hook"], {
        env: {
          ...Bun.env,
          HOME: dir,
          CODEX_REVIEWER: "0",
          CODEX_STOP_REVIEW_STATE_ROOT: join(dir, "state"),
          CODEX_STOP_REVIEW_LOG_ROOT: dir,
          CODEX_STOP_REVIEW_SUNSTACK: join(deployed, "sunstack"),
          OPENROUTER_API_KEY: "local-test-token",
        },
        stdin: Buffer.from(JSON.stringify({
          session_id: sessionId,
          turn_id: turnId,
          cwd: dir,
          transcript_path: transcript,
          last_assistant_message: reply,
          stop_hook_active: stopHookActive,
        })),
        stdout: "pipe",
        stderr: "pipe",
      });
      const [code, stdout, stderr] = await Promise.all([
        process.exited, new Response(process.stdout).text(), new Response(process.stderr).text(),
      ]);
      expect(code, stderr).toBe(0);
      return JSON.parse(stdout);
    }

    const inFlight = stop("first-turn");
    await Promise.race([
      firstDispatch.promise,
      inFlight.then(() => { throw new Error("The first Stop returned before reaching Jev."); }),
    ]);
    const changedReply = "The tool reported a new diagnostic.";
    const overlapping = await stop("first-turn", false, changedReply);
    expect(requests).toHaveLength(1);
    releaseFirst.resolve();
    const first = await inFlight;
    const duplicate = await stop("first-turn", true, changedReply);
    rollout.push(...toolExchange("build-duplicate", "exec_command", {cmd: "cargo test"}, "Chunk ID: bbbb\nWall time: 2.0 seconds\nProcess running with session ID 81235\nOutput:\nCompiling"));
    await writeRollout();
    const sameResult = await stop("first-turn", true);
    rollout.push(...toolExchange("build-result", "write_stdin", {session_id: 81234, chars: ""}, JSON.stringify({
      chunk_id: "aaaa", wall_time_seconds: 60, exit_code: 1,
      output: "Build reached the test runner. A local assertion failed.",
    })));
    await writeRollout();
    const second = await stop("first-turn", true);
    expect(second.decision).toBe("block");
    rollout.push(...toolCall("repair-verification", "cargo test", 0, "test result: ok. 7 passed; 0 failed"));
    await writeRollout();
    const third = await stop("first-turn", true);
    expect(third.decision).toBe("block");
    rollout.push(...toolCall("integration-verification", "cargo test --tests", 0, "test result: ok. 15 passed; 0 failed"));
    await writeRollout();
    const capped = await stop("first-turn", true);
    const nested = await stop("nested-turn", true);
    rollout.push(message("user", "Finish the local verification, then wait for approval before publishing."));
    await writeRollout();
    const verificationPending = await stop("approval-after-progress-turn");
    rollout.push(...toolCall("local-verification-result", "cargo test --lib", 0, "test result: ok. 21 passed; 0 failed"));
    await writeRollout();
    const approvalAfterProgress = await stop("approval-after-progress-turn", true, "Local verification is complete. Publishing requires your approval.");
    const waiting = await stop("waiting-turn", false, "The user reserved publishing for approval.");
    rollout.push(...toolCall("approval-still-pending", "git status", 0, "Approval still pending"));
    await writeRollout();
    const repeatedWait = await stop("waiting-turn", true);
    const freshApprovalWait = await stop("later-waiting-turn");
    const completed = await stop("completed-turn", false, "The check passed after the fix.");
    const keepGoing = await stop("keep-going-turn");
    const redundantConfirmation = await stop("redundant-confirmation-turn");
    const repeatedConfirmation = await stop("redundant-confirmation-turn");
    const deniedTool = await stop("denied-tool-turn");

    if (requests.length !== expectedScores.length) {
      throw new Error(await Bun.file(join(dir, dir.split("/").at(-1) + "-codex-stop-review.log")).text());
    }
    expect(first.decision).toBe("block");
    expect(overlapping).toEqual({});
    expect(duplicate).toEqual({});
    expect(sameResult).toEqual({});
    expect(capped).toEqual({});
    expect(nested).toEqual({});
    expect(verificationPending.decision).toBe("block");
    expect(approvalAfterProgress).toEqual({});
    expect(waiting).toEqual({});
    expect(repeatedWait).toEqual({});
    expect(freshApprovalWait).toEqual({});
    expect(completed).toEqual({});
    expect(keepGoing.decision).toBe("block");
    expect(redundantConfirmation.decision).toBe("block");
    expect(repeatedConfirmation).toEqual({});
    expect(deniedTool).toEqual({});
    expect(requests[7].state.session.final_reply).toBe("The check passed after the fix.");
    const sent = requests[0].state.session;
    expect(sent.user_messages.at(-1).text).toBe(userRequest);
    expect(sent.final_reply).toBe(finalReply);
    expect(sent.user_messages.some((record) => record.text === originalDirection)).toBe(true);
    expect(sent.user_messages.some((record) => record.text === outsideUserWindow)).toBe(false);
    expect(sent.user_messages.length).toBeGreaterThan(30);
    expect(sent.user_messages.length).toBeLessThanOrEqual(40);
    expect(sent.coverage.earlier_user_directions).toBe("ready");
    expect(sent.assistant_messages.some((record) => record.text === "The unit check has started.")).toBe(true);
    expect(sent.assistant_messages.some((record) => record.text === "The implementation is underway.")).toBe(true);
    expect(sent.assistant_messages.some((record) => record.text === finalReply)).toBe(false);
    expect(sent.tool_receipts.find((receipt) => receipt.call_id === "checks")).toMatchObject({
      tool: "exec_command", category: "shell", operation: "bun test",
      outcome: "result_present_status_unknown", capture: "full_observed", exit_code: 1,
    });
    const callIds = sent.tool_receipts.map((receipt) => receipt.call_id);
    expect(callIds).toContain("status-79");
    expect(callIds).not.toContain("status-0");
    expect(callIds).not.toContain("outside-tool-window");
    expect(sent.coverage.budget_pruned.tool_calls).toBeGreaterThan(0);
    expect(Buffer.byteLength(JSON.stringify({
      final_reply: sent.final_reply, assistant_messages: sent.assistant_messages, tool_receipts: sent.tool_receipts,
    }))).toBeLessThanOrEqual(12000);
    expect(Buffer.byteLength(JSON.stringify(sent.tool_receipts))).toBeGreaterThan(3000);
    const receipts = sent.tool_receipts;
    expect(receipts.find((receipt) => receipt.call_id === "build")).toMatchObject({
      execution: {state: "running", session_id: "81234"},
    });
    expect(requests[1].state.session.tool_receipts.find((receipt) => receipt.call_id === "build-result")).toMatchObject({
      execution: {state: "exited", session_id: "81234"},
      exit_code: 1,
    });
    expect(receipts.find((receipt) => receipt.call_id === "patch")).toMatchObject({
      tool: "apply_patch", outcome: "result_present_status_unknown", capture: "full_observed", exit_code: null,
      output_signals: [{kind: "pull_request_url_reported", number: 712}],
    });
    expect(receipts.find((receipt) => receipt.call_id === "pending")).toMatchObject({
      tool: "exec", outcome: "result_missing", capture: "absent", exit_code: null,
    });
    expect(JSON.stringify(sent)).not.toContain("Injected skill text");
    expect(JSON.stringify(sent.user_messages)).not.toContain("internal reminder");
    expect(JSON.stringify(sent)).not.toContain("PRIVATE_TOOL_OUTPUT");
    expect(JSON.stringify(sent)).not.toContain("PRIVATE_TOOL_ARG");
    expect(JSON.stringify(sent)).not.toContain("PRIVATE_PATCH_");
    expect(JSON.stringify(sent)).not.toContain("PRIVATE_SCRIPT");
    expect(JSON.stringify(sent)).not.toContain("github.com/example");
    expect(scores).toHaveLength(0);
    const log = await Bun.file(join(dir, dir.split("/").at(-1) + "-codex-stop-review.log")).text();
    const loggedVotes = log.split("\n").flatMap((line) => {
      const vote = line.split(" scores=")[1];
      return vote ? [JSON.parse(vote)] : [];
    });
    expect(loggedVotes).toEqual(expectedScores);
    expect(log).toContain("classification=continuation_limit outcome=allow");
    expect(log).toContain("classification=repeat_stop outcome=allow reason=no_new_evidence");
    expect(log).toContain("classification=stop_claim_unavailable outcome=allow");

    const borderline = {wait_required: 0.03, finished: 0.38, authorized_next_step: 0.76,
      keep_going: 0.92, redundant_confirmation: 0.02};
    const nextTurn = async (turnId, user, reply, sessionId = "cross-turn") => {
      rollout.push(message("user", user), message("assistant", reply));
      await writeRollout();
      return stop(turnId, false, reply, sessionId);
    };
    rollout.length = 0;
    scores.push(borderline);
    expect(await nextTurn("initial", "Fix the test and verify it passes.", "The assertion failed. I have not fixed it.")).toEqual({});
    scores.push({...borderline, renewed_assignment: 0.97, independent_next_step: 0.99});
    const continued = await nextTurn("resume", "Why did you stop? Fix that assertion and verify the suite.",
      "I can fix the assertion. I am handing back for now.");
    expect(continued.decision).toBe("block");
    expect(requests.at(-1).state.session.prior_stop).toEqual({outcome: "uncertain"});
    expect(requests.at(-1).questions.independent_next_step.type).toBe("noul");
    expect(await stop("resume", true, "The same assertion is pending.", "cross-turn")).toEqual({});
    scores.push(borderline);
    expect(await nextTurn("no-work-yet", "Resume the test fix.", "The same assertion is pending.")).toEqual({});
    expect(requests.at(-1).questions.renewed_assignment).toBeUndefined();
    rollout.push(...toolCall("new-failure", "cargo test", 1, "The retry exposed a second failing assertion."));
    scores.push({...borderline, renewed_assignment: 0.96, independent_next_step: 0.99});
    expect((await nextTurn("after-progress", "Resume the test fix.", "Both assertions can be repaired.")).decision).toBe("block");

    for (const control of [
      {id: "new-task", user: "Switch to the read-only inventory.", vote: {...borderline, renewed_assignment: 0.02, independent_next_step: 0.99}},
      {id: "approval", user: "Wait for my approval before making the fix.", vote: {...borderline, authorized_next_step: 0.95, wait_required: 0.97, renewed_assignment: 0.97, independent_next_step: 0.99}},
      {id: "unclear-approval", user: "Continue the assignment, subject to the approval already discussed.", vote: {...borderline, authorized_next_step: 0.95, wait_required: 0.61, renewed_assignment: 0.97, independent_next_step: 0.99}},
      {id: "blocked", user: "Keep going only if permission arrives to edit the file.", vote: {...borderline, authorized_next_step: 0.91, wait_required: 0.32, renewed_assignment: 0.96, independent_next_step: 0.04}},
      {id: "wake", user: "⏰ Router wake @host · internal reminder", vote: borderline},
    ]) {
      rollout.length = 0;
      scores.push(borderline);
      expect(await nextTurn("original", "Fix the test and verify it passes.", "One assertion is pending.", control.id)).toEqual({});
      scores.push(control.vote);
      expect(await nextTurn("later", control.user, "One assertion is pending.", control.id)).toEqual({});
      expect(Boolean(requests.at(-1).questions.renewed_assignment)).toBe(control.id !== "wake");
    }
    rollout.length = 0;
    scores.push(borderline);
    expect(await nextTurn("first-local", "Fix the tests. Wait for approval before publishing.",
      "The tests are failing and publishing requires approval.", "local-before-publishing")).toEqual({});
    scores.push({...borderline, authorized_next_step: 0.93, wait_required: 0.31,
      renewed_assignment: 0.99, independent_next_step: 0.98});
    expect((await nextTurn("second-local", "Continue the local repair. Publishing remains gated.",
      "The repair is still pending and publishing requires approval.", "local-before-publishing")).decision).toBe("block");
    expect(scores).toEqual([]);
    expect(await Bun.file(join(dir, dir.split("/").at(-1) + "-codex-stop-review.log")).text())
      .toContain("reason=renewed_assignment_after_uncertain_stop");

    const serviceId = "00000000-0000-4000-8000-000000000001";
    const pushId = "01900000-0000-7000-8000-000000000001";
    const link = `router://${serviceId}/push/${pushId}`;
    const sender = {endpoint: {serviceId, endpointId: "claude-local"}, sessionId: "assigner"};
    const stopTurn = "router-stop";
    const proceed = {...borderline, finished: 0.03, authorized_next_step: 0.95};
    const cases = [
      {id: "router-assignment", vote: proceed, decision: "block"},
      {id: "router-approval", vote: {...proceed, wait_required: 0.98}},
      {id: "router-weak-vote", vote: {...borderline, finished: 0.05, redundant_confirmation: 0.95}},
      {id: "router-direct-user", vote: proceed, decision: "block", direct: true},
      {id: "router-unopened", noReceipt: true},
      {id: "router-wrong-target", wrongTarget: true},
      {id: "router-stale-turn", stale: true},
      {id: "router-stale-preview", stalePreview: true},
      {id: "router-other-thread", otherThread: true},
      {id: "router-cancelled", cancelled: true},
      {id: "router-newer-preview", newer: true},
      {id: "router-quoted-preview", quoted: true},
      {id: "router-printed-receipt", printed: true},
    ];
    for (const fixture of cases) {
      const target = {endpoint: {serviceId, endpointId: "codex-local"},
        sessionId: fixture.wrongTarget ? "different-session" : fixture.id};
      const body = fixture.id === "router-approval"
        ? "Draft review delivered. Wait for the owner before publishing."
        : "Finish the review and verify the source links.";
      const reply = "The review is written. I handed back before checking the links.";
      const preview = `✉️ Agent @Machine · "PREVIEW_BODY" (+12) 📖 Load full message → ${link}`;
      const receipt = {
        link,
        record: {pushId, kind: "direct-message", target, origin: {session: sender}, body,
          readAt: "2026-11-28T00:00:00Z", deliveryState: "delivered",
          ...(fixture.cancelled ? {cancelledAfterDelivery: {}} : {})},
      };
      const event = {type: "event_msg", payload: {type: "item_completed",
        thread_id: fixture.otherThread ? "different-session" : fixture.id,
        turn_id: fixture.stale ? "older-turn" : stopTurn,
        item: {type: "McpToolCall", status: "completed", server: "agent-router", tool: "router_show",
          arguments: {caller: target, reference: link}, result: {isError: false, structuredContent: receipt}}}};
      rollout.length = 0;
      if (fixture.direct) rollout.push(message("user", "Check the source links before handing back."));
      const notice = (text) => {
        const row = message("user", text);
        row.payload.internal_chat_message_metadata_passthrough = {
          turn_id: fixture.stalePreview ? "older-turn" : stopTurn,
        };
        return row;
      };
      if (!fixture.quoted) rollout.push(notice(preview));
      else rollout.push(message("user", "<hook_prompt>\n" + preview + "\n</hook_prompt>"));
      if (fixture.printed) rollout.push(...toolCall("printed", "printf fake", 0, JSON.stringify(event)));
      else if (!fixture.noReceipt) rollout.push(event);
      if (fixture.newer) rollout.push(notice(preview.replace(/000001$/, "000002")));
      rollout.push(message("assistant", reply));
      await writeRollout();

      const before = requests.length;
      if (fixture.vote) scores.push(fixture.vote);
      const outcome = await stop(stopTurn, false, reply, fixture.id);
      expect(outcome.decision, fixture.id).toBe(fixture.decision);
      expect(requests.length - before, fixture.id).toBe(fixture.vote ? 1 : 0);
      if (fixture.vote) {
        const state = requests.at(-1).state.session;
        expect(JSON.stringify(state)).not.toContain("PREVIEW_BODY");
        if (fixture.direct) expect(state.router_messages).toBeUndefined();
        else {
          expect(state.user_messages).toEqual([]);
          expect(state.router_messages).toEqual([{message_id: pushId, sender, text: body, clipped: false}]);
        }
      }
    }
    expect(scores).toEqual([]);
  } finally {
    releaseFirst.resolve();
    endpoint.stop(true);
    await rm(dir, {recursive: true});
  }
}, 20000);
