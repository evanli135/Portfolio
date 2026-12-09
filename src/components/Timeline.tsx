import type { Entry, Span } from '../data';
import { useLayer } from '../layer';
import { Text } from './Text';

// The Work tab's first panel: every role as a bar on one shared line (the month axis), whole years wide.
// Labels sit above in two alternating tiers so neighbors never collide. A bar opens its entry below.

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ym = (s: string) => s.split('-').map(Number) as [number, number];
const label = ([y, m]: [number, number]) => `${MON[m - 1]} ${y}`;

/** "Jul to Sep 2024", or "Dec 2025 to Feb 2026" across a year. */
function dates(s: Span) {
  const [a, b] = [ym(s.from), ym(s.to)];
  return a[0] === b[0] ? `${MON[a[1] - 1]} to ${label(b)}` : `${label(a)} to ${label(b)}`;
}

type Role = { e: Entry; s: Span; x: number; w: number; tier: number; end: boolean; k: number };

function layout(entries: Entry[]) {
  const roles = entries.filter((e): e is Entry & { span: Span } => !!e.span);
  const months = roles.flatMap((e) => [ym(e.span.from), ym(e.span.to)]);
  const y0 = Math.min(...months.map(([y]) => y));
  const y1 = Math.max(...months.map(([y]) => y));
  const total = (y1 - y0 + 1) * 12;
  const at = ([y, m]: [number, number]) => (y - y0) * 12 + m - 1;
  const rows: Role[] = roles
    .map((e) => ({ e, s: e.span, x: at(ym(e.span.from)) / total, w: (at(ym(e.span.to)) - at(ym(e.span.from)) + 1) / total, tier: 0, end: false, k: 0 }))
    .sort((a, b) => a.x - b.x);
  // A role starting in the month the last one ended splits that month between them, so bars meet instead of overlapping.
  const half = 0.5 / total;
  rows.forEach((r, i) => {
    r.tier = i % 2;
    const prev = rows[i - 1];
    if (prev && r.s.from === prev.s.to) { prev.w -= half; r.x += half; r.w -= half; }
  });
  rows.forEach((r) => { r.end = r.x + r.w > 0.6; });
  // Phones give each label its own height (k). End-anchored labels go lowest, left to right, then the rest right to left,
  // so every leader rises under the labels it passes instead of through them.
  [...rows.filter((r) => r.end), ...rows.filter((r) => !r.end).reverse()].forEach((r, k) => { r.k = k; });
  const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);
  return { rows, years, total };
}

/** One role: its bar on the line, a leader up to its label (name and kind, then dates). Labels past the middle hang from the bar's end. */
function Bar({ r, open, tab }: { r: Role; open: (file: string) => void; tab: number }) {
  return (
    <li>
      <button
        type="button"
        className={`tl-role t${r.tier} k${r.k}${r.end ? ' end' : ''}`}
        style={{ '--x': r.x, '--w': r.w } as React.CSSProperties}
        tabIndex={tab}
        aria-label={`${r.e.org}, ${r.e.title}, ${dates(r.s)}`}
        onClick={() => open(r.e.file)}
      >
        <span className="tl-lead" />
        <span className="tl-label">
          <span className="tl-name"><b><Text>{r.s.short}</Text></b> <span>{r.s.kind}</span></span>
          <span className="tl-dates">{dates(r.s)}</span>
        </span>
        <span className="tl-bar" />
      </button>
    </li>
  );
}

export function Timeline({ entries, open }: { entries: Entry[]; open: (file: string) => void }) {
  const tab = useLayer() === 'human' ? 0 : -1;
  const { rows, years, total } = layout(entries);
  if (!rows.length) return null;
  return (
    <section className="chapter tl" aria-label="Internship and co-op timeline" data-prov="trusted" data-prov-label="authored by Evan">
      <header className="ch-bar">
        <span className="ch-path"><span className="ch-dir">~/work/</span>timeline</span>
        <span className="ch-ros"><span className="ch-ro">{years[0]} to {years[years.length - 1]}</span><span className="ch-ro">{rows.length} roles</span></span>
      </header>
      <div className="tl-body">
        <div className="tl-plot" style={{ '--months': total, '--years': years.length } as React.CSSProperties}>
          <ol className="tl-track">{rows.map((r) => <Bar key={r.e.file} r={r} open={open} tab={tab} />)}</ol>
          <div className="tl-axis" aria-hidden="true">
            {years.map((y) => <span key={y} className="tl-year" data-t={y} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
