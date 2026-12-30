/**
 * A written sheet on another, for the Writing header: a title, two paragraphs of ruled lines,
 * and a cursor where the last line stops. The cursor is the accent.
 */
export function Sheet() {
  return (
    <svg
      className="art sheet"
      viewBox="0 0 121 151"
      width="121"
      height="151"
      role="img"
      aria-label="A sheet of paper with a title and two paragraphs drawn as lines, a cursor after the last one, and a second sheet behind it"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        <path d="M8.5 10.5v-8h98l14 14v126h-8" opacity=".5" />
        <path d="M.5 10.5h98l14 14v126h-112zM98.5 10.5v14h14" />
        <path
          d="M12.5 48.5h78M12.5 57.5h70M12.5 66.5h80M12.5 75.5h38M12.5 92.5h74M12.5 101.5h80M12.5 110.5h66M12.5 119.5h76M12.5 128.5h24"
          opacity=".55"
        />
        <path d="M12.5 32.5h46" stroke="var(--ink)" />
      </g>
      <path className="cur" d="M40.5 123v11" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
    </svg>
  );
}
