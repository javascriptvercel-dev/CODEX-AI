// A Christmas tree drawn as a constellation: stars joined by thin lines.
// Purely decorative; the lines draw in once on load, then ornaments twinkle.
const N = {
  A: [150, 52],
  R1: [184, 108],
  R1n: [166, 108],
  R2: [208, 172],
  R2n: [186, 172],
  R3: [238, 244],
  TR: [178, 244],
  TRB: [178, 286],
  L1: [116, 108],
  L1n: [134, 108],
  L2: [92, 172],
  L2n: [114, 172],
  L3: [62, 244],
  TL: [122, 244],
  TLB: [122, 286],
  M1: [150, 132],
  M2: [150, 200],
};

const EDGES = [
  // outline
  ["A", "R1"], ["R1", "R1n"], ["R1n", "R2"], ["R2", "R2n"], ["R2n", "R3"],
  ["R3", "TR"], ["TR", "TRB"], ["TRB", "TLB"], ["TLB", "TL"], ["TL", "L3"],
  ["L3", "L2n"], ["L2n", "L2"], ["L2", "L1n"], ["L1n", "L1"], ["L1", "A"],
  // inner structure
  ["A", "M1"], ["M1", "R1n"], ["M1", "L1n"], ["M1", "R2n"], ["M1", "L2n"],
  ["M1", "M2"], ["M2", "R2n"], ["M2", "L2n"], ["M2", "TR"], ["M2", "TL"],
  ["R1n", "L1n"], ["R2n", "L2n"], ["TR", "TL"],
];

const ORNAMENTS = {
  M1: "red",
  R2: "gold",
  L2: "green",
  M2: "red",
  L3: "gold",
  R3: "green",
};

const SCATTER = {
  A: [0, -22],
  R1: [32, -18],
  R1n: [20, -28],
  R2: [36, 4],
  R2n: [24, 10],
  R3: [34, 24],
  TR: [20, 22],
  TRB: [26, 18],
  TLB: [-26, 18],
  TL: [-20, 22],
  L3: [-34, 24],
  L2n: [-24, 10],
  L2: [-36, 4],
  L1n: [-20, -28],
  L1: [-32, -18],
  M1: [12, -32],
  M2: [-12, 30],
};

const SNOWFLAKES = [
  [42, 34, 0.8, 0],
  [253, 58, 0.7, 1.3],
  [31, 136, 0.9, 2.6],
  [270, 163, 0.75, 0.6],
  [45, 225, 0.65, 3.1],
  [260, 260, 0.85, 1.8],
];

function starPath(cx, cy, outer, inner) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

export default function ConstellationTree({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 310"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="tree-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--orn-gold)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--orn-gold)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tree-shooting-trail">
          <stop offset="0%" stopColor="var(--orn-gold)" stopOpacity="0" />
          <stop offset="100%" stopColor="white" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <ellipse
        cx="150"
        cy="170"
        rx="140"
        ry="150"
        fill="url(#tree-halo)"
        className="tree-halo"
      />
      {SNOWFLAKES.map(([x, y, opacity, delay], i) => (
        <text
          key={i}
          x={x}
          y={y}
          className="tree-snowflake"
          style={{ "--snow-opacity": opacity, "--snow-delay": `${delay}s` }}
        >
          ❄
        </text>
      ))}
      <g className="tree-constellation">
        <g>
          {EDGES.map(([a, b], i) => (
            <line
              key={`${a}-${b}`}
              x1={N[a][0]}
              y1={N[a][1]}
              x2={N[b][0]}
              y2={N[b][1]}
              pathLength="1"
              className="tree-line"
              style={{ "--i": i }}
            />
          ))}
        </g>
        <g>
          {Object.keys(N)
            .filter((k) => !ORNAMENTS[k] && k !== "A")
            .map((k, i) => (
              <circle
                key={k}
                cx={N[k][0]}
                cy={N[k][1]}
                r="2"
                className="tree-node"
                style={{
                  "--i": i,
                  "--scatter-x": `${SCATTER[k][0]}px`,
                  "--scatter-y": `${SCATTER[k][1]}px`,
                }}
              />
            ))}
        </g>
        <g>
          {Object.entries(ORNAMENTS).map(([k, tone], i) => (
            <circle
              key={k}
              cx={N[k][0]}
              cy={N[k][1]}
              r="6"
              className={`tree-orn tree-orn-${tone}`}
              style={{
                "--i": i,
                "--scatter-x": `${SCATTER[k][0]}px`,
                "--scatter-y": `${SCATTER[k][1]}px`,
              }}
            />
          ))}
        </g>
        <path
          d={starPath(N.A[0], 36, 15, 6.4)}
          className="tree-star"
          style={{
            "--scatter-x": `${SCATTER.A[0]}px`,
            "--scatter-y": `${SCATTER.A[1]}px`,
          }}
        />
      </g>
      <g className="tree-shooting-stars">
        <g
          className="tree-shooting-star"
          transform="translate(22 66)"
          style={{ "--shooting-delay": "0.5s" }}
        >
          <path d="M0 0L42 21" />
          <circle cx="42" cy="21" r="1.6" />
        </g>
        <g
          className="tree-shooting-star"
          transform="translate(206 112)"
          style={{ "--shooting-delay": "3.4s" }}
        >
          <path d="M0 0L36 18" />
          <circle cx="36" cy="18" r="1.5" />
        </g>
      </g>
    </svg>
  );
}
