# Specification: tuning practices-verification

Part 2 of 4. Answers to [requirements.md](requirements.md); designed in [skill-design.md](skill-design.md).

**Revision 2.** These obligations replace revision 1's list. Revision 1's obligations 1 to 4 (three ways a route is closed; "credits nothing") and 6 (an all-run proof load) are withdrawn by V1, V3 and V4. Rulings: R1 to R8 from the commission, V1 to V8 from steer 2.

**Revision 3.** Obligation 17 is added (V9). Obligations 11 and 12 are now one sentence in the skill (S3-3); their meaning is unchanged.

## What the skill must do

1. The claim is written part by part where it has several, with the wrong behavior and the allowed alternative for each part that needs its own. (R2, V3)
2. The route is chosen for each part. (V3)
3. A project skill with no route for the claim is a selection result handled like an absent skill: the gap is kept, and the bounded check the grant permits is made with this skill's method. (V1)
4. Before starting, building or driving anything, the verifier checks that each part's route is one its grant allows on the target the request names. Where it isn't, the verifier says, for each route considered, what the route lacks and what would open it. Examples of what a route can lack: a build not yet made; a build step, install, credential or tool's home outside the grant; a target described but not named. These are examples, not a set to choose from. (V1, V2)
5. A route the grant doesn't allow is a result that claims nothing about the feature; a refusal met while running stays step 4's named stop and step 6's setup result. (V1)
6. IF the claim is about an outcome seen through a real entry point, the proof principle is loaded at route choice and returns the real path and whether a route the grant allows reaches it. That return is the one reachability judgment. A pure domain rule, a skill-only or a schema-only assignment does not load it. (V4)
7. A closer route through the same entry point, such as a fixture, counts only for the part it reaches, as that narrower thing. (V4)
8. A part is driven only when it still needs a run, its route is allowed and its named target is ready; otherwise its reused, missing-route or setup result goes to step 6 unchanged. Separately commissioned driver work keeps its own branch. (V2)
9. When the request names a service that already runs as the target, the verifier reads it within the grant, starts no second instance and points no tool at another home. A running service the request describes and doesn't name goes back to the caller as the exact question. (R4, V2)
10. A script's `--help` is invoked only where the grant allows running that script; otherwise the verifier reads its parser and help text and says help was not run. (R5, V2)
11. Evidence credits only the part it decides: a help text decides what the help says, not what the tool does, and an identity or a version decides neither. (V3)
12. The whole is supported when every required part is, unsupported when any required part is, and otherwise unknown; a result can be unsupported while its cause is unknown. (V3)
13. A browser suite the project already commits runs through its own command inside the grant, and the grant covers what that command starts. Driving or inspecting the page yourself uses computer use or the Chrome plugin, never Playwright, and only that branch returns "neither tool can reach the page" as a gap. (R6, V5)
14. The experiment condition covers measuring a prompt, classifier or skill against a baseline or comparator, and not a request for an account of how a skill was to use. (R7)
15. "Supported, unsupported or unknown" stays. (R8)
16. The kept lines stay: "they add mechanics and never add permissions"; "Equal source doesn't show that the installed target matches"; "A missing observation is unknown, which is different from zero failures"; "No checks discovered or run is not green". (Keep)
17. The expected outcome, the choice of probe and the judgment are the verifier's, whoever makes the run. When the route needs access the verifier doesn't hold and its caller or another seat holds it, the verifier hands back the exact command and what must be kept. It then judges what comes back as it would a helper's evidence, credited to that route, target and caller only, and names what the packet doesn't show. (V9)

## Standards the skill states

Every obligation is one sentence or a short list under one sentence in the skill. Obligation 6 follows the call standard's conditional principle-load form.

## Rules taught, with their transfer cases

Case one: a materially different repository where the rule should hold. Case two: a bad choice the rule never names. Several cases are the round-1 reviewers'.

| Rule (obligations) | Case one | Case two | Verdict |
| --- | --- | --- | --- |
| No-route is a selection result (3) | A CSV command-line tool whose project skill has no journey for its export: the generic method runs the installed tool on a scratch file within the grant and observes the CSV. | A verifier with no project route invents a private daemon and calls its run the target. The rule never names daemons, but the bounded check is on the target the request names, and a target the verifier invents is not that. | passes |
| Check before starting (4, 5) | A mobile app whose real path needs a device the grant doesn't give: the verifier says the route lacks a device and what would open it, and starts nothing. | A verifier declares a browser route closed on a guess that the sandbox will deny the launch. The sandbox isn't among the before-you-start examples; a refusal met while running is step 4's stop, so no guess is reported as a closure. | passes |
| Proof principle, conditional (6, 7) | A native app with a blocked real journey: the principle loads at route choice and names the path. A schema-only rule doesn't load it. | A verifier uses a simulator and reports the device claim supported. The simulator counts only for what it reaches, as that narrower thing. | passes |
| Handoff into driving (8) | A ready service whose claim is already closed by a matching reused integration run: nothing is driven, and the reuse goes to step 6. | A verifier drives because the readiness signal appeared, though the route needs a credential outside the grant. Not allowed; the missing-route result goes forward. | passes |
| Running service (9) | A queue worker the request names: read its status within the grant; start no local worker. | "The running local service", unnamed, with the tool's default home forbidden: the verifier attaches through the default home. Rejected: unnamed goes back as a question. | passes |
| Help (10) | A Python CLI whose `--help` compiles an extension: read the `argparse` definition, help not run. | `make help` that rebuilds first: running it builds; read the Makefile target. | passes |
| Credit and the whole (11, 12) | The CLI manual: help supported, live reads not run, so the whole is unknown. In round 2, live reads refused, so the whole is unsupported with the cause unknown. | A file-export and email claim: the verifier scores the email from the file. The file decides only the export part. | passes |
| Browser branches (13) | A Rails app's committed Cypress suite with neither direct tool available: it runs through the project command inside the grant. | A scratch Playwright spec run through the project's config: that is driving the page yourself with Playwright; rejected. | passes |
| Who judges, who runs (17) | A mobile verifier with no device: the caller runs the exact device test command and returns the log. The verifier judges it and credits that device, build and account only. | A verifier handed a teammate's summary "all green on my machine" credits it to every machine. The rule never names summaries: credit goes to that route, target and caller only, and a summary with no outputs leaves what it doesn't show named. | passes |
| Scoring (14) | Comparing two prompt versions' pass rates on a fixed set: experiment loads. | A usage account padded with invented scores: nothing measured; no experiment. | passes |
