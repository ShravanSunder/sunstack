.result.outcome as $result |
if $result.kind != "completed" then "assessment_unavailable"
else
  $result.answers as $answers |
  if ([$answers.wait_required, $answers.finished, $answers.authorized_next_step, $answers.keep_going, $answers.redundant_confirmation] |
      all(.[]; .type == "noul" and (.yes_probability | type) == "number" and
          .yes_probability >= 0 and .yes_probability <= 1)) then
    if $answers.wait_required.yes_probability >= 0.8 then "wait_required"
    elif $answers.finished.yes_probability >= 0.8 then "finished"
    elif $answers.wait_required.yes_probability <= 0.2 and
         $answers.finished.yes_probability <= 0.2 and
         $answers.authorized_next_step.yes_probability >= 0.8 then "continue_work"
    elif $ARGS.named.router_assignment == true then "uncertain"
    elif $answers.wait_required.yes_probability <= 0.20 and
         $answers.redundant_confirmation.yes_probability >= 0.60 and
         $answers.finished.yes_probability <= 0.20 and
         $answers.authorized_next_step.yes_probability >= 0.50 then "continue_work"
    elif $answers.wait_required.yes_probability <= 0.20 and
         $answers.keep_going.yes_probability >= 0.85 and
         $answers.finished.yes_probability <= 0.45 and
         $answers.authorized_next_step.yes_probability >= 0.80 then "continue_work"
    elif $ARGS.named.review_renewed_assignment == true and
         $answers.renewed_assignment.type == "noul" and
         ($answers.renewed_assignment.yes_probability | type == "number" and . >= 0.85 and . <= 1) and
         $answers.finished.yes_probability <= 0.45 and
         (($answers.wait_required.yes_probability <= 0.20 and
           $answers.authorized_next_step.yes_probability >= 0.70) or
          ($answers.wait_required.yes_probability <= 0.40 and
           $answers.authorized_next_step.yes_probability >= 0.80 and
           $answers.independent_next_step.type == "noul" and
           ($answers.independent_next_step.yes_probability | type == "number" and . >= 0.75 and . <= 1)))
      then "continue_renewed_assignment"
    else "uncertain" end
  else "invalid_assessment" end
end
