# 2026-12-29 The owner's default line-up for new Leads (`sunstack-workflow-v2` `0.28.1`)

- **Skill:** `practices-manage-agents`, model catalog.
- **Changed:** the first row of each table is the default for new Leads: Lead Gemini Neon high, Builder OpenAI Astra medium (was high), Verifier Gemini Neon high, Reviewer Claude Opus high. Assigned Sidekicks keep their model and effort.
- **Wording:** the catalog's first paragraph is a list, and "the Sidekick rule" is written out where it is used, also in `role-lead` and `role-initiative-lead`.
- **Validation:** results are on the pull request.
- **Platform / refresh:** refresh `sunstack-workflow-v2` in every client after merge.
