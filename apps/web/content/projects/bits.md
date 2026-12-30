---
title: "bits"
summary: "Learn AI engineering by trying a prompt, then testing the result."
tagline: "Short, free AI engineering lessons. Practice with a live model, build a small agent on Cloudflare and learn how to test its behavior."
tech:
  - Remix 3
  - TypeScript
  - Cloudflare Workers
  - D1
github: "https://github.com/ryanyogan/bits"
live: "https://bits.yogan.dev"
year: "2026"
group: shipped
status: live
order: -1
---

I like having a terminal open when I'm learning something. On bits, you get to try an idea while the question is still in front of you.

## Try it, then grade it

In a prompt exercise you write to a model and get feedback against the lesson's criteria. You can change a sentence, try again and see what it did.

The next question is how much to trust the feedback. In [Evals that matter](https://bits.yogan.dev/courses/evals-that-matter), you compare a grader's decisions with examples labeled by a person. Look at a disagreement and you have something specific to fix in the rubric.

## Build an agent

[Klippy](https://github.com/ryanyogan/klippy) is the reference project. Start with [your first Worker](https://bits.yogan.dev/courses/your-first-worker), give a model tools and build an agent loop. Each lesson has its own Git tag. If your version breaks halfway through, you can compare it with the working code for that exact step.
