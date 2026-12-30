---
title: "Hockey House"
summary: "Live NHL scores, game replays and a model that picks a winner before puck drop."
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

I can tell you exactly why the Sharks lost a hockey game about five minutes after it's over. I wanted to see how well a model could do five minutes before it started.

## Put it on the record

Before puck drop, the model picks a winner, gives a probability and explains its pick. That answer stays put. When the game ends, the final score decides whether it was right.

On the [picks page](https://hockey.yogan.dev/picks) you can see how it did this week and all season. I like looking at the games where it gave a team a 65% chance or better. How often did those teams actually win?

The [prediction code](https://github.com/ryanyogan/yogan-hockey-2026/blob/main/apps/web/agents/prediction.ts) checks the shape of the answer, retries once and has a fallback model. A daily cap bounds the number of calls.

## One game, one feed

If ten of us are watching the same game, we only need to ask ESPN for the score once. A Durable Object per game polls while someone is watching and pushes updates to everyone connected. After the final horn, D1 stores the plays so the same page can replay the game.

Looking for ice time in Chicago? That's [Yogan Hockey](/projects/yogan-hockey).
