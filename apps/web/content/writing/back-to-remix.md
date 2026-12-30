---
title: "Weirdly, I'm back to Remix"
date: "December 30, 2026"
year: "2026"
author: "Ryan Yogan"
excerpt: "I got burned going from Remix 2 to 3. So naturally I built another app with it. A few thoughts on coding agents, abstractions and life without React."
---

In February, I wrote [a post about how I managed to over-engineer the hell out of this site](/writing/over-engineered-portfolio). In it, I had this to say about TanStack Start.

> Feels like the natural evolution of what Remix was trying to be

So anyway, I'm back to Remix.

I got bitten going from Remix 2 to 3. I was perfectly happy using TanStack Start. I'm still perfectly happy using TanStack Start. You're reading this on a TanStack Start app.

I got curious.

If you want to know how that typically works out for me, the repo is called [remix-3-test](https://github.com/ryanyogan/remix-3-test/tree/remix-ui-primitives). It has two Cloudflare Workers, a database, file uploads, a rich text editor and a REST API.

It's a test.

If you've been around Remix for a while, [Trellix](/projects/trellix) probably sounds familiar. Ryan Florence did a whole [series on building a Trello clone with Remix](https://www.youtube.com/playlist?list=PLXoynULbYuED9b2k5LS44v9TQjfXifwNu) called Trellix. Mine is a little tribute to Ryan's series.

I thought it'd be fun to try it with Remix 3 and see if I could make it look like [Fizzy](https://www.fizzy.do/) from 37signals.

The last video in Ryan's series is [Optimistic Drag and Drop](https://www.youtube.com/watch?v=5URvdoWOawQ). Try creating a card on a slow connection and immediately dragging it into another column. Congratulations, you've moved something that doesn't exist yet.

I have [a queue for that](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/boards/public/board-model.ts#L201-L208).

## Where the hell is React?

Here's what's funny. If you opened up one of my components and glanced at it, you'd probably assume it was React. It's TypeScript. There's JSX all over the place. Even my `tsconfig.json` says `"jsx": "react-jsx"`.

The very next line says `"jsxImportSource": "remix/component"`.

Do you know what I use to keep track of whether or not I'm in the middle of submitting a form?

```ts
let busy = false;
```

In [the component that manages API tokens](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/public/api-tokens.tsx#L9-L26), I set `busy` to `true` when you submit the form and call `handle.update()`. When the request finishes, I set it back to `false`.

The component runs once to set things up and returns a function that renders the UI. That function closes over `busy`. I've apparently come full circle and gotten excited about closures.

I've spent a decent chunk of my career working with React. I could have written this with `useState` in roughly the amount of time it took me to type this sentence. So why am I writing a blog post about a boolean?

## Abstractions are for humans

I've had a ridiculous amount of success building Trellix with coding agents. I'm still trying to figure out how much of that is Remix and how much of it is me getting out of my own way.

Take the React ecosystem. Do we use React Hook Form here? Is this a server action? Are we using TanStack Query? Which query do we invalidate when this thing saves?

I like TanStack Query. I also really like being able to skip that entire conversation.

At some point I started thinking, "How many times am I going to have to write essentially the same form in Trellix? I should probably abstract some of this away."

Then it dawned on me.

**I'm not typing it the first time.**

Here's the Revoke button on the account page, minus a couple of CSS classes.

```tsx
<form
  method="post"
  action={routes.dashboard.tokens.revoke.href({ tokenId: token.id })}
  mix={on("submit", send)}
>
  <button disabled={busy}>Revoke</button>
</form>
```

An agent can follow `revoke` to the [route definition](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/routes.ts#L19-L22) and the [controller](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/tokens/controller.tsx#L15-L26). The browser already knows how to submit a form. The JavaScript lets me do it in the background and reload the frame.

The first pass at this had a button you clicked to load your tokens. I had an endpoint to get them, a function to call it and some state to keep track of whether I'd gotten them yet.

Or, and stick with me here, I could just load the list when I render the account page.

[I deleted the endpoint.](https://github.com/ryanyogan/remix-3-test/commit/cbab97eeb76a672f28080444c604946175875227)

Here's the part I like working through with an agent. Turn off JavaScript and create a token. Show me the secret so I can copy it. Go back to the account page. I should see the name I gave the token. I should never see the secret again.

If you redirect me back to the account page after both Create and Revoke, congratulations, you've built an API token generator that won't tell me what my API token is.

Create renders the account page with the secret that one time. Revoke redirects. The [test](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/tokens/controller.test.ts#L19-L46) hands the Remix router a `Request`, reads the HTML out of the `Response` and checks exactly that.

That's the kind of conversation I want to have with an agent. I can give it the behavior, it can run the test, and I can read the diff without having to remember how I decided we were going to handle server state three side projects ago.

Now, I'm well aware of the irony of writing "abstractions are for humans" in a post about how much I like a framework.

What I keep coming back to is the cost of being wrong about what two things have in common. If I'd taught my agent that all successful form submissions redirect, it could have very efficiently reproduced my bug all over the application.

I'll take a little duplication while I figure that out. My agent seems to be handling the monotony of typing `method="post"` remarkably well.

## A few other things I really like

**Frames.** The feed on the [Trellix dashboard](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/pages.tsx#L28-L38) is a named `Frame`. I can stream the rest of the page while it's loading. Pick a different board and I can [target that frame](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/app/actions/dashboard/public/activity.tsx#L10-L21), update the URL and keep your scroll position.

**The build.** This is how I run the web server locally.

```sh
node --watch --import remix/node-tsx server.ts
```

Remix loads the TypeScript and JSX directly in Node. I [build the editor](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/apps/web/package.json#L5-L17) separately, and Cloudflare packages the Workers. The amount of time I've spent thinking about the build while working on the app has been pretty close to zero.

**A Markdown file.** This might be my favorite feature of the entire framework, which I'm sure is exactly what the Remix team was hoping for.

`node_modules/remix/INDEX.md`

The docs for the version of Remix I installed are sitting right there in the package. I [tell my agents](https://github.com/ryanyogan/remix-3-test/blob/75f7dc506544e13a7710d30f401f4982b10c4333/.agents/skills/remix/SKILL.md#L8-L15) to start there, find the guide for what they're working on and read the relevant API docs.

Think about how much code is floating around the internet showing you how to build a Remix app with React. Now imagine asking a coding agent to build a Remix app.

I can give it the answer to "Which Remix are we talking about?" with a file path. I'd love to see more libraries do this.

## So here I am again

I went back and read that sentence I wrote in February. I still think TanStack Start is pretty much what I wanted Remix to be when I was building React apps.

It never occurred to me that taking React and all the baggage I'd accumulated building React apps out of the equation would be the thing that brought me back to Remix.

It feels good to tinker with something this far removed from React. I can build something simple that does what I need it to do and get on with my day.

Or spend another three hours fiddling with the drag and drop on my personal kanban board. Whatever.

I think, for the first time ever, Remix makes sense to me.

We'll see what happens when they release 4.
