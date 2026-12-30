import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "~/components/home/Hero";
import { OffTheClock } from "~/components/home/OffTheClock";
import { OpenTo } from "~/components/home/OpenTo";
import { SelectedProjects } from "~/components/home/SelectedProjects";
import { ProjectIndex } from "~/components/home/ProjectIndex";
import { LatestWriting } from "~/components/home/WritingList";
import { PROJECT_PAGE_CACHE, fetchProjects } from "~/lib/projects.functions";
import { SITE_DESCRIPTION, SITE_TITLE, personNode, seo, websiteNode } from "~/lib/seo";
import { staticOgImage } from "~/lib/og-images";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      path: "/",
      image: staticOgImage("/"),
      graph: [websiteNode(), personNode()],
    }),
  loader: () => fetchProjects(),
  headers: () => ({ "Cache-Control": PROJECT_PAGE_CACHE }),
  component: HomePage,
});

/** Rows in the writing and archive columns. */
const HOME_ROWS = 3;

function HomePage() {
  const projects = Route.useLoaderData();
  return (
    <main id="main" className="wrap home">
      <Hero />
      <SelectedProjects projects={projects} />
      <div className="cols3 band">
        <LatestWriting limit={HOME_ROWS} />
        <ProjectIndex projects={projects} limit={HOME_ROWS} />
        <OffTheClock />
      </div>
      <OpenTo />
    </main>
  );
}
