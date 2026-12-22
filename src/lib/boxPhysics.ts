/**
 * Tiny 2D physics for a handful of rectangles (Verlet points + stick constraints,
 * separating-axis collisions). Enough for a draggable tag pile without a library.
 */
export type Point = { x: number; y: number; px: number; py: number };

export type Box = { w: number; h: number; pts: Point[] };

export type Grab = { box: Box; u: number; v: number; x: number; y: number };

const GRAVITY = 0.45; // px per step²
const AIR = 0.99;
const ITERATIONS = 16;

export function createBox(cx: number, cy: number, w: number, h: number, angle: number): Box {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
    const x = cx + (sx * w * cos) / 2 - (sy * h * sin) / 2;
    const y = cy + (sx * w * sin) / 2 + (sy * h * cos) / 2;
    return { x, y, px: x, py: y };
  });
  return { w, h, pts };
}

export function pose(box: Box) {
  const [a, b, c, d] = box.pts;
  return {
    x: (a.x + b.x + c.x + d.x) / 4,
    y: (a.y + b.y + c.y + d.y) / 4,
    angle: Math.atan2(b.y - a.y + (c.y - d.y), b.x - a.x + (c.x - d.x)),
  };
}

/** Returns a grab handle if (x, y) is inside the box. */
export function grabAt(box: Box, x: number, y: number): Grab | null {
  const c = pose(box);
  const cos = Math.cos(c.angle);
  const sin = Math.sin(c.angle);
  const u = (x - c.x) * cos + (y - c.y) * sin;
  const v = -(x - c.x) * sin + (y - c.y) * cos;
  return Math.abs(u) <= box.w / 2 && Math.abs(v) <= box.h / 2 ? { box, u: u / box.w + 0.5, v: v / box.h + 0.5, x, y } : null;
}

function stick(a: Point, b: Point, length: number) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 1;
  const k = ((d - length) / d) * 0.5;
  a.x += dx * k;
  a.y += dy * k;
  b.x -= dx * k;
  b.y -= dy * k;
}

function hold(box: Box) {
  const [a, b, c, d] = box.pts;
  const diagonal = Math.hypot(box.w, box.h);
  stick(a, b, box.w);
  stick(b, c, box.h);
  stick(c, d, box.w);
  stick(d, a, box.h);
  stick(a, c, diagonal);
  stick(b, d, diagonal);
}

/** Pulls the grabbed spot of a box to the pointer. */
function drag({ box, u, v, x, y }: Grab) {
  const weights = [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v];
  const norm = weights.reduce((s, w) => s + w * w, 0);
  const gx = box.pts.reduce((s, p, i) => s + p.x * weights[i], 0);
  const gy = box.pts.reduce((s, p, i) => s + p.y * weights[i], 0);
  box.pts.forEach((p, i) => {
    p.x += ((x - gx) * weights[i] * 0.35) / norm;
    p.y += ((y - gy) * weights[i] * 0.35) / norm;
  });
}

function collide(first: Box, second: Box) {
  let depth = Infinity;
  let nx = 0;
  let ny = 0;
  let owner = first;
  for (const box of [first, second]) {
    for (let i = 0; i < 2; i++) {
      const a = box.pts[i];
      const b = box.pts[i + 1];
      const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const ax = -(b.y - a.y) / length;
      const ay = (b.x - a.x) / length;
      let min1 = Infinity, max1 = -Infinity, min2 = Infinity, max2 = -Infinity;
      for (const p of first.pts) {
        const s = p.x * ax + p.y * ay;
        min1 = Math.min(min1, s);
        max1 = Math.max(max1, s);
      }
      for (const p of second.pts) {
        const s = p.x * ax + p.y * ay;
        min2 = Math.min(min2, s);
        max2 = Math.max(max2, s);
      }
      const overlap = Math.min(max1 - min2, max2 - min1);
      if (overlap <= 0) return;
      if (overlap < depth) {
        depth = overlap;
        nx = ax;
        ny = ay;
        owner = box;
      }
    }
  }

  const other = owner === first ? second : first;
  const from = pose(owner);
  const to = pose(other);
  if ((to.x - from.x) * nx + (to.y - from.y) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }

  // The owner's edge that faces the other box, and the other box's deepest corner.
  let e1 = owner.pts[0];
  let e2 = owner.pts[1];
  let best = -Infinity;
  for (let i = 0; i < 4; i++) {
    const a = owner.pts[i];
    const b = owner.pts[(i + 1) % 4];
    const s = (a.x + b.x) * nx + (a.y + b.y) * ny;
    if (s > best) {
      best = s;
      e1 = a;
      e2 = b;
    }
  }
  const v = other.pts.reduce((m, p) => (p.x * nx + p.y * ny < m.x * nx + m.y * ny ? p : m));

  const ex = e2.x - e1.x;
  const ey = e2.y - e1.y;
  const t = Math.min(1, Math.max(0, ((v.x - e1.x) * ex + (v.y - e1.y) * ey) / (ex * ex + ey * ey || 1)));
  const k = 0.5 / (t * t + (1 - t) * (1 - t));

  v.x += nx * depth * 0.5;
  v.y += ny * depth * 0.5;
  e1.x -= nx * depth * (1 - t) * k;
  e1.y -= ny * depth * (1 - t) * k;
  e2.x -= nx * depth * t * k;
  e2.y -= ny * depth * t * k;

  // Friction along the contact so tags rest on each other instead of skating.
  const tx = -ny;
  const ty = nx;
  const slide =
    (v.x - v.px - ((e1.x - e1.px) * (1 - t) + (e2.x - e2.px) * t)) * tx +
    (v.y - v.py - ((e1.y - e1.py) * (1 - t) + (e2.y - e2.py) * t)) * ty;
  v.px += tx * slide * 0.3;
  v.py += ty * slide * 0.3;
}

function contain(box: Box, width: number, height: number) {
  for (const p of box.pts) {
    if (p.x < 0) p.x = 0;
    if (p.x > width) p.x = width;
    if (p.y > height) {
      p.y = height;
      p.px += (p.x - p.px) * 0.4;
    }
  }
}

/** Advances one fixed step. Returns the fastest point's speed, used to put the pile to sleep. */
export function step(boxes: Box[], width: number, height: number, grab: Grab | null): number {
  for (const box of boxes) {
    for (const p of box.pts) {
      const vx = (p.x - p.px) * AIR;
      const vy = (p.y - p.py) * AIR;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + GRAVITY;
    }
  }
  for (let n = 0; n < ITERATIONS; n++) {
    if (grab) drag(grab);
    for (const box of boxes) hold(box);
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) collide(boxes[i], boxes[j]);
    for (const box of boxes) contain(box, width, height);
  }
  let speed = 0;
  for (const box of boxes) for (const p of box.pts) speed = Math.max(speed, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
  return speed;
}

/** A moving pointer knocks nearby boxes along with it. Returns true if any box was hit. */
export function push(boxes: Box[], x: number, y: number, dx: number, dy: number): boolean {
  const speed = Math.hypot(dx, dy);
  if (speed < 4) return false;
  const k = Math.min(1, 28 / speed);
  let hit = false;
  for (const box of boxes) {
    const c = pose(box);
    if (Math.hypot(c.x - x, c.y - y) > box.w * 0.6) continue;
    hit = true;
    box.pts.forEach((p, i) => {
      // Verlet: moving the previous position sets velocity. Uneven corners add spin.
      p.px = p.x - dx * k * (i % 2 ? 0.55 : 0.4);
      p.py = p.y - (dy * k * 0.45 - speed * k * 0.35);
    });
  }
  return hit;
}
