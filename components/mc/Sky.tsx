// Sun + drifting pixel clouds. Purely decorative, non-interactive.

function Cloud({ w = 8 }: { w?: number }) {
  // A blocky cloud made of white squares.
  const cells = [
    [1, 0],
    [2, 0],
    [3, 0],
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 1],
    [5, 1],
    [2, 2],
    [3, 2],
    [4, 2],
  ];
  return (
    <svg
      viewBox="0 0 6 3"
      width={w * 14}
      height={w * 7}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill="#ffffff" />
      ))}
    </svg>
  );
}

export default function Sky() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Sun */}
      <div className="absolute right-[8%] top-[8%] h-16 w-16 bg-[#fff2a8] shadow-[0_0_0_6px_#ffe86b,0_0_60px_20px_rgba(255,232,107,0.5)]" />

      {/* Clouds on staggered drift timings */}
      <div
        className="absolute top-[12%] opacity-90"
        style={{ animation: "drift 60s linear infinite" }}
      >
        <Cloud w={9} />
      </div>
      <div
        className="absolute top-[26%] opacity-80"
        style={{ animation: "drift 90s linear infinite", animationDelay: "-30s" }}
      >
        <Cloud w={6} />
      </div>
      <div
        className="absolute top-[40%] opacity-85"
        style={{ animation: "drift 75s linear infinite", animationDelay: "-55s" }}
      >
        <Cloud w={7} />
      </div>
      <div
        className="absolute top-[6%] opacity-70"
        style={{ animation: "drift 110s linear infinite", animationDelay: "-80s" }}
      >
        <Cloud w={5} />
      </div>
    </div>
  );
}
