# 2026-12-31 A new default line-up while Astra is paused (`sunstack-workflow-v2` `0.28.2`)

- **Skill:** `practices-manage-agents`, model catalog.
- **Default for new Leads:** Lead Gemini Neon high, Builder Gemini Neon high (was OpenAI Astra medium), Verifier Claude Opus 5.5 medium (was Gemini Neon high), Reviewer Claude Opus high, Operator Gemini Helium high (was OpenAI Luna high). Helium replaces Hydrogen. The Verifier does browser checks too; OpenAI Terra stays allowed for them.
- **Paused:** OpenAI Astra takes no new work until the owner lifts the pause, because its tokens are short. Its rows stay, each marked. To lift it, remove the marks and the sentence that names Astra.
- **Removed from the plugin's `AGENTS.md`:** "Do not wake Claude agents while the owner's token restriction remains in force." It contradicts the new line-up.
- **Validation:** results are on the pull request. Whether a new Lead picks this line-up is not yet evaluated.
- **Platform / refresh:** refresh the plugin in every client after merge.
