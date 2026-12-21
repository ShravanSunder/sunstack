# 2026-12-20 Replace Terra and Sol with OpenAI Astra (6.3+) in `practices-manage-agents` (`sunstack-workflow-v2` 0.26.2)

- Bumped `sunstack-workflow-v2` `0.26.1 -> 0.26.2` across plugin and marketplace manifests.
- Removed OpenAI Sol everywhere and removed OpenAI Terra from Implementation in `practices-manage-agents`; moved OpenAI Astra out of Ask-first into the default tables with an explicit floor note (`OpenAI Astra` always means Astra `6.3+`; never use Astra `<6.3`).
- Lead default is `Gemini Neon` (`high`). Implementation and Independent review list only `OpenAI Astra`, `Claude Opus`, and `Gemini Neon` at `high`; Verification lists `OpenAI Astra` (`high`) and `Gemini Neon` (`high`), plus `OpenAI Astra` (`medium`) or `OpenAI Terra` (`high`) for browser/UI verification only; Operator is unchanged (`OpenAI Luna` / `Gemini Hydrogen` `high`). Updated `references/delegation-examples.md` and `plugins/sunstack-workflow-v2/AGENTS.md` to match.
- Validation: `sunstack lint` on `practices-manage-agents/SKILL.md`, `pnpm --dir tests/skills typecheck`, contract tests, `claude plugin validate .`, `codex plugin list --marketplace sunstack --available --json`, and `git diff --check`.
- Refresh status: installed plugin caches not mutated before merge; refresh after PR merge.
