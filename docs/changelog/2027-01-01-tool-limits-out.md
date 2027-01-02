# 2027-01-01 The tool's limits leave the workflow skills (`sunstack-workflow-v2` `0.29.0`, `sunstack-dev` `3.22.2`)

- **One manual:** the plugin's copy of `agent-collaboration` is gone. Every skill loads the one the Router installs; without it an agent reports `skill unavailable: agent-collaboration` and holds the call. `sunstack-dev` no longer loads anything from `sunstack-workflow-v2`.
- **Out of `practices-manage-agents`, `role-lead` and `role-initiative-lead`:** the tool's session kinds, approval commands, recovery steps and limits.
- **Leads:** the Initiative Lead starts a new Lead itself for each job. The Lead stays until the work is merged and recorded, then retires. Whoever starts it knows who answers its approvals. Only a domain Lead named by the owner is used again, inside its domain.
- **Stays:** Builder, Verifier and Reviewer are separate sessions; whoever starts a session answers for its approvals.
- **Validation:** repository tests and Claude plugin validation pass. `sunstack lint`: 0 errors, 5 kept warnings (the manual is loaded by its bare name), 5 unsure pieces in unchanged lines. Codex lists only the released versions, so this change is not checked there.
- **Behavior:** in fresh sessions the old text refused to start a Lead and the new text started one, one run each. Four runs of the new text in all; how reliably it holds is not evaluated.
- **Platform / refresh:** update both plugins together in every client after merge; each client needs the Router's own skill (`agent-collaboration skill status`).
