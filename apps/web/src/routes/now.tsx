import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Camper, DrumKit } from "~/components/art/NowArt";
import { Prose } from "~/components/Prose";
import { loadNowHtml, nowPage, nowSections } from "~/lib/content";
import { staticOgImage } from "~/lib/og-images";
import { WEBSITE_ID, absoluteUrl, isoDateTime, pageTitle, personRef, seo } from "~/lib/seo";

const title = pageTitle("What I’m working on now");
const description =
  "What Ryan Yogan is building and learning now, from coding agents at Chromatic to personal software projects, drums and family hockey.";

// What a section gets besides its words, by the id of its heading (the heading's text in
// lower case with hyphens). A section whose heading is renamed keeps its words and loses
// its extra, so rename the pattern with it.
const extras: { match: RegExp; art?: () => ReactNode; list?: string }[] = [
  { match: /drum/, art: DrumKit },
  { match: /hockey|family/, art: Camper },
  // A list of short names sets in two columns where there is room.
  { match: /listening|music/, list: "cols" },
];

// The page is content/now.md (frontmatter: `updated`, `place`; then a paragraph for under the
// title; then one `## ` heading per section). It is prerendered, so an update is a commit; the
// same `updated` day is the <time> here and the sitemap's lastmod.
export const Route = createFileRoute("/now")({
  // Returns nothing: what a loader returns is written into the document a second time.
  loader: () => loadNowHtml(),
  head: () =>
    seo({
      title,
      description,
      path: "/now",
      image: staticOgImage("/now"),
      graph: [
        {
          "@type": "WebPage",
          "@id": absoluteUrl("/now"),
          url: absoluteUrl("/now"),
          name: title,
          description,
          dateModified: isoDateTime(nowPage.isoDate),
          author: personRef(),
          isPartOf: { "@id": WEBSITE_ID },
          inLanguage: "en",
        },
      ],
    }),
  component: NowPage,
});

function NowPage() {
  const { lede, sections } = nowSections();
  return (
    <main id="main" className="wrap now-page">
      <article>
        <header className="phead">
          <div>
            <div className="kicker">Now</div>
            <h1>What I am doing now.</h1>
            {lede && <Prose className="now-lede" html={lede} />}
            <p className="lab mt-3.5">
              Updated <time dateTime={nowPage.isoDate}>{nowPage.updated}</time> &middot;{" "}
              {nowPage.place}
            </p>
          </div>
        </header>

        {sections.map((section) => {
          const extra = extras.find(({ match }) => match.test(section.id));
          const Art = extra?.art;
          return (
            <section key={section.id} className="sect" aria-labelledby={section.id}>
              <div className="side">
                <h2
                  id={section.id}
                  className="sec-h"
                  dangerouslySetInnerHTML={{ __html: section.title }}
                />
              </div>
              <div className={Art ? "col now-sec has-art" : "col now-sec"}>
                <Prose
                  className={extra?.list ? `post ${extra.list}` : "post"}
                  html={section.html}
                />
                {Art && <Art />}
              </div>
            </section>
          );
        })}
      </article>
    </main>
  );
}
