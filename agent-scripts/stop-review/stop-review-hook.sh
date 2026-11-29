#!/usr/bin/env bash
set -uo pipefail

HOOK_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SUNSTACK="${CODEX_STOP_REVIEW_SUNSTACK:-${HOOK_DIR}/sunstack}"
STATE_ROOT="${CODEX_STOP_REVIEW_STATE_ROOT:-/tmp/codex-stop-review}"
LOG_ROOT="${CODEX_STOP_REVIEW_LOG_ROOT:-/tmp}"
HOOK_INPUT="$(cat)"
TRANSCRIPT_LIMIT=8388608
MAX_CONTINUATIONS=3

allow() {
  printf '%s\n' '{}'
  exit 0
}

command -v jq >/dev/null || allow
if ! jq -e 'type == "object"' <<<"$HOOK_INPUT" >/dev/null 2>&1; then
  allow
fi

read_field() {
  jq -r "$1 // empty" <<<"$HOOK_INPUT"
}

session_id="$(read_field '.session_id')"
turn_id="$(read_field '.turn_id')"
cwd="$(read_field '.cwd')"
transcript="$(read_field '.transcript_path')"
active="$(read_field '.stop_hook_active')"
project_name="$(basename "${cwd:-$PWD}")"
project_log="${LOG_ROOT}/${project_name}-codex-stop-review.log"

log() {
  printf '%s turn_id=%s session_id=%s %s\n' "$(date '+%Y-%m-%dT%H:%M:%S%z')" \
    "$turn_id" "$session_id" "$1" >>"$project_log"
}

if ! [[ "$session_id" =~ ^[A-Za-z0-9_][A-Za-z0-9_.-]*$ && "$turn_id" =~ ^[A-Za-z0-9_][A-Za-z0-9_.-]*$ ]]; then
  allow
fi
if [[ "${CODEX_REVIEWER:-}" == "1" ]]; then
  log 'classification=stop_review_bypass outcome=allow'
  allow
fi

session_dir="${STATE_ROOT}/${session_id}"
state_file="$session_dir/$turn_id.json"
session_file="$session_dir/.latest-review.json"
if [[ "$active" == "true" && ! -f "$state_file" ]]; then
  log 'classification=stop_review_bypass outcome=allow reason=unowned_callback'
  allow
fi
umask 077
lock_dir="$session_dir/.review.lock"
if ! mkdir -p "$session_dir" 2>/dev/null ||
   ! mkdir "$lock_dir" 2>/dev/null; then
  log 'classification=stop_claim_unavailable outcome=allow'
  allow
fi
work_dir=""
state_update=""
cleanup() {
  if [[ -n "$work_dir" ]]; then
    rm -f "$work_dir/source.jsonl" "$work_dir/rollout.jsonl" "$work_dir/capture.json" "$work_dir/router.json" "$work_dir/prepared.json" \
      "$work_dir/request.json" "$work_dir/progress.json" "$work_dir/tool-progress.json" "$work_dir/verdict.json"
    rmdir "$work_dir"
  fi
  if [[ -n "$state_update" ]]; then rm -f "$state_update"; fi
  rm -f "$lock_dir/latest-review.json"
  rmdir "$lock_dir"
}
trap cleanup EXIT

continuations=0
previous_progress='[]'
if [[ -f "$state_file" ]]; then
  if ! continuations="$(jq -er '.continuations | select(type == "number" and . >= 0 and . == floor)' "$state_file")" ||
     ! previous_progress="$(jq -ec '.progress | arrays' "$state_file")"; then
    log 'classification=stop_state_unavailable outcome=allow'
    allow
  fi
  if (( continuations >= MAX_CONTINUATIONS )); then
    log 'classification=continuation_limit outcome=allow'
    allow
  fi
  if jq -e '.closed' "$state_file" >/dev/null; then
    log 'classification=repeat_stop outcome=allow reason=previously_allowed'
    allow
  fi
fi
if [[ ! -r "$transcript" || ! -x "$SUNSTACK" ]]; then
  log 'classification=local_input_unavailable outcome=allow'
  allow
fi

work_dir="$(mktemp -d /tmp/stop-review-sunstack.XXXXXXXX)" || allow

# Freeze a bounded suffix. Drop its first record only when the suffix starts mid-file.
transcript_size="$(wc -c <"$transcript" | tr -d '[:space:]')"
truncated=false
if (( transcript_size > TRANSCRIPT_LIMIT )); then
  truncated=true
fi
if ! tail -c "$TRANSCRIPT_LIMIT" "$transcript" |
  awk -v truncated="$truncated" 'NR > 1 || truncated == "false"' |
  tee "$work_dir/source.jsonl" |
  jq -Rrc -f "${HOOK_DIR}/stop-review-rollout.jq" >"$work_dir/rollout.jsonl"; then
  log 'classification=transcript_read_failed outcome=allow'
  allow
fi

if ! jq -cn --arg transcript "$work_dir/rollout.jsonl" \
  --slurpfile options "${HOOK_DIR}/stop-review-sunstack.json" \
  --arg reply "$(read_field '.last_assistant_message')" \
  '$options[0].capture | .input.sources.session.transcript_path = $transcript |
    if $reply == "" then . else .input.sources.session.final_assistant_text = $reply end' |
  "$SUNSTACK" exec >"$work_dir/capture.json" 2>/dev/null; then
  log 'classification=sunstack_capture_failed outcome=allow'
  allow
fi

printf '%s\n' '[]' >"$work_dir/router.json"
if [[ "$truncated" == "false" ]] &&
   ! jq -e 'any(.result.outcome.selections[]?; .id == "user_messages" and
     any(.readiness.content.records[]?.body.blocks[]?;
       .kind == "text" and (.text | length > 0 and
         (test("^\\s*(🧵 Router: new thread activity|⏰ Router wake )") | not))))' \
     "$work_dir/capture.json" >/dev/null; then
  if ! jq -Rnc --arg session "$session_id" --arg turn "$turn_id" \
    -f "${HOOK_DIR}/stop-review-router.jq" "$work_dir/source.jsonl" >"$work_dir/router.json"; then
    log 'classification=router_evidence_unavailable outcome=allow'
    allow
  fi
fi

if ! jq -ce --argjson truncated "$truncated" \
  --slurpfile options "${HOOK_DIR}/stop-review-sunstack.json" \
  --slurpfile router "$work_dir/router.json" \
  -f "${HOOK_DIR}/stop-review-request.jq" "$work_dir/capture.json" >"$work_dir/prepared.json"; then
  log 'classification=missing_session_evidence outcome=allow'
  allow
fi

hash_progress() {
  jq -c "$1" "$work_dir/prepared.json" |
      perl -MDigest::SHA=sha256_hex -lne 'print sha256_hex($_)' |
      jq -Rn '[inputs] | unique'
}
if ! hash_progress '.local_progress[]' >"$work_dir/progress.json"; then
  log 'classification=stop_progress_unavailable outcome=allow'
  allow
fi
if (( continuations > 0 )) && ! jq -e --argjson previous "$previous_progress" \
  '(. - $previous) | length > 0' "$work_dir/progress.json" >/dev/null; then
  log 'classification=repeat_stop outcome=allow reason=no_new_evidence'
  allow
fi

prior_review="$(jq -c 'objects' "$session_file" 2>/dev/null)" || prior_review='{}'
if ! hash_progress '.local_progress[] | select(has("tool"))' >"$work_dir/tool-progress.json"; then
  log 'classification=stop_progress_unavailable outcome=allow'
  allow
fi

# Identify the latest actual user record even when they repeat identical words.
# Router wakes and activity prompts cannot start this cross-turn path.
latest_user_key="$(
  jq -c 'select(.payload.type == "message" and .payload.role == "user") |
    select(([.payload.content[]?.text] | join("\\n") |
      test("^\\s*(🧵 Router: new thread activity|⏰ Router wake )")) | not) |
    [(.ordinal // .timestamp // .payload.id // empty), .payload.content] |
    select(length == 2)' "$work_dir/rollout.jsonl" |
    tail -n 1 | perl -MDigest::SHA=sha256_hex -lne 'print sha256_hex($_)'
)" || latest_user_key=""

nudge_used=false
if jq -e --argjson prior "$prior_review" '
  $prior.nudge_used == true and ((. - ($prior.tool_progress // [])) | length == 0)
' "$work_dir/tool-progress.json" >/dev/null; then
  nudge_used=true
fi
review_renewed_assignment=false
if [[ "$nudge_used" == "false" && -n "$latest_user_key" ]] &&
   jq -e --arg turn "$turn_id" --arg user "$latest_user_key" '
     .turn_id != $turn and .outcome == "uncertain" and
     (.latest_user_key | type == "string" and length > 0) and .latest_user_key != $user
   ' <<<"$prior_review" >/dev/null; then
  review_renewed_assignment=true
fi

if ! jq -ce --argjson renewed "$review_renewed_assignment" \
  --slurpfile options "${HOOK_DIR}/stop-review-sunstack.json" '
  .request | if $renewed then
    .input.request_budget.max_questions += 2 |
    .input.request.questions.renewed_assignment = $options[0].renewed_assignment_question |
    .input.request.questions.independent_next_step = $options[0].independent_next_step_question |
    .input.request.state.session.prior_stop = {outcome: "uncertain"}
  else . end' "$work_dir/prepared.json" >"$work_dir/request.json"; then
  log 'classification=stop_progress_unavailable outcome=allow'
  allow
fi

record_review() {
  local closed="$1"
  local outcome="$2"
  state_update="$(mktemp "${state_file}.XXXXXXXX")" &&
    jq -c --argjson previous "$previous_progress" --argjson continuations "$continuations" \
      --argjson closed "$closed" \
      '{continuations: $continuations, closed: $closed, progress: ((. + $previous) | unique)}' \
      "$work_dir/progress.json" >"$state_update" &&
    mv -f "$state_update" "$state_file" &&
    jq -c --arg turn "$turn_id" --arg outcome "$outcome" --arg user "$latest_user_key" \
      --argjson used "$nudge_used" \
      '{turn_id: $turn, outcome: $outcome, latest_user_key: $user, tool_progress: .,
        nudge_used: ($used and ($outcome != "finished" and $outcome != "wait_required"))}' \
      "$work_dir/tool-progress.json" >"$lock_dir/latest-review.json" &&
    mv -f "$lock_dir/latest-review.json" "$session_file"
}

log 'assessment_start backend=sunstack cli_operation=run_judgments'
if ! "$SUNSTACK" exec <"$work_dir/request.json" >"$work_dir/verdict.json" 2>/dev/null; then
  failure="$(jq -r '.result.outcome.kind // "exec_failed"' "$work_dir/verdict.json" 2>/dev/null)"
  record_review true assessment_unavailable || log 'classification=stop_state_write_failed outcome=allow'
  log "classification=sunstack_assessment_failed failure=${failure:-exec_failed} outcome=allow"
  allow
fi

model="$(jq -r '.result.outcome.receipt.resolved_model // "unknown"' "$work_dir/verdict.json")"
router_assignment="$(jq -c 'length > 0' "$work_dir/router.json")"
decision="$(jq -r --argjson review_renewed_assignment "$review_renewed_assignment" \
  --argjson router_assignment "$router_assignment" \
  -f "${HOOK_DIR}/stop-review-decision.jq" "$work_dir/verdict.json")"
scores="$(jq -c '(.result.outcome.answers // {}) | map_values(.yes_probability | numbers)' "$work_dir/verdict.json")"
reason="authorized_next_step"
if [[ "$decision" == "continue_renewed_assignment" ]]; then
  nudge_used=true
  reason="renewed_assignment_after_uncertain_stop"
elif [[ "$decision" != "continue_work" ]]; then
  record_review true "$decision" || log 'classification=stop_state_write_failed outcome=allow'
  log "classification=${decision:-unknown} model=${model} outcome=allow router_assignment=${router_assignment} scores=${scores}"
  allow
fi
continuations=$((continuations + 1))
if ! record_review false "$decision"; then
  log 'classification=stop_state_write_failed outcome=allow'
  allow
fi
log "classification=continue_work model=${model} outcome=block continuation=${continuations}/${MAX_CONTINUATIONS} reason=$reason router_assignment=${router_assignment} scores=${scores}"
jq -n '{
  decision: "block",
  reason: "Stop-review: The active user request still has an authorized step left. Use the request and tool results to finish that step. If it depends on an existing running job, wait for that job and inspect its result. Honor any pause, denial, or approval requirement."
}'
