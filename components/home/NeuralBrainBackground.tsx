const nodes = [
  [250, 185],
  [360, 140],
  [460, 195],
  [570, 140],
  [680, 190],
  [205, 305],
  [330, 270],
  [460, 325],
  [590, 270],
  [720, 305],
  [265, 435],
  [390, 395],
  [530, 395],
  [660, 435],
  [460, 500],
] as const;

const edges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [0, 6],
  [1, 6],
  [2, 6],
  [2, 7],
  [2, 8],
  [3, 8],
  [4, 8],
  [4, 9],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [5, 10],
  [6, 10],
  [6, 11],
  [7, 11],
  [7, 12],
  [7, 14],
  [8, 12],
  [8, 13],
  [9, 13],
  [10, 11],
  [11, 14],
  [12, 14],
  [12, 13],
] as const;

// Electric pulses: each travels a path of connected neurons, then the
// destination neuron flares as the signal arrives. Paths are short
// chains through the edge list so activity reads as propagation, not sparkle.
const pulsePaths = [
  [0, 6, 7, 11, 14],
  [4, 8, 7, 6, 1],
  [0, 1, 2, 3, 4],
  [10, 11, 14, 12, 13],
  [5, 0, 6, 2, 8],
  [9, 8, 12, 7, 6],
  [2, 7, 14, 11, 10],
  [3, 8, 9, 13, 12],
] as const;

// Branching pulses (signal splitting at a junction): a main pulse forks
// partway along its path, so a second, shorter pulse peels off to another
// neuron. Branch delays are offset half a cycle from their parent paths.
const branchSpecs = [
  { path: [7, 12, 13], delay: 0.85 },
  { path: [6, 10, 5], delay: 4.4 },
] as const;

export function NeuralBrainBackground({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 920 660"
      className={className}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      <path
        className="brain-orbit"
        d="M118 470 C250 610 670 610 802 470"
      />
      <path
        className="brain-orbit"
        d="M150 180 C300 40 620 40 770 180"
      />
      <path
        className="brain-outline"
        d="M460 92 C392 34 286 54 236 126 C151 146 104 236 136 316 C96 392 146 486 236 506 C276 582 392 602 460 546 C528 602 644 582 684 506 C774 486 824 392 784 316 C816 236 769 146 684 126 C634 54 528 34 460 92 Z"
      />
      <path
        className="brain-centre"
        d="M460 92 C438 170 482 245 460 330 C438 415 482 475 460 546"
      />
      {edges.map(([from, to]) => (
        <line
          key={from + "-" + to}
          className="neural-synapse"
          x1={nodes[from][0]}
          y1={nodes[from][1]}
          x2={nodes[to][0]}
          y2={nodes[to][1]}
        />
      ))}
      {pulsePaths.map((path, pathIndex) => {
        const points = path
          .map((nodeIndex) => nodes[nodeIndex][0] + "," + nodes[nodeIndex][1])
          .join(" ");
        return (
          <g key={"pulse-" + pathIndex}>
            <polyline
              points={points}
              pathLength={100}
              className="neural-pulse-trail"
              style={{ animationDelay: (pathIndex * 1.7).toFixed(1) + "s" }}
            />
            <polyline
              points={points}
              pathLength={100}
              className="neural-pulse-head"
              style={{ animationDelay: (pathIndex * 1.7).toFixed(1) + "s" }}
            />
          </g>
        );
      })}
      {nodes.map(([cx, cy], index) => (
        <g key={cx + "-" + cy}>
          <circle
            className="neural-node"
            cx={cx}
            cy={cy}
            r={index === 7 ? 13 : index % 3 === 0 ? 9 : 7}
            style={{ animationDelay: (index * 0.32).toFixed(2) + "s" }}
          />
          <circle className="neural-node-core" cx={cx} cy={cy} r="2.4" />
        </g>
      ))}
      {pulsePaths.map((path, pathIndex) => {
        const dest = path[path.length - 1];
        const [cx, cy] = nodes[dest];
        return (
          <circle
            key={"flare-" + pathIndex}
            className="neural-flare"
            cx={cx}
            cy={cy}
            r="16"
            style={{ animationDelay: (pathIndex * 1.7 + 4.2).toFixed(1) + "s" }}
          />
        );
      })}
      {branchSpecs.map((branch, branchIndex) => {
        const branchPoints = branch.path
          .map((nodeIndex) => nodes[nodeIndex][0] + "," + nodes[nodeIndex][1])
          .join(" ");
        const dest = branch.path[branch.path.length - 1];
        const [cx, cy] = nodes[dest];
        return [
          <g key={"branch-" + branchIndex}>
            <polyline
              points={branchPoints}
              pathLength={100}
              className="neural-pulse-trail"
              style={{ animationDelay: branch.delay.toFixed(1) + "s" }}
            />
            <polyline
              points={branchPoints}
              pathLength={100}
              className="neural-pulse-head"
              style={{ animationDelay: branch.delay.toFixed(1) + "s" }}
            />
          </g>,
          <circle
            key={"branch-flare-" + branchIndex}
            className="neural-flare"
            cx={cx}
            cy={cy}
            r="16"
            style={{ animationDelay: (branch.delay + 4.2).toFixed(1) + "s" }}
          />,
        ];
      })}
    </svg>
  );
}
