---
title: "Lincoln"
summary: "An experiment in agent memory that taught me how easily a system can fool itself"
tagline: "I built an agent that revises its beliefs as it learns. Six months in, I found it was counting its own reflections as new evidence."
tech:
  - Elixir
  - OTP
  - Phoenix LiveView
  - PostgreSQL
  - pgvector
github: "https://github.com/ryanyogan/lincoln-project"
year: "2026"
featured: true
group: agents-memory
status: running
statusLabel: "Running locally"
order: 1
---

Lincoln runs continuously on Elixir and OTP. Even when nobody is chatting with it, it can revisit an observation, weigh the evidence and change its mind. I can trace each revision back to its source.

## The Architecture

**Beliefs, not memories.** Every piece of knowledge has confidence (0.0-1.0), entrenchment (resistance to revision), source type (observation, inference, testimony, training), and status tracking. Every revision keeps its provenance and history. Revision is AGM-inspired: a heuristic that scores evidence and protects entrenched beliefs, not a demonstration of the formal AGM postulates.

**Three-tier inference, attention-gated.** Most ticks are free. Level 0 is local Elixir computation over the belief graph, with no model call. Level 1 is a local model through Ollama. Level 2 is Claude. The tier is determined by the attention score, making 24/7 operation economically viable.

**Kahneman taken literally.** System 1 is local Elixir computation (fast, automatic, not an LLM). System 2 is LLM inference (slow, deliberate, costs money, only invoked when attention escalates). System 3 is the Skeptic and Resonator running as parallel background processes.

**Thoughts as supervised OTP processes.** Each thought is a spawned, supervised, addressable, killable, observable process with its own lifecycle. Thoughts can be interrupted, spawn child thoughts, fail and be supervised. The BEAM makes this a native primitive rather than something bolted on; it is not unreproducible elsewhere. See [the six-month follow-up](/writing/lincoln-six-months-later) for what changed.

**Attention parameters as policy.** Two Lincoln instances with different parameters focus on different things from the same input stream. That is a policy difference. I have not shown that it amounts to personality.

**Memory and MCP.** Memory lives in PostgreSQL with pgvector. Lincoln is both an MCP server and an MCP client.

## The Audit

Six months in I audited my own claims. 98.9% of Lincoln's memories were self-reflections: the system was agreeing with itself and counting it as evidence. I rebuilt the feedback loop so reflection no longer moves confidence, and published the retraction in [Lincoln, Six Months Later](/writing/lincoln-six-months-later).

> Rehearsal is not corroboration. If a system can raise its own confidence, it will.

## Self-Modification, Off by Default

Lincoln has access to its own source files and can analyze its implementation, generate candidate changes, and commit them to git after passing validation (format, lint, compilation, behavioral tests). This is opt-in and off by default. Passing those checks establishes that the code compiles and the tests pass. It does not establish that cognition improved.

I went back through the first five commits and [wrote about what actually ran, what broke and why I keep coming back to System 3](/writing/a-third-system-for-lincoln).

## Status

A research system. It runs locally as three supervised processes.

## Prior Art

The closest related work is Sophia (Sun, Hong, Zhang, December 2025). The key architectural difference: Sophia wraps an LLM stack and adds cognitive layers on top. Lincoln tries to be the cognitive process itself. Sophia's thoughts are nested LLM calls. Lincoln's thoughts are supervised OTP processes with lifecycles, interruption, and real concurrency.
