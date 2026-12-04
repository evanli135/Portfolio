import { box, iso, path3, type P3 } from './iso';

// Parts for the Journey SYMBOLS. One ground plane for the whole set: a 12x12 footprint at the origin, z up, in Glyph's 24 grid.
// Solids lay an opaque underlay (sy-occ) first, so later parts hide what is behind them: draw back to front.
const OX = 12;
const OY = 10;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** A flat polygon through 3D points: a plate, a sheet, a gable. */
export function Face({ p, top, acc }: { p: P3[]; top?: boolean; acc?: boolean }) {
  const d = path3(p, OX, OY, true);
  return (
    <>
      <path className="sy-occ" d={d} />
      <path className={`g-face${top ? ' top' : ''}${acc ? ' acc' : ''}`} d={d} />
    </>
  );
}

/** Polylines through 3D points: edges, rules, wires. */
export function Wire({ p, tone = 'line' }: { p: P3[][]; tone?: 'line' | 'dim' | 'acc' }) {
  return <path className={`g-${tone}`} d={p.map((l) => path3(l, OX, OY)).join('')} />;
}

/** A box from corner `at`, size `s`. `acc` lights its top or the whole box; `hidden` dashes the back edges. */
export function Box({ at, s, acc, hidden }: { at: P3; s: P3; acc?: 'top' | 'all'; hidden?: boolean }) {
  const b = box(at, s, OX, OY);
  const side = `g-face${acc === 'all' ? ' acc' : ''}`;
  return (
    <>
      <path className="sy-occ" d={b.top + b.left + b.right} />
      <path className={side} d={b.left} />
      <path className={side} d={b.right} />
      <path className={`g-face top${acc ? ' acc' : ''}`} d={b.top} />
      {hidden && <path className="g-dim" d={b.hidden} />}
    </>
  );
}

// A circle of radius r on the ground projects to an axis-aligned ellipse: rx = r·√1.5, ry = r·√0.5.
const ell = (r: number) => [r2(r * 1.2247), r2(r * 0.7071)];

/** An upright cylinder on centre `c`, from height z to z + h. */
export function Cyl({ c, z, h, r, acc }: { c: [number, number]; z: number; h: number; r: number; acc?: boolean }) {
  const [x, by] = iso([c[0], c[1], z], OX, OY).map(r2);
  const ty = by - h;
  const [rx, ry] = ell(r);
  const body = `M${x - rx} ${ty}V${by}A${rx} ${ry} 0 0 0 ${x + rx} ${by}V${ty}A${rx} ${ry} 0 0 1 ${x - rx} ${ty}Z`;
  return (
    <>
      <path className="sy-occ" d={body} />
      <ellipse className="sy-occ" cx={x} cy={ty} rx={rx} ry={ry} />
      <path className="g-face" d={body} />
      <ellipse className={`g-face top${acc ? ' acc' : ''}`} cx={x} cy={ty} rx={rx} ry={ry} />
    </>
  );
}

/** A ring of radius r at height z around centre `c`: the front half only (a band on a cylinder), or `full`. */
export function Arc({ c, z, r, full, tone = 'line' }: { c: [number, number]; z: number; r: number; full?: boolean; tone?: 'line' | 'dim' | 'acc' }) {
  const [x, y] = iso([c[0], c[1], z], OX, OY).map(r2);
  const [rx, ry] = ell(r);
  if (full) return <ellipse className={`g-${tone}`} cx={x} cy={y} rx={rx} ry={ry} />;
  return <path className={`g-${tone}`} d={`M${x - rx} ${y}A${rx} ${ry} 0 0 0 ${x + rx} ${y}`} />;
}
