/** Line drawings for Work, in the same hand as components/home/HomeArt.tsx. */

export function AgentLoop() {
  return (
    <svg
      className="art loop"
      viewBox="0 0 300 250"
      width="300"
      height="250"
      role="img"
      aria-label="Schematic of an agent loop: model, tool call, result, context, and back to the model, with memory feeding the context"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="140" cy="125" r="78" />
        <path d="M193.4 63.1L195.2 69.8L188.4 68.1M201.9 178.5L195.2 180.2L196.9 173.5M86.5 186.9L84.8 180.2L91.5 181.9M78.1 71.5L84.8 69.8L83.1 76.5" />
      </g>
      <g fill="var(--paper)" stroke="currentColor" strokeWidth="1">
        <rect x="135" y="42" width="10" height="10" />
        <rect x="213" y="120" width="10" height="10" />
        <rect x="135" y="198" width="10" height="10" />
        <rect x="57" y="120" width="10" height="10" />
      </g>
      {/* Memory feeding the context: the one use of the accent. */}
      <g fill="none" stroke="var(--accent)" strokeWidth="1.5">
        <path d="M124 113h32M124 120h32M124 127h32" />
        <path d="M70 125h46" strokeDasharray="4 4" />
      </g>
      <text x="140" y="32" textAnchor="middle">
        model
      </text>
      <text x="232" y="129">
        tool call
      </text>
      <text x="140" y="226" textAnchor="middle">
        result
      </text>
      <text x="48" y="129" textAnchor="end">
        context
      </text>
      <text x="140" y="148" textAnchor="middle">
        memory
      </text>
    </svg>
  );
}

/**
 * An org chart for the Work header: one node, three under it, eleven under those (the eleven
 * squads). Drawn at its own size, one unit to the pixel. The node at the top is the accent.
 */
export function OrgTree() {
  const leaves = Array.from({ length: 11 }, (_, i) => 15.5 + i * 16);
  return (
    <svg
      className="art org"
      viewBox="0 0 190 88"
      width="190"
      height="88"
      role="img"
      aria-label="A small org chart: one node at the top, three under it, and eleven along the bottom"
    >
      <path
        d="M95.5 12.5v28M39.5 40.5v-12h112v12M39.5 48.5v16M15.5 76.5v-12h48v12M31.5 64.5v12M47.5 64.5v12M95.5 48.5v28M79.5 76.5v-12h32v12M151.5 48.5v16M127.5 76.5v-12h48v12M143.5 64.5v12M159.5 64.5v12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".7"
      />
      <g fill="var(--paper)" stroke="currentColor" strokeWidth="1">
        <circle cx="39.5" cy="44.5" r="4" />
        <circle cx="95.5" cy="44.5" r="4" />
        <circle cx="151.5" cy="44.5" r="4" />
        {leaves.map((x) => (
          <circle key={x} cx={x} cy="80.5" r="4" />
        ))}
      </g>
      <circle className="me" cx="95.5" cy="8.5" r="4.5" fill="var(--accent)" />
    </svg>
  );
}
