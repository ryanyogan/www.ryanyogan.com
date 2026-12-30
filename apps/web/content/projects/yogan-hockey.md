---
title: "Yogan Hockey"
summary: "Find a rink, a coach or a few more skaters to split the cost of ice in Chicago."
tagline: "I built Yogan Hockey for Chicago hockey families. Find a rink near you, explore training options and share the cost of ice time."
tech:
  - Remix 3
  - TypeScript
  - Cloudflare Workers
  - D1
live: "https://yogan.hockey"
year: "2026"
group: shipped
status: live
order: -2
---

The expensive part of getting a little extra ice time for your kid is that they tend to rent you the whole rink.

I'm a hockey dad and a coach in Chicago. I built [Yogan Hockey](https://yogan.hockey) to make it easier for families to get on the ice together.

## Finding ice

The [rink directory](https://yogan.hockey/rinks) covers 50 rinks in and around Chicago. You can search by town, ZIP code or program. If you're just getting started, I wrote up [what a day at Camp Yogan looks like](https://yogan.hockey/experience).

## Six spots and twenty skaters

Say you've booked an hour of ice for $300. You need at least six skaters to make it work. Post the time on [Shared Ice](https://yogan.hockey/pods) and a parent can see right away that it'll cost at most $50. Get ten skaters and it's $30 apiece. Goalies skate free.

My favorite test puts twenty skaters up against a session with six spots. They all try to join at the same time.

If I check for an open spot in one query and claim it in another, several families can get the good news about that last spot. In D1 the availability check and the insert happen in the same SQL statement. Six get in. Fourteen go on the waitlist.

If you came here for NHL scores and predictions, that's [Hockey House](/projects/hockey-house).
