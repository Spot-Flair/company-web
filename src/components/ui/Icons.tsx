type P = { size?: number };

/** Draws a bitmap ("#" = filled) as crisp SVG squares, matching the pixel-style icon set. */
export function Pixel({ map, size }: { map: string[]; size: number }) {
  const w = map[0].length;
  const h = map.length;
  const d = map.flatMap((row, y) => [...row].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg width={size} height={(size * h) / w} viewBox={`0 0 ${w} ${h}`} fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Smooth line arrows: vector strokes stay sharp at any size and screen density. */
function Arrow({ d, size }: { d: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const ArrowUpRight = ({ size = 14 }: P) => <Arrow d="M6 18 18 6M8 6h10v10" size={size} />;
export const ArrowLeft = ({ size = 14 }: P) => <Arrow d="M20 12H4m7-7-7 7 7 7" size={size} />;
export const ArrowRight = ({ size = 14 }: P) => <Arrow d="M4 12h16m-7-7 7 7-7 7" size={size} />;
export const ArrowDown = ({ size = 14 }: P) => <Arrow d="M12 4v16m-7-7 7 7 7-7" size={size} />;
export const ArrowUp = ({ size = 14 }: P) => <Arrow d="M12 20V4m-7 7 7-7 7 7" size={size} />;

export const Plus = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const Check = ({ size = 12 }: P) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="m1.5 6.5 3 3 6-7" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);
