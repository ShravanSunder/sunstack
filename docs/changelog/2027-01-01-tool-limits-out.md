# 2027-01-01 The tool's limits leave the workflow skills (`sunstack-workflow-v2` `0.29.0`, `sunstack-dev` `3.22.2`)

- **One manual:** the plugin's copy of `agent-collaboration` is gone. Every skill loads the one the Router installs; a host without it gets `skill unavailable: agent-collaboration`. `sunstack-dev` no longer loads anything from `sunstack-workflow-v2`.
- **Out of `practices-manage-agents`, `role-lead` and `role-initiative-lead`:** the tool's session kinds, approval commands, recovery steps and limits.
- **Leads:** the Initiative Lead starts a new Lead itself for each job. The Lead stays until the work is merged, then retires. Only a domain Lead named by the owner is used again, inside its domain.
- **Stays:** Builder, Verifier and Reviewer are separate sessions; whoever starts a session answers for its approvals.
- **Validation:** repository tests and plugin validation pass; `sunstack lint` has no error. Not yet evaluated: whether an Initiative Lead now acts this way.
- **Platform / refresh:** update both plugins together in every client after merge; each client needs the Router's own skill (`agent-collaboration skill status`).
