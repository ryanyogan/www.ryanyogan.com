import { createFileRoute, Link } from "@tanstack/react-router";
import { Sheet } from "~/components/art/Sheet";
import { ViewCount, useViewCounts } from "~/components/ViewCount";
import { writingPosts } from "~/lib/content";
import type { WritingPost } from "~/lib/content";
import { collectionNode, pageTitle, seo } from "~/lib/seo";
import { staticOgImage } from "~/lib/og-images";

const title = pageTitle("Writing on AI agents and engineering");
const description =
  "Ryan Yogan writes about building coding agents, testing memory in Lincoln, working with Remix and Elixir, and building software teams.";

export const Route = createFileRoute("/writing/")({
  head: () =>
    seo({
      title,
      description,
      path: "/writing",
      image: staticOgImage("/writing"),
      graph: [
        collectionNode({
          name: title,
          description,
          path: "/writing",
          items: writingPosts.map((post) => ({ name: post.title, path: `/writing/${post.slug}` })),
        }),
      ],
    }),
  component: WritingPage,
});

/** Posts bucketed by year, newest year first; posts keep their newest-first order. */
const years = [...new Set(writingPosts.map((post) => post.year))]
  .sort((a, b) => Number(b) - Number(a))
  .map((year) => ({ year, posts: writingPosts.filter((post) => post.year === year) }));

function monthDay(post: WritingPost): string {
  return new Date(`${post.isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function WritingPage() {
  // One request for the whole list, after hydration; it counts nothing.
  const counts = useViewCounts();
  return (
    <main id="main" className="wrap">
      <header className="phead">
        <div>
          <div className="kicker">Writing</div>
          <h1 id="wr-h">Build logs, one retraction, and what I learned running teams.</h1>
          <p className="lede">
            I write about the bugs I get stuck on, the experiments that change my mind and the
            people I’ve built software with.
          </p>
          <p className="lab wr-count">
            {writingPosts.length} posts &middot; <a href="/rss.xml">RSS</a>
          </p>
        </div>
        <Sheet />
      </header>

      {years.map(({ year, posts }) => (
        <section key={year} aria-labelledby={`y-${year}`} className="sect wr-year">
          <div className="side">
            <h2 id={`y-${year}`} className="sec-h">
              {year}
            </h2>
          </div>
          <ol className="col wlist">
            {posts.map((post) => (
              <li key={post.slug}>
                <time dateTime={post.isoDate}>{monthDay(post)}</time>
                <h3>
                  <Link to="/writing/$slug" params={{ slug: post.slug }} data-kb-item>
                    {post.title}
                  </Link>
                </h3>
                <ViewCount views={counts[post.slug]} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
