import { Link } from "@tanstack/react-router";
import { projectGroups } from "@repo/shared";
import type { Project } from "@repo/shared";
import { StatusPill } from "~/components/StatusPill";
import { ProjectGraph } from "./HomeArt";

import { selectedSlugs } from "./SelectedProjects";

/** Show an earlier project from each group without repeating the front-page selection. */
export function ProjectIndex({ projects: all, limit }: { projects: Project[]; limit: number }) {
  const groups = projectGroups
    .map((group) => all.filter((p) => p.group === group.id))
    .filter((projects) => projects.length > 0);
  // Trellix already has a front-page story in Latest writing.
  const featured = new Set<string>([...selectedSlugs, "trellix"]);
  const shown = groups
    .map((projects) => projects.find((project) => !featured.has(project.slug)))
    .filter((project) => project !== undefined)
    .slice(0, limit);

  return (
    <section aria-labelledby="idx-h">
      <h2 id="idx-h" className="sec-h">
        From the archive
      </h2>
      <p className="stand">
        {all.length} projects across {groups.length} collections.
      </p>
      <ProjectGraph projects={all} />
      <ul className="plist">
        {shown.map((project) => (
          <li key={project.slug}>
            <Link to="/projects/$slug" params={{ slug: project.slug }} data-kb-item>
              <b>{project.title}</b>
              <StatusPill status={project.status} label={project.statusLabel} />
              <span className="sum">{project.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/projects" className="cta">
        <span>All projects &rarr;</span>
      </Link>
    </section>
  );
}
