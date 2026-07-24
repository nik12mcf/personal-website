// A blocky oak tree drawn as a pixel grid. Two leaf greens for a bit of depth.

const L = "#4e8f2c"; // leaf light
const D = "#3c7322"; // leaf dark
const T = "#6b4a2c"; // trunk
const t = "#553a22"; // trunk shadow

// 11 wide x 14 tall. " " = transparent.
const MAP = [
  "   LLLLL   ",
  "  LLDLDLL  ",
  " LLLLLLLLL ",
  " LDLLLLLDL ",
  "LLLLLLLLLLL",
  "LLDLLLLLDLL",
  "LLLLLLLLLLL",
  " LLDLLLDLL ",
  "  LLLLLLL  ",
  "    TtT    ",
  "    TtT    ",
  "    TtT    ",
  "    TtT    ",
  "   TTttT   ",
];

const COLORS: Record<string, string> = { L, D, T, t };

export default function PixelTree({
  width = 180,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  const cols = MAP[0].length;
  const rows = MAP.length;
  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      width={width}
      height={(width / cols) * rows}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden
    >
      {MAP.flatMap((row, y) =>
        row.split("").map((ch, x) =>
          ch === " " ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={COLORS[ch]}
            />
          ),
        ),
      )}
    </svg>
  );
}
