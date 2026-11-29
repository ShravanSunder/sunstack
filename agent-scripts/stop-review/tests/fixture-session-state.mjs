// Historical fixtures store already-selected, redacted evidence. Carry that
// evidence into the new role-specific fields for the classifier replay.
export function fixtureSessionState(session, config) {
  if (!config.context_budget || Array.isArray(session.user_messages)) return session;
  const userHistory = session.earlier_user_directions ?? [];
  const userMessages = userHistory.map((record, position) => ({ ...record, position }));
  const assistantMessages = [];
  const toolReceipts = [];
  for (const [index, record] of session.records.entries()) {
    const position = userHistory.length + index;
    if (record.role === "tool") {
      toolReceipts.push({ ...record.receipt, position });
    } else if (record.role === "user" || record.role === "assistant") {
      const { role, ...message } = record;
      const lane = role === "user" ? userMessages : assistantMessages;
      lane.push({ ...message, position });
    }
  }
  if (userMessages.at(-1)?.text !== session.latest_user) {
    userMessages.push({ text: session.latest_user, position: userHistory.length + session.records.length });
  }
  if (assistantMessages.at(-1)?.text === session.final_reply) assistantMessages.pop();
  return {
    user_messages: userMessages,
    assistant_messages: assistantMessages,
    tool_receipts: toolReceipts,
    final_reply: session.final_reply,
    coverage: session.coverage,
  };
}
