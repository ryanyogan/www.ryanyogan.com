---
title: "Yogan Hockey"
summary: "Live NHL scores, game replays and a model that has to pick a winner before puck drop"
tagline: "I built a scoreboard for my hockey family. Now we get to keep score on the model, too."
tech:
  - TypeScript
  - TanStack Start
  - Durable Objects
  - D1
  - Workers AI
github: "https://github.com/ryanyogan/yogan-hockey-2026"
live: "https://hockey.yogan.dev"
year: "2026"
featured: true
group: for-people-i-know
status: live
order: 1
---

Before puck drop, a model picks the winner, gives a probability and explains its pick. Once the game ends, the final score decides whether it was right. The season record is on [the dashboard](https://hockey.yogan.dev).

## One game, one feed

If ten of us are watching the same game, we only need to ask ESPN for the score once. A Durable Object per game polls while someone is watching and pushes updates to everyone connected. After the final horn, D1 stores the plays so the same page can replay the game.

The [prediction code](https://github.com/ryanyogan/yogan-hockey-2026/blob/main/apps/web/agents/prediction.ts) checks the shape of the answer, retries once and has a fallback model. A daily cap bounds the number of calls.

## The original LiveView app

I built the [first version](https://github.com/ryanyogan/yogan_hockey) in Elixir to follow the NHL and my brother Andrew's season in Germany's DEL2. It ran on one small Fly.io machine.

### Three GenServers

The supervision tree has three polling processes. LiveScoresServer polls live scores every 30 seconds. TeamsServer polls teams and standings every five minutes. YoganStatsServer polls Andrew's stats every five minutes and backs off on failure. Each one owns a single concern, crashes on its own, and is restarted by its supervisor.

The NHL data comes from ESPN's public endpoints.

### ETS instead of Redis

Each GenServer writes what it fetched into ETS (Erlang Term Storage), and Phoenix PubSub pushes the change to every connected LiveView. Reads happen in-process, with no network hop and no external cache. For one node that is enough.

The original is still at [yogan-hockey.fly.dev](https://yogan-hockey.fly.dev), on one shared-CPU Fly.io machine with 512 MB of memory.
