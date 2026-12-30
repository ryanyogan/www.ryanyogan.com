---
title: "Switchboard"
summary: "Replay a failed MCP call and turn it into a regression test."
tagline: "Switchboard is a test bench for MCP servers. Inspect a tool call, replay it against a fix and check whether an agent chooses the right tool."
tech:
  - Model Context Protocol
  - TypeScript
  - Remix 3
  - Cloudflare Workers
live: "https://switchboard.yogan.dev"
year: "2026"
group: tools-for-agents
status: live
order: -1
---

When an agent gets a task wrong, I want to see the conversation it had with the tools. Which server answered? Which tool did the model pick? What arguments did it send?

Switchboard sits between an agent and a Model Context Protocol (MCP) server. I can keep one endpoint in the agent's config and switch the server behind it between my laptop, a branch deployment and staging.

## Two tests for one failure

Imagine asking an agent for open issues and getting back closed ones.

1. **Test the server.** Inspect the recorded request. If the agent asked for open issues, replay those exact arguments against the fix. Save the call and an assertion about the result as a regression check.
2. **Test the choice.** Give the original task to the agent. Check which tool it calls and what arguments it supplies. A passing server test leaves this question open.

I want both results when I change a tool description. The implementation can stay exactly the same while a few words change what the model does.

[Read the evaluation guide](https://switchboard.yogan.dev/docs/features/evals) or see how I apply the same distinction to [agent skills](/projects/skillify).
