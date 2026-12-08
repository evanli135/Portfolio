import { box, iso, path3, plate, type P3 } from './iso';
import type { DisplayId } from '../../skills-data';

// The Skills tab's SYMBOLS: one small isometric scene per group, plus the solids every tool icon (tools.tsx) is built from.
// Callers translate the origin to the scene's ground center; every solid first lays down a --bg silhouette (sk-bg) so nearer parts hide farther ones.

const K = Math.cos(Math.PI / 6);
const rd = (n: number) => Math.round(n * 100) / 100;
type Plane = 'xy' | 'xz' | 'yz';

/** Points around a circle of radius r centered at c, in one axis plane, from angle t0 to t1. */
function arc3([x, y, z]: P3, r: number, plane: Plane, t0: number, t1: number, n = 24): P3[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    const a = r * Math.cos(t), b = r * Math.sin(t);
    return plane === 'xy' ? [x + a, y + b, z] : plane === 'xz' ? [x + a, y, z + b] : [x, y + a, z + b];
  });
}

/** A polyline (or closed polygon) through 3D points. */
export function Line({ pts, c = 'g-line', close }: { pts: P3[]; c?: string; close?: boolean }) {
  return <path d={path3(pts, 0, 0, close)} className={c} />;
}

/** A flat outline on the ground or a shelf: floors, sheets, layers. */
export function Plate({ at, w, d, c = 'g-face top' }: { at: P3; w: number; d: number; c?: string }) {
  return <path d={plate(at, w, d)} className={c} />;
}

/** A circle lying in one axis plane. */
export function Ring({ c, r, plane = 'xy', cls = 'g-line' }: { c: P3; r: number; plane?: Plane; cls?: string }) {
  return <path d={path3(arc3(c, r, plane, 0, 2 * Math.PI, 32), 0, 0, true)} className={cls} />;
}

/** A solid box: two lit sides and a brighter top. `acc` makes it the scene's accent part. */
export function Block({ at, s, acc }: { at: P3; s: P3; acc?: boolean }) {
  const b = box(at, s);
  const c = acc ? 'g-face acc' : 'g-face';
  return (
    <g>
      <path d={b.left + b.right + b.top} className="sk-bg" />
      <path d={b.left} className={c} />
      <path d={b.right} className={c} />
      <path d={b.top} className={`${c} top`} />
    </g>
  );
}

/** A wireframe box: hidden edges dashed, then whatever sits inside, then the visible edges over it. */
export function Frame({ at, s, children }: { at: P3; s: P3; children?: React.ReactNode }) {
  const b = box(at, s);
  return (
    <g>
      <path d={b.hidden} className="g-dim" />
      {children}
      <path d={b.left + b.right + b.top} className="g-line" />
    </g>
  );
}

/** An upright cylinder standing on c. */
export function Cyl({ c, r, h, acc }: { c: P3; r: number; h: number; acc?: boolean }) {
  const [x, y] = iso(c);
  const t = rd(y - h), rx = rd(r * K * Math.SQRT2), ry = rd(r * Math.SQRT1_2);
  const L = rd(x - rx), R = rd(x + rx), cls = acc ? 'g-face acc' : 'g-face';
  const side = `M${L} ${t}V${rd(y)}A${rx} ${ry} 0 0 0 ${R} ${rd(y)}V${t}A${rx} ${ry} 0 0 1 ${L} ${t}Z`;
  return (
    <g>
      <path d={side} className="sk-bg" />
      <ellipse cx={rd(x)} cy={t} rx={rx} ry={ry} className="sk-bg" />
      <path d={`M${L} ${rd(y)}A${rx} ${ry} 0 0 1 ${R} ${rd(y)}`} className="g-dim" />
      <path d={side} className={cls} />
      <ellipse cx={rd(x)} cy={t} rx={rx} ry={ry} className={`${cls} top`} />
    </g>
  );
}

/** A tube lying along x from x0 (far) to x1 (near): silhouette lines at -45° and 135° around its axis. */
export function Tube({ x0, x1, y, z, r, acc }: { x0: number; x1: number; y: number; z: number; r: number; acc?: boolean }) {
  const q = (x: number): P3 => [x, y, z];
  const a = -Math.PI / 4, b = (3 * Math.PI) / 4;
  const body = [...arc3(q(x1), r, 'yz', a, b, 12), ...arc3(q(x0), r, 'yz', b, a, 12)];
  const cls = acc ? 'g-face acc' : 'g-face';
  return (
    <g>
      <Line pts={body} c="sk-bg" close />
      <Line pts={arc3(q(x0), r, 'yz', b, a + 2 * Math.PI, 12)} c="g-dim" />
      <Line pts={body} c={cls} close />
      <Ring c={q(x1)} r={r} plane="yz" cls="sk-bg" />
      <Ring c={q(x1)} r={r} plane="yz" cls={`${cls} top`} />
    </g>
  );
}

/** A small node on a horizontal surface. */
export function Dot({ p, r = 1, acc }: { p: P3; r?: number; acc?: boolean }) {
  const [x, y] = iso(p);
  return <ellipse cx={rd(x)} cy={rd(y)} rx={rd(r * K * Math.SQRT2)} ry={rd(r * Math.SQRT1_2)} className={acc ? 'sk-af' : 'g-fill'} />;
}

/* ---------- Scene-only parts. ---------- */

/** A point on a hanging line from a to b at t, sagging by `sag` at the middle. */
const hang = (a: P3, b: P3, t: number, sag: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * 4 * t * (1 - t)];

/** A smooth SVG path through screen points (Catmull-Rom as cubic Béziers), so curves never show their segments. */
function smooth(pts: [number, number][]) {
  let d = `M${rd(pts[0][0])} ${rd(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${rd(c1[0])} ${rd(c1[1])} ${rd(c2[0])} ${rd(c2[1])} ${rd(p2[0])} ${rd(p2[1])}`;
  }
  return d;
}
const cable = (a: P3, b: P3, sag: number, dz = 0) => smooth(Array.from({ length: 9 }, (_, i) => { const p = hang(a, b, i / 8, sag); return iso([p[0], p[1], p[2] + dz]); }));

/** A fiber-optic cable slung from a to b: a dark body that hides what's behind, a glowing sheath, two bright strands, and a pulse of light. */
function Fiber({ a, b, sag = 3, delay = 0 }: { a: P3; b: P3; sag?: number; delay?: number }) {
  const d = cable(a, b, sag);
  return (
    <g className="sk-fiber">
      <path d={d} className="fb-body" />
      <path d={d} className="fb-sheath" />
      <path d={cable(a, b, sag, 0.55)} className="fb-strand" />
      <path d={cable(a, b, sag, -0.55)} className="fb-strand" />
      <path d={d} className="fb-pulse" pathLength={100} style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

/* ---------- Group scenes, drawn around their ground center. ---------- */

/** Agent Harness: the agent core on a guard disc, three tool blocks on its ring. */
function Harness() {
  const at = (deg: number): P3 => [20 * Math.cos((deg * Math.PI) / 180), 20 * Math.sin((deg * Math.PI) / 180), 2];
  const tool = (deg: number) => { const [x, y] = at(deg); return <Block key={deg} at={[x - 3, y - 3, 2]} s={[6, 6, 5]} />; };
  return (
    <g>
      <Cyl c={[0, 0, 0]} r={30} h={2} />
      <Ring c={[0, 0, 2]} r={20} cls="g-dim" />
      {[255, 15, 135].map((d) => <Line key={d} pts={[[0, 0, 2], at(d)]} c="g-dim" />)}
      {tool(255)}
      <Block at={[-6, -6, 2]} s={[12, 12, 14]} acc />
      {tool(135)}
      {tool(15)}
    </g>
  );
}

/** Operating Systems: a kernel slab; on it a tower of stack frames, the live one lit, and a sandbox cage with a jailed
 *  process inside, a syscall fiber between them. Placed so nothing overlaps on screen. */
function Os() {
  return (
    <g>
      <Block at={[-32, -24, 0]} s={[60, 46, 2]} />
      {[0, 6, 12, 18].map((z) => <Block key={z} at={[-26, -18, 2 + z]} s={[14, 14, 4]} acc={z === 18} />)}
      <Block at={[-22, 8, 2]} s={[6, 6, 3]} />
      <Block at={[-13, 12, 2]} s={[6, 6, 3]} />
      <Fiber a={[-12, -8, 9]} b={[10, -4, 5]} sag={2} delay={-0.6} />
      <Plate at={[10, -12, 2]} w={14} d={14} c="g-dim" />
      <Frame at={[10, -12, 2]} s={[14, 14, 12]}><Block at={[14, -8, 2]} s={[6, 6, 6]} acc /></Frame>
    </g>
  );
}

/** Databases/Networks: a host and a database on their own floors, joined by a tunnel. */
function Net() {
  return (
    <g>
      <Plate at={[-34, -9, 0]} w={18} d={18} c="g-dim" />
      <Plate at={[16, -9, 0]} w={18} d={18} c="g-dim" />
      <Block at={[-30, -5, 0]} s={[10, 10, 10]} />
      <Tube x0={-20} x1={20} y={0} z={5} r={3} acc />
      <Cyl c={[25, 0, 0]} r={5.5} h={11} />
    </g>
  );
}

/** AI Security: a model caged in its sandbox on a slab, a guard wall in front, and a probe stopped at the wall. */
function Sec() {
  return (
    <g>
      <Block at={[-28, -22, 0]} s={[50, 44, 2]} />
      <Plate at={[-16, -14, 2]} w={22} d={22} c="g-dim" />
      <Frame at={[-16, -14, 2]} s={[22, 22, 18]}><Block at={[-10, -8, 2]} s={[10, 10, 10]} acc /></Frame>
      <Block at={[12, -18, 2]} s={[3, 36, 9]} />
      <Line pts={[[40, 4, 10], [15, 4, 7]]} c="g-acc" />
      <Dot p={[15, 4, 7]} r={1.4} acc />
    </g>
  );
}

const SHEET: P3 = [30, 22, 1.5];
/** Programming Languages: source, IR and binary sheets, each compiled down onto the next. */
function Lang() {
  const bits = [0, 1].flatMap((row) => [0, 1, 2, 3, 4, 5].map((i) => <Plate key={`${row}${i}`} at={[-6 + i * 4, -6 + row * 4.5, 1.5]} w={2.5} d={2.5} c={i === 2 && row === 0 ? 'g-face acc' : 'g-line'} />));
  const ir = [-7, -2, 3, 8].map((y) => <Line key={y} pts={[[-12, y, 10.5], [y === -2 ? 6 : y === 8 ? 0 : 10, y, 10.5]]} c="g-dim" />);
  const src = [[-7, -18, -6], [-3, -14, -3], [1, -14, 2], [5, -18, -9], [9, -14, -6]].map(([y, a, b]) => <Line key={y} pts={[[a, y, 19.5], [b, y, 19.5]]} />);
  return (
    <g>
      <Block at={[-9, -11, 0]} s={SHEET} />
      {bits}
      <Block at={[-15, -11, 9]} s={SHEET} />
      {ir}
      <Block at={[-21, -11, 18]} s={SHEET} />
      {src}
    </g>
  );
}

// Each scene's ground center in the 140x100 view and its scale, fitted from its measured bounds so all fill the frame alike.
const SCENES: Record<DisplayId, [() => React.ReactElement, number, number, number]> = {
  lang: [Lang, 70, 66.3, 1.67], harness: [Harness, 69.9, 51.5, 1.52], os: [Os, 71.1, 62.7, 1.21],
  net: [Net, 69.9, 54.5, 1.5], sec: [Sec, 73.6, 59, 1.38],
};
const LABELS: Record<DisplayId, string> = {
  harness: 'An agent core on a guard disc with three tool blocks',
  os: 'A kernel slab with a tower of stack frames and a process jailed in a sandbox cage',
  net: 'A host and a database joined by a tunnel',
  sec: 'A model caged in a sandbox behind a guard wall, a probe stopped at the wall',
  lang: 'Source, IR and binary sheets stacked, each compiling to the one below',
};

/** A skill group's graphic. */
export function SkillDisplay({ id }: { id: DisplayId }) {
  const [Scene, x, y, k] = SCENES[id];
  return (
    <svg className="glyph sk-art" viewBox="0 0 140 100" role="img" aria-label={LABELS[id]}>
      <g transform={`translate(${x} ${y}) scale(${k})`}><Scene /></g>
    </svg>
  );
}
