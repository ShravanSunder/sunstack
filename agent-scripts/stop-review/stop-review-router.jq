# Read Codex's structured MCP receipts. A Router preview is a locator only.
def router_reference:
  select(.type == "response_item" and .payload.type == "message" and .payload.role == "user") |
  .payload.internal_chat_message_metadata_passthrough.turn_id as $preview_turn |
  [.payload.content[]?.text | strings] | join("\n") |
  capture("^\\s*✉️[^\n]*[ ·→]+(?<link>router://[a-fA-F0-9-]+/push/[a-fA-F0-9-]+)\\s*$") |
  . + {turn: $preview_turn};

def direct_message_receipt:
  select(.type == "event_msg" and .payload.type == "item_completed" and .payload.thread_id == $session) |
  .payload.turn_id as $turn |
  .payload.item |
  select(.type == "McpToolCall" and .server == "agent-router" and .tool == "router_show" and
    .status == "completed" and .result.isError == false) |
  .arguments as $args |
  .result.structuredContent as $result |
  select($result.link == $args.reference and ($result.record | type) == "object") |
  $result.record as $record |
  select($record.target == $args.caller and $record.target.sessionId == $session and
    $record.target.endpoint.endpointId == "codex-local" and
    $result.link == ("router://" + $record.target.endpoint.serviceId + "/push/" + $record.pushId)) |
  {link: $result.link, turn: $turn, record: $record};

def message_evidence:
  select(.kind == "direct-message" and .deliveryState == "delivered" and
    .cancelledAfterDelivery == null and (.readAt | type) == "string" and
    (.body | type == "string" and test("\\S")) and
    (.origin.session.sessionId | type == "string" and length > 0) and
    (.origin.session.endpoint.serviceId | type == "string" and length > 0) and
    (.origin.session.endpoint.endpointId | type == "string" and length > 0) and
    .origin.session != .target) |
  {message_id: .pushId, sender: .origin.session, text: .body[0:2400],
    clipped: (.body | length > 2400)};

reduce inputs as $line ({previews: [], receipts: {}};
  if ($line | contains("router://") | not) then .
  else
    ($line | try fromjson catch null) as $row |
    ([$row | router_reference][0]) as $preview |
    if $preview then
      .previews = (([.previews[] | select(.link != $preview.link)] + [$preview])[-12:]) |
      del(.receipts[$preview.link]) |
      [.previews[].link] as $retained |
      .receipts |= with_entries(select(.key as $key | $retained | index($key)))
    else
      ([$row | direct_message_receipt][0]) as $receipt |
      if $receipt and any(.previews[]; .link == $receipt.link and .turn == $receipt.turn) then
        .receipts[$receipt.link] = {
          turn: $receipt.turn, message: ([$receipt.record | message_evidence][0])
        }
      else . end
    end
  end
) |
. as $intake |
($intake.previews[-1].link // "") as $latest |
if $intake.receipts[$latest].turn == $turn and $intake.receipts[$latest].message.clipped == false
then [$intake.previews[].link | $intake.receipts[.].message | select(. != null)]
else [] end
