import { Link, createFileRoute } from "@tanstack/react-router";
import { contactEmail, type WorkRole } from "@repo/shared";
import type { ReactNode } from "react";
import { AgentLoop, OrgTree } from "~/components/art/WorkArt";
import { PERSON_BIO, WEBSITE_ID, absoluteUrl, pageTitle, personNode, seo } from "~/lib/seo";
import { staticOgImage } from "~/lib/og-images";

// Vite supplies only the fields rendered here. The longer notes stay out of public bundles.
declare const __WORK_TIMELINE__: {
  label: string;
  roles: Pick<WorkRole, "company" | "title" | "dates" | "summary">[];
}[];

const title = pageTitle("AI systems and engineering experience");
const description =
  "Ryan Yogan builds AI systems at Chromatic. Read about his work on coding agents, growing the UI team at Procore and co-founding an AI startup.";

export const Route = createFileRoute("/work")({
  head: () =>
    seo({
      title,
      description,
      path: "/work",
      image: staticOgImage("/work"),
      type: "profile",
      meta: [
        { property: "profile:first_name", content: "Ryan" },
        { property: "profile:last_name", content: "Yogan" },
      ],
      graph: [
        {
          "@type": "ProfilePage",
          "@id": absoluteUrl("/work"),
          url: absoluteUrl("/work"),
          name: title,
          description,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: personNode(),
        },
      ],
    }),
  component: WorkPage,
});

const chapters = [
  { id: "work-lead", title: "How I lead" },
  { id: "work-scale", title: "What I've scaled" },
  { id: "work-now", title: "What I'm building now" },
  { id: "work-open", title: "What I'm open to" },
  { id: "work-timeline", title: "Timeline" },
] as const;

/** Each quote is the owner's own, from the brief. Headings are plain labels for them. */
const principles: { heading: string; quote: string }[] = [
  {
    heading: "I say so when I'm wrong",
    quote: "The most important thing I ever did as a manager was publicly admit when I was wrong.",
  },
  {
    heading: "The team owns its process",
    quote: "Teams that own their process outperform teams that inherit it.",
  },
  {
    heading: "The team comes before the product",
    quote: "The team you build is more important than the product you build.",
  },
  {
    heading: "I hire for how people think with others",
    quote:
      "The best engineers I've ever worked with weren't the ones who could solve the hardest algorithm problems. They were the ones who could explain their thinking, listen to feedback, and make everyone around them better.",
  },
];

const scale: { from?: string; value: string; label: string }[] = [
  { from: "8", value: "65+", label: "UI engineers at Procore, across 11 squads" },
  { from: "150", value: "2,300", label: "employees at Procore over that stretch, through an IPO" },
  { value: "700+", label: "interviews conducted" },
  { value: "50+", label: "hires made" },
  { value: "900+", label: "instances moved to serverless at Sonian, cutting costs 40%+" },
  { value: "8", label: "people on the team I built and led as co-founder and CTO" },
];

const workExamples = [
  {
    title: "Tool use at Chromatic",
    body: "I build MCP servers and evaluations for coding agents. A server can return a perfectly valid response to the wrong question. I care about whether the agent picked the right tool, passed the right arguments and finished the task.",
  },
  {
    title: "Agent memory",
    body: "When I audited Lincoln, 98.9% of its memories were reflections it had written itself. Each repetition made a belief look better supported. I changed the update rule so a reflection couldn’t raise confidence, then published the correction.",
    slug: "lincoln-project",
    link: "How Lincoln works",
  },
  {
    title: "Coding from the terminal",
    body: "I built a coding agent twice to understand where to put the controls. In Pneuma’s plan mode, the model never receives the tools that can edit files. The harness enforces the boundary.",
    slug: "pneuma",
    link: "Inside Pneuma",
  },
];

function WorkPage() {
  return (
    <main id="main" className="wrap">
      <section className="phead" aria-labelledby="work-h">
        <div>
          <div className="kicker">Work &middot; Twenty years in</div>
          <h1 id="work-h">What I work on.</h1>
          <p className="lede">
            I’m a Senior Staff Engineer at Chromatic. I build AI systems for developers. Before
            that, I grew the UI team at Procore through its IPO and co-founded a company that used
            AI to automate purchase orders for construction teams.
          </p>
        </div>
        <OrgTree />
      </section>

      <Chapter
        index={2}
        note="The question I keep coming back to is how to tell when an agent got the job done."
      >
        <div className="now">
          <ol className="arc">
            {workExamples.map((example) => (
              <li key={example.title}>
                <h3 className="h-m">{example.title}</h3>
                <p>
                  {example.body}{" "}
                  {example.slug && (
                    <Link to="/projects/$slug" params={{ slug: example.slug }} className="link">
                      {example.link}
                    </Link>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <AgentLoop />
        </div>
        <p className="after">
          <Link to="/projects" className="cta">
            <span>More projects &rarr;</span>
          </Link>
        </p>
      </Chapter>

      <Chapter index={0} note="These are the things I try to get right when I run a team.">
        <ol className="prin">
          {principles.map((p) => (
            <li key={p.heading}>
              <h3 className="h-m">{p.heading}</h3>
              <blockquote>
                <p>&ldquo;{p.quote}&rdquo;</p>
              </blockquote>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter index={1}>
        <dl className="figs">
          {scale.map((s) => (
            <div key={s.label}>
              <dt>
                {s.from && (
                  <>
                    {s.from}
                    <i aria-hidden="true">&rarr;</i>
                    <span className="sr-only"> to </span>
                  </>
                )}
                {s.value}
              </dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </Chapter>

      <Chapter index={3}>
        <p>
          I’m interested in hands-on engineering work on coding agents, the tools they use and the
          tests that tell us when they’ve gone wrong. I like working directly with the people who
          hit those failures, then shipping the fix with the team.
        </p>
        <p className="after">If that sounds familiar, tell me what you’re building.</p>
        <p>
          <a className="mail" href={`mailto:${contactEmail}`}>
            <span>{contactEmail}</span>
          </a>
        </p>
      </Chapter>

      <Chapter index={4}>
        {__WORK_TIMELINE__.map((section) => (
          <div key={section.label} className="tl">
            <h3>{section.label}</h3>
            <ol>
              {section.roles.map((role) => (
                <li key={`${role.company}-${role.dates}`}>
                  <span className="d">{role.dates}</span>
                  <span className="c">
                    {role.company}
                    <span>{role.title}</span>
                  </span>
                  {role.summary && <span className="s">{role.summary}</span>}
                </li>
              ))}
            </ol>
          </div>
        ))}
        {/* In the third person on purpose: a sentence a search engine can quote as it stands. */}
        <p className="after" data-testid="bio">
          {PERSON_BIO}
        </p>
      </Chapter>
    </main>
  );
}

function Chapter({ index, note, children }: { index: number; note?: string; children: ReactNode }) {
  const c = chapters[index];
  if (!c) return null;
  const headingId = `${c.id}-h`;
  return (
    <section id={c.id} aria-labelledby={headingId} className="sect scroll-mt-6">
      <div className="side">
        <h2 id={headingId} className="sec-h">
          {c.title}
        </h2>
        {note && <p className="stand">{note}</p>}
      </div>
      <div className="col">{children}</div>
    </section>
  );
}
