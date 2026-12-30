---
title: "Trellix"
summary: "My Remix 3 tribute to Ryan Florence's Trellix series, with a little inspiration from Fizzy."
tagline: "I built a kanban board in Remix 3 as a tribute to Ryan Florence's Trellix series. For fun, I tried to make it look like Fizzy by 37signals."
tech:
  - Remix 3
  - Hono
  - Cloudflare Workers
  - D1
  - R2
github: "https://github.com/ryanyogan/remix-3-test/tree/remix-ui-primitives"
live: "https://trellix.yogan.dev"
year: "2026"
group: shipped
status: live
order: -1
---

Ryan Florence built a Trello clone in his [Trellix series](https://www.youtube.com/playlist?list=PLXoynULbYuED9b2k5LS44v9TQjfXifwNu). I wanted to see what that project would look like in Remix 3, with the colored columns, cards and drag targets I liked in [Fizzy](https://www.fizzy.do/).

I use the board for my own work. The home feed tells me what I added, changed and finished each day. I can press `J` to jump between boards, filter a column or open a card without losing my place.

## A fast board on a slow connection

Ryan ended his series with [Optimistic Drag and Drop](https://www.youtube.com/watch?v=5URvdoWOawQ). Here's my favorite test. Create a card and drag it straight into the next column. The screen shows both changes immediately. A queue for that card makes sure the create finishes before the move goes to the server. Other cards can save in parallel.

## Two ways in

Remix actions serve the browser. A separate Hono Worker serves API clients. They authenticate requests independently and import the same operations for validation and writes. A board view loads card summaries first and fetches details when I open a card.

The board requires sign-in. The [API guide](https://trellix.yogan.dev/api) is public.

I wrote about building it with coding agents in [Weirdly, I'm back to Remix](/writing/back-to-remix).
