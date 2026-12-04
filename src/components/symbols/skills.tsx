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

/** Operating Systems: a tower of stack frames, the live one lit, beside a sandbox wall. */
function Os() {
  return (
    <g>
      <Plate at={[-28, -20, 0]} w={46} d={36} c="g-dim" />
      <Block at={[10, -18, 0]} s={[2, 26, 18]} />
      {[0, 6, 12, 18].map((z) => <Block key={z} at={[-15, -3, z]} s={[14, 14, 4]} acc={z === 18} />)}
    </g>
  );
}

/** Computer Networks: two hosts on their own floors, joined by a tunnel. */
function Net() {
  return (
    <g>
      <Plate at={[-34, -9, 0]} w={18} d={18} c="g-dim" />
      <Plate at={[16, -9, 0]} w={18} d={18} c="g-dim" />
      <Block at={[-30, -5, 0]} s={[10, 10, 10]} />
      <Tube x0={-20} x1={20} y={0} z={5} r={3} acc />
      <Block at={[20, -5, 0]} s={[10, 10, 10]} />
    </g>
  );
}

const NODES: [number, number][] = [[-9, 9], [9, -9]];
/** Machine Learning: three layer plates, nodes wired through them, the center column lit. */
function Ml() {
  return (
    <g>
      {[0, 13, 26].map((z) => (
        <g key={z}>
          <Plate at={[-16, -16, z]} w={32} d={32} />
          {z > 0 && NODES.map(([x, y]) => <Line key={`${x}${y}`} pts={[[x, y, z - 13], [x, y, z]]} c="g-dim" />)}
          {NODES.map(([x, y]) => <Dot key={`${x}${y}`} p={[x, y, z]} />)}
        </g>
      ))}
      <Line pts={[[0, 0, 0], [0, 0, 26]]} c="g-acc" />
      <Dot p={[0, 0, 0]} r={1.3} acc />
      <Dot p={[0, 0, 13]} r={1.3} acc />
      <Dot p={[0, 0, 26]} r={1.6} acc />
    </g>
  );
}

const SHEET: P3 = [30, 22, 1.5];
/** Programming Languages: source, IR and binary sheets, each compiled down onto the next. */
function Lang() {
  const bits = [0, 1, 2, 3, 4, 5].map((i) => <Plate key={i} at={[-6 + i * 4, -6, 1.5]} w={2.5} d={2.5} c={i === 2 ? 'g-face acc' : 'g-line'} />);
  const ir = [-7, -2, 3].map((y) => <Line key={y} pts={[[-12, y, 10.5], [y === -2 ? 6 : 10, y, 10.5]]} c="g-dim" />);
  const src = [[-7, -18, -6], [-3, -14, -3], [1, -14, 2], [5, -18, -9]].map(([y, a, b]) => <Line key={y} pts={[[a, y, 19.5], [b, y, 19.5]]} />);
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

// Each scene with its ground center in the 100x80 view (wider than a square <Glyph>), so every graphic sits centered.
const SCENES: Record<DisplayId, [() => React.ReactElement, number, number]> = {
  harness: [Harness, 50, 41], os: [Os, 53, 47], net: [Net, 50, 43], ml: [Ml, 50, 53], lang: [Lang, 50, 50],
};
const LABELS: Record<DisplayId, string> = {
  harness: 'An agent core on a guard disc with three tool blocks',
  os: 'A tower of stack frames beside a sandbox wall',
  net: 'Two hosts joined by a tunnel',
  ml: 'Three stacked network layers',
  lang: 'Source, IR and binary sheets',
};

/** A skill group's graphic. */
export function SkillDisplay({ id }: { id: DisplayId }) {
  const [Scene, x, y] = SCENES[id];
  return (
    <svg className="glyph sk-art" viewBox="0 0 100 80" role="img" aria-label={LABELS[id]}>
      <g transform={`translate(${x} ${y})`}><Scene /></g>
    </svg>
  );
}
