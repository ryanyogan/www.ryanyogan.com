import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { contactEmail, projectGroups } from "@repo/shared";
import type { ProjectStatus } from "@repo/shared";
import { StatusMarks } from "~/components/art/StatusMarks";
import { StatusPill } from "~/components/StatusPill";
import { PROJECT_PAGE_CACHE, fetchProjects } from "~/lib/projects.functions";
import { collectionNode, pageTitle, seo } from "~/lib/seo";
import { staticOgImage } from "~/lib/og-images";

const title = pageTitle("Projects in AI, developer tools and Linux");
const description =
  "Explore Ryan Yogan’s projects in coding agents, MCP, agent memory and the Omarchy desktop. Read how each one works and find live demos and source code.";

export const Route = createFileRoute("/projects/")({
  // loaderData is missing when the loader failed (a 500): the page then has no item list.
  head: ({ loaderData }) =>
    seo({
      title,
      description,
      path: "/projects",
      image: staticOgImage("/projects"),
      graph: [
        collectionNode({
          name: title,
          description,
          path: "/projects",
          items: (loaderData ?? []).map((project) => ({
            name: project.title,
            path: `/projects/${project.slug}`,
          })),
        }),
      ],
    }),
  loader: () => fetchProjects(),
  headers: () => ({ "Cache-Control": PROJECT_PAGE_CACHE }),
  component: ProjectsPage,
});

type Filter = "all" | "running" | "prototype";

const filters: { id: Filter; label: string; statuses: ProjectStatus[] | null }[] = [
  { id: "all", label: "All", statuses: null },
  { id: "running", label: "Running or live", statuses: ["running", "live"] },
  { id: "prototype", label: "Prototype", statuses: ["prototype"] },
];

function ProjectsPage() {
  const all = Route.useLoaderData();
  const total = all.length;
  const [filter, setFilter] = useState<Filter>("all");
  const statuses = filters.find((f) => f.id === filter)?.statuses ?? null;

  const groups = projectGroups
    .map((info) => ({
      info,
      projects: all.filter(
        (p) => p.group === info.id && (!statuses || statuses.includes(p.status)),
      ),
    }))
    .filter((g) => g.projects.length > 0);
  const shown = groups.reduce((n, g) => n + g.projects.length, 0);

  return (
    <main id="main" className="wrap">
      <section className="phead" aria-labelledby="proj-h">
        <div>
          <div className="kicker">Projects &middot; Field notes</div>
          <h1 id="proj-h">What I’ve been building.</h1>
          <p className="lede">
            Tools I use at my desk, software for my family and a few experiments that changed how I
            think about AI. Each project has notes on how it works and what you can try.
          </p>
          <div role="group" aria-label="Filter projects by status" className="pick">
            <span>Show</span>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
            <span role="status">
              Showing {shown} of {total}
            </span>
          </div>
        </div>
        <StatusMarks projects={all} />
      </section>

      {groups.map(({ info, projects }) => (
        <section
          key={info.id}
          id={info.id}
          aria-labelledby={`${info.id}-h`}
          className="sect scroll-mt-6"
        >
          <div className="side">
            <h2 id={`${info.id}-h`} className="sec-h">
              {info.title}
            </h2>
            <p className="stand">{info.blurb}</p>
          </div>
          <ul className="col plist">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link to="/projects/$slug" params={{ slug: project.slug }} data-kb-item>
                  <b>{project.title}</b>
                  <StatusPill status={project.status} label={project.statusLabel} />
                  <span className="sum">{project.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="sect" aria-labelledby="proj-open-h">
        <div className="side">
          <p className="sec-h">If one of these is close to what you need</p>
        </div>
        <div className="col">
          <h2 id="proj-open-h" className="h-xl">
            I&rsquo;d be glad to hear about it.
          </h2>
          <p className="after">
            I’m especially interested in debugging the gap between a passing test and a useful
            coding agent.{" "}
            <Link to="/work" hash="work-open" className="link">
              What I’m interested in &rarr;
            </Link>
          </p>
          <p>
            <a className="mail" href={`mailto:${contactEmail}`}>
              <span>{contactEmail}</span>
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
