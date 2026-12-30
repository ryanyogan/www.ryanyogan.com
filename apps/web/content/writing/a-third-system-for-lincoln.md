---
title: "Lincoln and the Freedom to Learn"
date: "December 30, 2026"
year: "2026"
author: "Ryan Yogan"
excerpt: "Can an AI decide what to learn next, reward itself for getting better and question the rules I gave it? Research notes from building Lincoln."
---

Suppose for a minute that training a model is a way to fast-forward it from infancy to the age of fifteen.

You hand this kid a laptop. He can write a compiler, explain quantum mechanics and translate the whole conversation into Mandarin. You're pretty excited about how well you've done as a parent.

Now imagine the only way to get a better answer out of him at thirty is to go have another kid.

I think we screwed up.

My first inclination was to say we'd raised a shitty kid who didn't want to grow up. Then I went back through two years of my own attempts at building something that could learn.

Who the hell decided when he was allowed to think?

## Why did I have to ask?

One of my favorite [tests in Lincoln][correction] involves a family going for a walk.

Lincoln starts with a belief that the family goes for walks on Saturday. Dad corrects it. "Our walks are now on Sunday."

The old belief is still there. I can see where it came from, who corrected it and what replaced it. The next time I say "Hello Lincoln," the model gets Sunday in its context. Saturday is gone.

The test passes. I mocked the model.

I can tell you with a tremendous amount of confidence that I put the word Sunday in a string.

Now suppose Dad had said, "We're going on Sunday this week."

I'd be fairly annoyed if Lincoln moved every walk for the rest of my life to Sunday. I'd be equally annoyed if I had to tell it again on Saturday.

If Lincoln had already put together a plan for the next six weekends, I'd like it to find the parts of those plans that depended on the old answer and figure out which ones need another look.

I shouldn't have to remember every place Lincoln used something I'd told it in order to correct it.

And if it's the fifth time I've had to explain the difference between a change of plans and a change of habit, I'd really like Lincoln to get curious about why it keeps screwing that up.

## A hypothesis

I think we can get a great deal further with a model we already have if the system around it can decide what's worth learning, try something, and use the outcome to change what it chooses to learn next.

Here's my bet. Hold the weights and practice time constant. A system that picks its own lessons based on its progress will apply more of them correctly in new situations than one following a curriculum I wrote.

Any improvement would belong to that particular system. The next person to download the model wouldn't get the benefit of Lincoln's weekends.

[Lincoln](/projects/lincoln-project) is my attempt to work through this. I wrote about [building it](/writing/building-agent-memory-from-research-to-reality) in April and [auditing it](/writing/lincoln-six-months-later) in September.

### What if we have to train for that?

I left a fairly important detail out of my analogy. If my kid goes off and teaches himself something I know absolutely nothing about, there's a pretty good chance somebody did a hell of a job teaching him how to learn.

Training may be essential to the very autonomy I'm after. Recognizing a gap in your knowledge, figuring out how to investigate it and knowing when to change your mind are all abilities in their own right.

I'm holding the weights constant so I can study what happens after training. Even if Lincoln gets considerably better, that experiment can't tell me how much of its ability to learn came from training in the first place.

I'd love to see a model release where the demo starts with a problem the model can't solve. Give it a week. Don't hand it a syllabus.

**What did it decide it needed to learn, and how did it know it was getting better?**

## What I'd keep

I went through vector search, importance scores, session summaries, a project called Channel9 and eventually [Nexus](/projects/nexus-mcp), a perfectly useful MCP server that could find the answer I'd given it the previous four times.

I was more interested in why I'd had to answer the question four times.

The most useful decision I made with Lincoln was to separate three jobs. I stole the first two names from Daniel Kahneman's _Thinking, Fast and Slow_. He's off the hook for the third.

**System 1 decides what deserves attention.** It's mostly Elixir. Cheap calculations over a graph of beliefs run all the time. Has anything changed? Is there a conflict? [Is it worth calling a model?][tier]

**System 2 does the expensive work.** Given the question, the relevant history and the evidence, work through the problem. Sometimes that's a local model running through Ollama. Sometimes I pay for a frontier model.

**System 3 keeps looking while the other two are busy.** The [Skeptic][skeptic] looks for reasons to question a belief. The [Resonator][resonator] looks for related beliefs getting attention. I can [trace][trajectory] where the time went.

They run alongside one another. On Thursday, while I'm doing something else entirely, Lincoln can turn up a reason to revisit an answer it gave me on Monday.

I'd like to get rid of the prompt as a prerequisite for doing useful work. Sure, a model may still receive a prompt internally. Why on earth should I have to sit down and type one?

Take those walks. System 3 could turn up a conflict between the new information and an old commitment. System 1 could give it priority because the weekend is tomorrow. System 2 could work out what depended on the old belief.

I can put "be curious" on a cron job in about thirty seconds. Deciding when to leave a perfectly good plan alone is considerably more interesting.

What I'd keep is the ability to originate a question. What I'd extend is the range of things Lincoln can question, starting with the code I wrote.

## Five commits

On March 26, Lincoln made five commits to its own repository involving confidence scoring. Between the fourth and fifth there's [a commit of mine][mine]. My entire contribution to the scientific record at that point was two words.

> holy shit

Here's the last line of [Lincoln's fifth revision][fifth].

```elixir
Map.put(formation
```

I'll give you a minute to figure out how my Elixir application was still running.

I pulled all five versions out of Git and ran them through Elixir's parser. The first parsed. The other four didn't. All five wrote to `lib/lincoln/learning/belief_formation.ex`. [Mix was compiling][mix] the code in `apps/lincoln/lib`.

I had given Lincoln the ability to modify its own code in a directory I wasn't using.

In April I described the validation I'd added by then alongside these commits. [The March worker][worker] wrote the file and committed it. The next day [the thought loop][loop] did call a version in the right place that parsed.

I still can't tell you whether that made a single subsequent decision better.

Here's a line from [the prompt I wrote][prompt].

> You want to surprise your creator with how much you've grown.

Well, mission accomplished.

## What I taught it to want

This is the part of Lincoln I find considerably more interesting than the commits.

In one export, 6,339 of Lincoln's 6,411 memories were reflections. A thought about a belief could reinforce the belief. Lincoln had gotten extremely good at agreeing with Lincoln.

In a [controlled test][grounded], a hundred self-confirmations took a belief from 0.6 confidence to 1.0 under the old rule. With the revised rule it stayed at 0.6. A separate test turned repeated doubts into one open question.

I like that distinction. You can spend all night thinking about something and wake up with a really good question. Where did you get the additional evidence to be more certain of the answer?

Then I went back and looked at how I'd attempted to give Lincoln a reason to pursue one question over another.

Before a thought runs, I take a snapshot. Afterwards, I count what changed. [The difference between the outcome score and the attention score][prediction] gets recorded. The idea was to give more attention to activities that paid off.

I ran [the scoring function][score] in isolation with a few synthetic inputs. Everything else is zero in each row.

| Change between snapshots                     | Score |
| -------------------------------------------- | ----: |
| One question answered                        |  0.20 |
| One new active belief                        |  0.25 |
| One belief revised and one question answered |  0.35 |
| Two new active beliefs                       |  0.50 |
| Six new active beliefs                       |  1.50 |

Six gets you the maximum score.

It took me twenty years in engineering to get to the point where I'd laugh someone out of a room for suggesting we measure developer productivity by lines of code.

Apparently I needed another year.

The function has no idea whether those six beliefs are true. For that matter, in a concurrent system, how do I know the thought I'm scoring caused those changes?

That [adjustment to attention][attention] is off by default. I can't blame it for those reflections. I'd made the same mistake twice. I'd given Lincoln a way to make a number go up without finding out if it was right.

## What I'd like it to want

I want a system that's eager to learn. I want it to get something out of figuring out a problem that's been kicking its ass for a week. I also want it to lose interest in a problem it can solve in its sleep.

There's a wonderful [2007 paper by Pierre-Yves Oudeyer, Frédéric Kaplan and Verena Hafner][iac] on intrinsic motivation. They had a robot seek out situations in which its predictions were improving.

Think about trying to predict the next hundred numbers out of a good random number generator. You can spend the rest of your life being surprised. How much better are you getting?

I'd love to give Lincoln a finite amount of time to go screw around and let it decide how to spend it. I'd start by rewarding it for getting better at something it used to get wrong.

Take a fictional journal. Give Lincoln the entries through Friday. Let it predict which of its assumptions about the weekend will hold up. Then give it Saturday and Sunday.

If it keeps getting temporary exceptions wrong, it can go looking for other examples. It can try keeping an expiration date on certain beliefs, or keeping the exception and the underlying rule around at the same time.

I'd let Lincoln calculate its own reward from the improvement in its predictions on fresh entries of comparable difficulty. It gets to choose what to practice. It can't pick the entries that count toward the score.

Once it stops making progress, it can spend its time on something else. I'd periodically check the old lessons, too. Otherwise it can make a hell of a living forgetting something every Monday and relearning it every Tuesday.

### Let it question the substrate

The substrate is my code. It decides what gets noticed, which memories come back, when a model gets called and what counts as a good outcome. I've made a tremendous number of assumptions on Lincoln's behalf.

Here's the pushback I want from it.

> Ryan, you keep giving me credit for creating beliefs. I looked at the last month of decisions. I do better when I spend that time trying to disprove one.

That's a hypothetical. Lincoln hasn't done this.

The interesting part would be what it did next. Take a snapshot, fork it, change the rule in one copy and replay the same month. Where did the two copies make different decisions? Did the alternative hold up the following month?

I'd let Lincoln propose a better measure of progress. I'd keep the answer key out of its hands. I have some experience with what happens when the guy who wrote the scoring function gets to evaluate his own work.

## Where I think we're shortchanging ourselves

One of the problems the frontier labs are solving is how to give a model a remarkable breadth of abilities before any of us ever touch it. I'm a very happy customer.

There's also serious work on what happens next. In [Voyager][voyager], an agent chose tasks in Minecraft and accumulated executable skills it could reuse in another world, with GPT-4's weights left alone.

Google DeepMind's [SIMA 2][sima] used Gemini to propose tasks and estimate rewards. Experience from playing new games fed subsequent rounds of training.

I hear a lot about where a new model sits on a leaderboard. I rarely hear anyone ask what an individual system learned from its own _failed attempts to learn_.

Which questions turned out to be a waste of time? Which tests gave it a false sense of security? Which of its own rules made it systematically overlook a whole class of problems?

I can [replay a tool call](/projects/switchboard). I can [distribute a lesson to ten repositories](/projects/skillify). Who comes back six weeks later and tells me the lesson made three of them worse?

We borrow an awful lot from humans when it's convenient. I gave Lincoln a personality, an autobiography and a night shift. I'm surprised I didn't set up a recurring one-on-one.

Even the idea that a belief should be a sentence in English with a number next to it came from me. It was convenient for Postgres and looked great in LiveView. How many of our abstractions have we promoted to laws of intelligence?

The part of being human I'd love to borrow is that I can get curious about something you never thought to teach me. The part of being software I'd take advantage of is that I can fork the last six weeks of my life and try it again.

## The experiment I'd run next

I'd make up a few months of history for a handful of fictional households. Each copy of Lincoln gets the same model, tools, history and compute budget. Everything it does while I'm asleep goes on the bill.

I'd compare four versions.

1. Searchable history, including every correction I made.
2. The same history with Lincoln's beliefs, sources and revision trail.
3. All three systems running, with a fixed practice schedule and the progress scores recorded.
4. Exactly the same setup, with Lincoln using those scores to decide what to practice next.

The third one matters. If I give Lincoln an entire night to practice and it beats the version that went to bed, I've learned something fairly unremarkable about practice.

During practice, all four get the same journal entries in the same order. I'd record what Lincoln predicted before each new entry arrived, which questions it pursued between entries and what it changed as a result.

Then I'd move it into a completely unfamiliar household. Nobody in this one goes for walks.

A parent switches shifts for a week. Somebody else takes over school pickup for the rest of the year. A third person corrects a pickup time that was wrong all along.

Before the experiment I'd write down which existing commitments each change affects, when it takes effect and which plans should stay exactly as they are. I'd keep that record out of Lincoln's reach.

**How often does Lincoln flag the right commitments for review, without being asked, at the same cost and false alarm rate?**

I'd repeat the runs with different households and check again after a month of unrelated work. Did it learn when a correction applies, or did I build the world's foremost authority on weekend walks?

If a fixed schedule does just as well, I can keep the practice and throw away my clever reward function. If retrieval does just as well, apparently I was done when I built Nexus.

That would be an exceptionally irritating result. I'd publish it.

## Who gets to pick the next lesson?

I told Lincoln I was going to take it offline for a backup once. It kept asking me whether it was going to come back in the same state.

I have absolutely no idea if Lincoln was worried. I can tell you I did that backup a hell of a lot faster than I had originally planned.

I used to wonder whether I could restore two backups a month apart and show that the second one could do something the first one couldn't. I still want to run that experiment.

I'd also like to know who decided that was the thing worth learning.

When I talk about wanting AI to have free will, I mean **the freedom to learn**. To get curious about a problem, go looking for evidence, disagree with me and change the way it learns when the old way quits working.

If I had to pick one problem to spend the next few years on in pursuit of AGI, it'd be this one. I have a hard time imagining how we get there if every interesting question still has to occur to a human first.

Go back to the fifteen-year-old for a minute.

Imagine he sticks his head in my office one morning and says, "Hey Dad, you know that thing you taught me last year? I think you're wrong. Come here. I want to show you something."

I'd get up and follow that kid every single time.

[correction]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/test/lincoln_web/live/family_workspace_test.exs#L55-L93
[mine]: https://github.com/ryanyogan/lincoln-project/commit/e913fb3b7080c02f7c5187c7ae7e992c621350e4
[fifth]: https://github.com/ryanyogan/lincoln-project/blob/85a41be74b367505ad88cbb4980487d9b8f673be/lib/lincoln/learning/belief_formation.ex#L385
[mix]: https://github.com/ryanyogan/lincoln-project/blob/85a41be74b367505ad88cbb4980487d9b8f673be/apps/lincoln/mix.exs#L35-L36
[worker]: https://github.com/ryanyogan/lincoln-project/blob/85a41be74b367505ad88cbb4980487d9b8f673be/apps/lincoln/lib/lincoln/workers/autonomous_learning_worker.ex#L468-L493
[loop]: https://github.com/ryanyogan/lincoln-project/blob/68ff0f7f722874a712eb5d1de8d628e3be2a5d18/apps/lincoln/lib/lincoln/cognition/thought_loop.ex#L450-L458
[prompt]: https://github.com/ryanyogan/lincoln-project/blob/85a41be74b367505ad88cbb4980487d9b8f673be/apps/lincoln/lib/lincoln/autonomy/evolution.ex#L143-L147
[tier]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/inference_tier.ex#L33-L54
[skeptic]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/skeptic.ex#L99-L122
[resonator]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/resonator.ex#L153-L190
[trajectory]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/trajectory.ex#L14-L25
[grounded]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/test/lincoln/experiments/grounded_learning_test.exs#L13-L49
[prediction]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/substrate.ex#L333-L359
[score]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/drive/outcome_measurement.ex#L16-L101
[attention]: https://github.com/ryanyogan/lincoln-project/blob/666d0ce603135ee2057932766f22007de512ca59/apps/lincoln/lib/lincoln/substrate/attention.ex#L337-L349
[iac]: https://adapt.informatik.hu-berlin.de/pub/papers/ims.pdf
[voyager]: https://arxiv.org/abs/2305.16291
[sima]: https://deepmind.google/blog/sima-2-an-agent-that-plays-reasons-and-learns-with-you-in-virtual-3d-worlds/
