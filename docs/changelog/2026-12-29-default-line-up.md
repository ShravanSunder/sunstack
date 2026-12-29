# 2026-12-29 The owner's default line-up for new Leads (`sunstack-workflow-v2` `0.28.1`, `sunstack-dev` `3.22.1`)

- **Skill:** `practices-manage-agents`, model catalog.
- **Changed:** the first row of each table is the default for new Leads: Lead Gemini Neon high, Builder OpenAI Astra medium (was high), Verifier Gemini Neon high, Reviewer Claude Opus high. Assigned Sidekicks keep their model and effort.
- **Wording:** the catalog's first paragraph is a list, and "the Sidekick rule" is written out where it is used, also in `role-lead` and `role-initiative-lead`.
- **Fixed:** `practices-delegation` names `agent-collaboration` with its plugin, so a reader can find it.
- **Tests:** tests that only copied wording, a choice or a finished move are gone. One check over all plugins replaces the useful parts: load targets exist, versions agree, a skill has its folder's name, and a hidden skill is hidden in both hosts.
- **Validation:** results are on the pull request.
- **Platform / refresh:** refresh both plugins in every client after merge.
