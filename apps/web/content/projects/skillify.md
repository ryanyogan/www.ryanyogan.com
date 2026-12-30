---
title: "Skillify"
summary: "Share agent skills across repos without losing local instructions."
tagline: "Skillify gives a team one place to review and distribute coding agent skills while keeping each repository’s own instructions intact."
tech:
  - TypeScript
  - Remix 3
  - Cloudflare Workers
  - MCP
live: "https://skillify.yogan.dev"
year: "2026"
group: tools-for-agents
status: live
order: 0
---

A team has a good code review skill. Someone copies it into ten repositories. A month later the original has a better way to check migrations, and one of the copies has a hard-earned rule about running tests in that particular repo.

Which file do you keep?

## How an update works

Skillify keeps the upstream skill, the team's additions and the local instructions separate. You can read the diff before accepting a new version. The renderer assembles the final `SKILL.md` from those parts, so an update can bring in the migration check and keep the local test command.

The [command line client](https://github.com/ryanyogan/skillify-cli) puts the files where the coding agent expects them. An MCP server lets the agent find skills while it works.

## Did it help?

[Usage tracking](https://skillify.yogan.dev/docs/usage) can tell me a skill was opened. I'd still want to compare what happened on the same review task with and without the skill. Did the agent catch the bad migration? Did it invent a problem in the good one?

That's a question for an evaluation. I built [Switchboard](/projects/switchboard) to work on the equivalent problem for tools.
