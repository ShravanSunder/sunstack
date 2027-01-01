# 2027-01-01 The model catalog is one table, and says when to take the next choice (`sunstack-workflow-v2` `0.28.2`)

- **Skill:** `practices-manage-agents`, model catalog: five tables become one, with a first and a next choice for each role.
- **Line-up of 1 January 2027:** Lead Gemini Neon high. Builder by task guidance and span: OpenAI Astra medium for a `complete-design` that is Cross-domain or Cross-system, unless it is only website, tests or documents; Neon high for everything else. Verifier Claude Opus 5.6 medium, Reviewer Claude Opus 5.6 high. Operator OpenAI Luna, then Gemini Helium, both high.
- **Next choice:** only when lineage rules out the first, or when its provider has no usable account left. `codex-router quota --format plain` and `agy usage` show that.
- **Removed:** Opus 5.5, Gemini Hydrogen, Astra as Verifier and Reviewer, the words Workhorse, Daily driver and Frontier, and from the plugin's `AGENTS.md` the sentence against waking Claude agents.
- **Validation:** results are on the pull request. Whether a new Lead picks this line-up is not yet evaluated.
- **Platform / refresh:** refresh the plugin in every client after merge.
