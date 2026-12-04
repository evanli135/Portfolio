// Isometric projection for blueprint symbols: every symbol is a small wireframe object drawn
// on the same 30° axes, so they read as one set. Units are viewBox units; z is up.
// Use the returned path strings with the Glyph classes: g-face (visible faces), g-line (edges), g-dim (hidden edges).

export type P3 = [number, number, number];

const C = Math.cos(Math.PI / 6);
const S = 0.5;

/** One 3D point to a 2D point, with the origin at (ox, oy) in the viewBox. */
export const iso = ([x, y, z]: P3, ox = 0, oy = 0): [number, number] => [ox + (x - y) * C, oy + (x + y) * S - z];

const r = (n: number) => Math.round(n * 100) / 100;

/** A polyline (or polygon with `close`) through 3D points, as an SVG path string. */
export function path3(pts: P3[], ox = 0, oy = 0, close = false): string {
  const d = pts.map((p, i) => {
    const [x, y] = iso(p, ox, oy);
    return `${i ? 'L' : 'M'}${r(x)} ${r(y)}`;
  }).join('');
  return close ? `${d}Z` : d;
}

/** A box from corner (x, y, z) with size (w along x, d along y, h up). Faces seen from the front-top. */
export function box([x, y, z]: P3, [w, d, h]: P3, ox = 0, oy = 0) {
  const p = (dx: number, dy: number, dz: number): P3 => [x + dx, y + dy, z + dz];
  return {
    top: path3([p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)], ox, oy, true),
    left: path3([p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)], ox, oy, true),
    right: path3([p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)], ox, oy, true),
    hidden: path3([p(0, d, 0), p(0, 0, 0), p(w, 0, 0)], ox, oy) + path3([p(0, 0, 0), p(0, 0, h)], ox, oy),
  };
}

/** A flat plate (zero height): just its outline, for floors, boards and layers. */
export const plate = (at: P3, w: number, d: number, ox = 0, oy = 0) =>
  path3([at, [at[0] + w, at[1], at[2]], [at[0] + w, at[1] + d, at[2]], [at[0], at[1] + d, at[2]]], ox, oy, true);
