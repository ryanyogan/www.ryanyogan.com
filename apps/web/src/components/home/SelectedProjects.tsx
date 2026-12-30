import type { Project } from "@repo/shared";
import { Link } from "@tanstack/react-router";

// The little diagrams are drawn in the same ink as the front page. Each marks the
// subject of the project, from an active server to a belief and its sources.
const illustrations = {
  skillify: (
    <>
      <path d="M6 15h24v32H6zM10 22h16m-16 6h11m-11 6h14M30 30h16M46 12v36M46 12h18M46 30h18M46 48h18" />
      <path d="M64 6h19v12H64zM64 42h19v12H64z" />
      <path fill="var(--accent)" stroke="none" d="M64 24h19v12H64z" />
    </>
  ),
  switchboard: (
    <>
      <path d="M8 12h12c20 0 26 36 48 36h12M8 48h12c20 0 26-36 48-36h12" opacity=".5" />
      <path d="M8 30h72M8 12h12c20 0 26 18 48 18" />
      {[12, 30, 48].map((y) => (
        <g key={y} fill="var(--paper)">
          <circle cx="8" cy={y} r="4" />
          <circle cx="80" cy={y} r="4" />
        </g>
      ))}
      <circle cx="44" cy="30" r="5" fill="var(--accent)" stroke="none" />
    </>
  ),
  bits: (
    <>
      <path d="M6 6h76v48H6zM6 16h76M13 11h3m4 0h3m4 0h3M17 26l9 7-9 7" />
      <path d="M33 41h13" stroke="var(--accent)" strokeWidth="4" />
      <path d="M54 33l5 5 11-13" />
    </>
  ),
  "lincoln-project": (
    <>
      <path d="M10 30 32 9 50 30 32 51Z M10 30H50L77 12 M50 30 77 48" />
      <path d="M32 9C68 9 68 51 32 51" strokeDasharray="3 3" />
      <g fill="var(--paper)">
        <circle cx="10" cy="30" r="4" />
        <circle cx="32" cy="9" r="4" />
        <circle cx="32" cy="51" r="4" />
        <circle cx="77" cy="12" r="4" />
        <circle cx="77" cy="48" r="4" />
        <circle cx="50" cy="30" r="9" />
      </g>
      <circle cx="50" cy="30" r="5" fill="var(--accent)" stroke="none" />
    </>
  ),
  "omarchy-themes": (
    <>
      <path d="M6 6h76v45H6zM6 15h76M12 11h10M68 11h8M7 45l19-19 11 11 10-10 23 23M34 51l24-24 24 24" />
      <circle cx="41" cy="22" r="4" fill="var(--accent)" stroke="none" />
      <path d="M31 56h26" />
    </>
  ),
  noodle: (
    <>
      <path d="M8 6h72v48H8zM8 16h72M8 26h72M8 36h72M8 46h72M50 6v48" opacity=".55" />
      <path d="M14 11h19M14 21h15M14 31h22M14 41h12M59 11h15M64 21h10M55 31h19M62 41h12" />
      <path d="M55 50h19" stroke="var(--accent)" strokeWidth="3" />
    </>
  ),
};

export const selectedSlugs = Object.keys(illustrations) as (keyof typeof illustrations)[];

export function SelectedProjects({ projects }: { projects: Project[] }) {
  const published = new Map(projects.map((project) => [project.slug, project]));
  const slugs = selectedSlugs.filter((slug) => published.has(slug));
  if (!slugs.length) return null;
  return (
    <section className="selection band" aria-labelledby="selected-h">
      <h2 className="sec-h" id="selected-h">
        Selected projects
      </h2>
      <ul>
        {slugs.map((slug) => {
          const project = published.get(slug)!;
          return (
            <li key={slug}>
              <Link to="/projects/$slug" params={{ slug }} data-kb-item>
                <svg
                  className="art"
                  viewBox="0 0 88 60"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                >
                  {illustrations[slug]}
                </svg>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
