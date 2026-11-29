def harness_message:
  .payload.internal_chat_message_metadata_passthrough.content_item_metadata[0].provenance as $source |
  if $source.type == "harness" then true
  else
    [.payload.content[]? | .text // empty] | join("\n") |
    test("^\\s*(<skill>|# AGENTS\\.md instructions for |<environment_context>|<hook_prompt\\b|✉️[^\n]*[ ·→]+router://[a-fA-F0-9-]+/push/[a-fA-F0-9-]+\\s*$)"; "s")
  end;

# The installed native reader pairs function records. Adapt Codex's custom
# records here until the shared reader accepts them. JSON-encode the input
# string so the reader preserves it even when it happens to contain JSON.
def normalize_custom_tool:
  if .payload.type == "custom_tool_call" and
       (.payload.input | type == "string") then
    .payload |= (.arguments = (.input | tojson) | del(.input) | .type = "function_call")
  elif .payload.type == "custom_tool_call_output" and (.payload | has("output")) then
    .payload.type = "function_call_output"
  else . end;

fromjson? |
select(.type == "response_item" and .payload.type != "reasoning") |
select(.payload.type != "message" or .payload.role != "user" or (harness_message | not)) |
normalize_custom_tool
