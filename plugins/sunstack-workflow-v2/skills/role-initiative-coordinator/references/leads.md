# Leads: starting, moving and ending

Expected input: the piece of work, its kind, and who works on its subject now.
Return: a new Lead, a domain Lead or none, with the reason; then the Lead's own account of its task, or what is still open before it can end.

## Which Lead

MUST load `../../practices-manage-agents/SKILL.md` (`### One job, one Lead`) and return whether this is a new job, a domain Lead's, or a correction that stays with its Lead.

- **Most work is an outcome:** a project, a milestone or a part of one. It gets a new Lead.
- **A subject the owner chose,** such as how the app looks, has a domain Lead, because the owner keeps working with it. The owner chooses those subjects.
- **Thinking something through** with the owner is a job too. That Lead builds nothing.
- **Work with written steps,** such as a release, needs a helper and no Lead.

A Lead with nothing to do is not spare capacity. The designer does not repair the database because that chat happens to be open.

## Starting

Start it yourself; the owner doesn't have to open it. The same skill (`## Roles and forms`, `## Model catalog`) gives you the form and the model; note the session's address and who answers its approvals.

Write it a normal message:

- what should be true at the end, and why;
- the owner's own words on it, quoted and dated;
- where the design, the decisions and the plan are;
- what exists already, resting branches included;
- which branch it starts from, and who changes the parts it shares with others;
- what it decides itself, and what goes to the owner.

**Started means it has answered:** it can be reached, and has said its task back in its own words. Read that answer against the owner's words. A Lead the owner wants to talk to is open where the owner works. IF a message fails or no answer comes, write its content to a file, name the file to the Lead another way, and look at the session yourself; silence is not an answer.

## Taking over

Somebody who takes over begins with the owner's own words on the subject and compares them with the design, before anything else. A summary passes on what its writer thought important. Name what exists, what was being tried, and what the owner said last.

A long chat is no reason for a new Lead, and that goes for you too. Before the context is compacted, write down where the work is. Afterwards read your instructions again, and look at the work instead of trusting the summary.

## Ending

`One job, one Lead` says when a job is over. Before you stop looking after a Lead, check that everything left over belongs to somebody. IF its job is over, load `sunstack-dev:practices-cleanup` and return what was cleared and what was held. A Lead the owner is still in a conversation with ends only when the owner says so.
