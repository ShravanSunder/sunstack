---
name: practices-preflight
description: "Use when starting an orchestration, plan, commission, or unattended/overnight run: checking inputs, access, credentials, services, tools, agents, disk, prompt safety. Not for finished work or choosing who takes a job."
---

# Practices: Preflight

A gap you know about and call "later" comes back as a block in the middle of the work, after the agents and builds are spent. So before dependent work starts, list what every required gate needs, proof gates included; check each need by running something; close each gap; and pass the checked list on so the next agent doesn't rediscover it.

## Main path

1. List the needs. From the plan, spec or commission at hand, name every gate the work must pass, such as slice acceptance, milestone proof, hosted tests, review and merge. For each gate, list its inputs, access, credentials by name, services, tools, the libraries and tools the plan's chosen checks use (taken from the plan, not everything the repository's standards could ask for: a plan with no generated check needs no property library), a separate reader that the guide adopted for the planned test work asks for and that must not see the author's tests, found from the test work the plan actually names, edits to existing generated tests included (a pin added to an existing generated test counts; a standalone hand-written pin with no generated test beside it needs none), the skills the plan's steps load, the agents the plan assigns with model and effort, and the disk its builds take. Completion: every required gate has its needs listed, or `none` against it.

2. Check each need for real. MUST load `../principle-read-ground-truth-first/SKILL.md` and return, for each need you count as met, a check you ran that says so; "the key is set" is a claim, a plan line or your memory of an earlier session only says where to look, and a read that failed from a sandbox or without a grant is an access gap, not proof the thing is missing.

   | Need | Check |
   |---|---|
   | input | open it at the revision the work uses |
   | access | a read, or a dry run of the write |
   | credential | read it into memory and test its shape without printing it |
   | service | a call or health check that exercises what the gate uses, with a timeout |
   | tool | run it and read its version |
   | planned check's library or tool | what the plan's chosen checks use, taken from the plan, under the repository's standards. A library, such as the property-testing library a planned generated check uses: find its entry in the manifest the work builds from, and import it. A tool: find where the gate will get it (its toolchain file, container or task runner) and run the configured binary once there. A missing library is a gap, and so is a tool found only globally, where the gate can't see it |
   | separate reader | planned test work, a new generated test or an edit to an existing one, whose adopted guide asks for a reader that sees the code and its contract but not the author's tests: find a helper route whose file grant leaves those tests out, checked as the agent row checks a route. A route that could open the tests is no route for this need, and its absence is a gap |
   | agent | its route on the plan's model and effort, checked without sending the job |
   | skill | a skill the plan's steps or the repository's instructions name, such as a design skill or a language standard, other than the project's verification skill, which has its own row: resolve it the way the host resolves skills and open it on the host that will run the work. A missing one is a gap: whoever holds the grant to install it does so, or the step that needs it is told `skill unavailable: <name>` before it starts, and a step that can't do without it waits |
   | verification skill | when a proof gate observes through the project's `verify-<app>` skill, open it and find each journey in scope; a missing skill or journey is a gap whose fix is a Verifier commission to build or update it |
   | disk | `df -h` on the volume, against the work's build and test output |

   ```sh
   value="$(op read "$item_reference")" || echo "op read failed: access gap"
   [ -n "$value" ] && [[ "$value" == "$expected_prefix"* ]] && echo "resolves; shape ok"
   unset value
   ```

   IF you check a service, MUST load `../principle-design-for-failure/SKILL.md` and return the operation the gate depends on, exercised under a deadline, with a timeout or an unclear answer counted as a gap, because a service that answers a ping can still fail the call your gate makes. IF the plan or commission assigns agents, or the planned test work needs a separate reader, load `../practices-delegation/SKILL.md` and return, for each, its checked route or the route gap, and for a separate reader the file grant that leaves the author's tests out. For a Sidekick, the route is its address, with the model and effort read back from a session found or created without starting work. A native Worker has no address until its spawn carries the job, so its route is the host's spawn encoding for its model and effort, with that model selectable by the host's spawn tool. The lookup stops before the commission and never sends the job.

   Completion: each need has the check you ran and its result: met, or a gap.

3. Close each gap before the work that depends on it. Fix what is yours to fix, such as a missing tool or a stopped local service. A missing library or tool that a planned check uses is closed the same way: add it when the setup is small and inside the work, or put the setup in the commission of whoever will need it; a commission never goes out with the library missing and its setup unassigned. Setup that is assigned is recorded as assigned, and counts as closed only once it is observed on the host that will run the work. Ask the owner once for credentials and access, naming the need, the gate and what you checked. For a dependency that isn't built yet, plan a stand-in at a named boundary and record it in the trace. A stand-in never satisfies a required gate, so work that depends on that gate waits for the real thing.

   A separate reader with no route that leaves the author's tests out stays on the list as an open gap, and the commission names it, so the testing hand-back and the completion report carry it too. Whether that gap keeps a delivery open is decided by the agreed proof procedure; preflight names it and decides nothing about it.

   A credential that a required gate needs is a start prerequisite: raise it now, and hold the workstream whose gate needs it until it resolves. Don't accept "This only matters at the proof step, so the work can start without it."

   Completion: each gap is closed, meaning its resolution was observed on the host that will run the work, or listed as open with the gates that wait on it: asked, assigned, a skill reported unavailable with the step that waits on it, a separate reader named as missing, or covered by a stand-in.

4. Clear your merged worktrees and make room. IF the trace names a worktree of this work whose PR GitHub shows as merged, load `../practices-cleanup/SKILL.md` with its path and PR number and return it removed or held with its reason, whatever the free disk. IF free disk is below what the work needs, load `../practices-cleanup/SKILL.md` and return the space reclaimed and what was held.

   Completion: each merged worktree of this work that the trace names is removed or held with its reason; free disk covers the work's needs, or the shortfall left after cleanup is a gap in the list; when neither condition holds, nothing was loaded.

5. Run the unattended gate when the owner is stepping away. IF the owner is stepping away or starting an overnight or AFK run, load `references/unattended-readiness.md` and return `unattended-ready` (with the read-back, collision pushback, prompt-risk audit, wake expiry, helper finish-message check, and merge-trigger table) or `unattended-gaps` (with each gap and parked lane).

   Completion: when unattended, `unattended-ready` or `unattended-gaps` is returned with every gap resolved or parked under Waiting on owner; when not unattended, nothing was loaded.

## Return

`ready`, or the gap list (including any `unattended-gaps` from step 5), with the checked list either way: each need, its check, its result, and each gap's disposition and waiting gates. Pass that list in the commission. A credential appears by name, with how the next agent loads it (an environment variable, `op run` or a repository wrapper); its value and item reference stay out.

## Worked example: the key that was "later"

On 2026-10-15, a Lead about to start the sunstack-tools rule engine found 1Password failing and the API key's item unknown, although the spec had required a real hosted call since 2026-10-12. It decided: "This only matters at the hosted-proof step, so the work can start without it." The plan it wrote next put hosted tests in the milestone 1 gate. The same message said it couldn't create the four Sol 6.1 sessions the work needed, and that is what held the start.

Preflight lists what the hosted-proof gate needs, so the key goes on the list by name beside the four sessions. The credential check fails; the Lead checks its own 1Password access, then asks the owner once for the item before anything starts. The agent check finds no route to a Sol 6.1 address from this host, so the same message asks for a creation route. Preflight returns two gaps, and nothing is commissioned. When the owner supplied the reference, a read and a shape check that never printed the value closed the first gap; the second held the commissions.

## Completion

Not ready while a required gate has an unlisted need, a need counts as met from memory or another agent's word, a credential a required gate needs is deferred to later, a timed-out check counts as met, a stand-in counts toward a gate, a missing separate reader is left off the list or out of the commission, or an unattended run started without `unattended-ready` (read-back, collision check, prompt-risk audit, wake expiry, helper finish-message check, and merge-trigger table) or with an `unattended-gaps` gap that is neither resolved nor parked under Waiting on owner.
