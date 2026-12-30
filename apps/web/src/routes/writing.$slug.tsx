import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { loadPostHtml, postHtml, writingPosts } from "~/lib/content";
import { Prose } from "~/components/Prose";
import { PostViews } from "~/components/ViewCount";
import {
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbNode,
  isoDateTime,
  pageTitle,
  personRef,
  seo,
  imageUrl,
} from "~/lib/seo";
import { staticOgImage } from "~/lib/og-images";

export const Route = createFileRoute("/writing/$slug")({
  component: WritingDetail,
  // Waits for the body and returns nothing: what a loader returns is written into the
  // document a second time, for hydration. The component reads the body with postHtml().
  loader: async ({ params }) => {
    if ((await loadPostHtml(params.slug)) === undefined) throw notFound();
  },
  head: ({ params }) => {
    // The loader throws notFound() for an unknown slug, and head still runs.
    const post = writingPosts.find((p) => p.slug === params.slug);
    if (!post) return {};
    const path = `/writing/${post.slug}`;
    const published = isoDateTime(post.isoDate);
    const image = staticOgImage(path);
    return seo({
      title: pageTitle(post.title),
      ogTitle: post.title,
      author: post.author,
      description: post.excerpt,
      path,
      image,
      type: "article",
      meta: [
        // ogp.me: article:author is a profile URL, not a name.
        { property: "article:author", content: absoluteUrl("/work") },
        { property: "article:published_time", content: published },
      ],
      graph: [
        {
          "@type": "BlogPosting",
          "@id": `${absoluteUrl(path)}#post`,
          headline: post.title,
          description: post.excerpt,
          url: absoluteUrl(path),
          // Posts record one date; there is no modification date to state.
          datePublished: published,
          image: imageUrl(image.path),
          author: personRef(),
          mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
          isPartOf: { "@id": WEBSITE_ID },
          inLanguage: "en",
        },
        breadcrumbNode([
          { name: "Writing", path: "/writing" },
          { name: post.title, path },
        ]),
      ],
    });
  },
});

function WritingDetail() {
  const { slug } = Route.useParams();
  // writingPosts is newest first. The loader has already answered 404 for an unknown slug.
  const at = writingPosts.findIndex((p) => p.slug === slug);
  const post = writingPosts[at];
  const newer = at > 0 ? writingPosts[at - 1] : undefined;
  const older = at >= 0 && at < writingPosts.length - 1 ? writingPosts[at + 1] : undefined;

  return (
    <main id="main" className="wrap">
      <article className="story">
        <header className="phead post-head">
          <div>
            <div className="kicker crumbs">
              <Link to="/writing">Writing</Link>
            </div>
            <h1>{post.title}</h1>
            <p className="lede">{post.excerpt}</p>
            <p className="lab post-meta">
              <time dateTime={post.isoDate}>{post.date}</time>{" "}
              <span>
                <span className="dot">&middot;</span> {post.minutes} min read
              </span>{" "}
              <span>
                <span className="dot">&middot;</span> {post.author}
              </span>
              <PostViews slug={slug} />
            </p>
          </div>
        </header>

        <div className="post-body">
          <Prose className="col post" html={postHtml(slug)} />
        </div>
      </article>

      <nav aria-label="More writing" className="story post-end">
        <div>
          <div className="post-nav">
            {newer && (
              <Link to="/writing/$slug" params={{ slug: newer.slug }}>
                <span>Newer</span>
                {newer.title}
              </Link>
            )}
            {older && (
              <Link to="/writing/$slug" params={{ slug: older.slug }} className="older">
                <span>Older</span>
                {older.title}
              </Link>
            )}
          </div>
          <p className="post-all">
            <Link to="/writing" className="cta">
              <span>All writing</span>
            </Link>
          </p>
        </div>
      </nav>
    </main>
  );
}
