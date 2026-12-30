---
title: "Noodle"
summary: "A family budget where the model picks the tool and code does the math."
tagline: "Noodle keeps our family budget in sync on the web and iPhone. Ask a question in plain English and check the figures behind the answer."
tech:
  - TanStack Start
  - Cloudflare Workers
  - D1
  - Drizzle
  - Workers AI
github: "https://github.com/ryanyogan/noodle"
live: "https://noodle.yogan.dev"
year: "2026"
group: for-people-i-know
status: live
order: 2
---

In our family of four, we make a plan for the month. A week later, standing in a grocery store, the question is a lot smaller. How much do we have left for groceries?

## Who gets to do the math?

In Noodle, the language model can pick a tool. The budget code computes the answer, and the app shows the figures alongside the explanation. The same inputs have to produce the same total every time. I can test that part without calling a model.

I wrote down [the decision behind Ask](https://github.com/ryanyogan/noodle/blob/main/docs/adr/0012-workers-ai-through-ai-gateway-for-ask.md).

## A person gets the last word

If the app is unsure how to categorize a purchase, it goes to review. Here's a more interesting case. Say I deliberately put a purchase back in the review queue. The background job that retries uncertain transactions has to leave that one alone. Otherwise the next retry silently undoes my decision.

The app requires sign-in. The [documentation](https://noodle.yogan.dev/docs) and source are public.
