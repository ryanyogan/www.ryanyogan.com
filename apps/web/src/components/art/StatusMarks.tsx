import { projectGroups } from "@repo/shared";
import type { Project, ProjectStatus } from "@repo/shared";

type Mark = "filled" | "open" | "dashed";

const markOf: Record<ProjectStatus, Mark> = {
  live: "filled",
  running: "open",
  prototype: "open",
  retired: "dashed",
  private: "dashed",
};

const key: { mark: Mark; label: string }[] = [
  { mark: "filled", label: "live" },
  { mark: "open", label: "running or prototype" },
  { mark: "dashed", label: "private or retired" },
];

function Dot({ cx, cy, mark, accent }: { cx: number; cy: number; mark: Mark; accent?: boolean }) {
  if (mark === "filled")
    return (
      <circle
        cx={cx}
        cy={cy}
        r="5"
        fill={accent ? "var(--accent)" : "currentColor"}
        stroke="none"
      />
    );
  return (
    <circle
      cx={cx}
      cy={cy}
      r="5"
      fill="none"
      stroke="currentColor"
      strokeDasharray={mark === "dashed" ? "2 2.5" : undefined}
    />
  );
}

/** The status key: one mark per project, one line per group, drawn from the loader data. */
export function StatusMarks({ projects }: { projects: Project[] }) {
  const lines = projectGroups
    .map((group) => projects.filter((p) => p.group === group.id).map((p) => markOf[p.status]))
    .filter((line) => line.length > 0);
  if (lines.length === 0) return null;

  const count = (mark: Mark) => lines.flat().filter((m) => m === mark).length;
  const widest = Math.max(...lines.map((line) => line.length));
  const keyX = Math.max(112, 12 + widest * 22 + 20);
  const height = Math.max(lines.length, key.length + 1) * 26 + 6;
  let accentUsed = false;

  return (
    <svg
      className="art marks"
      viewBox={`0 0 ${keyX + 160} ${height}`}
      role="img"
      aria-label={`${lines.flat().length} marks in ${lines.length} groups, one per project: ${count("filled")} filled for live, ${count("open")} open for running or prototype, ${count("dashed")} dashed for private or retired`}
    >
      {lines.map((line, row) =>
        line.map((mark, i) => {
          const accent = mark === "filled" && !accentUsed;
          if (accent) accentUsed = true;
          return (
            <Dot
              key={`${row}-${i}`}
              cx={12 + i * 22}
              cy={14 + row * 26}
              mark={mark}
              accent={accent}
            />
          );
        }),
      )}
      {key.map((entry, i) => (
        <g key={entry.mark}>
          <Dot cx={keyX} cy={40 + i * 26} mark={entry.mark} />
          <text x={keyX + 14} y={44 + i * 26}>
            {entry.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
