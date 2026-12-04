// Renders a trust-boundary diagram from a spec. Each spec carries two layouts:
// `wide` and `tall` (used below 480px). Both are drawn; CSS shows one.

type Rect = { x: number; y: number; w: number; h: number };
type Pt = [number, number];
type Anchor = { x: number; y: number; anchor?: 'start' | 'middle' | 'end' };

export type Spec = {
  title: string;
  unordered?: boolean; // a set: the text-to-node pairing is not numbered
  desc: string;
  view: { wide: [number, number]; tall: [number, number] };
  boundaries: { label: string; tallLabelBottom?: boolean; wide: Rect; tall: Rect }[];
  nodes: {
    id: string;
    label: string; // '\n' splits lines
    sub?: string;
    kind: 'trusted' | 'untrusted';
    badge?: string;
    wide: Rect;
    tall: Rect;
  }[];
  edges: {
    kind: 'flow' | 'attack' | 'blocked';
    wide: Pt[];
    tall: Pt[];
    label?: { text: string; wide: Anchor; tall: Anchor };
  }[];
  tags?: { label: string; wide: Anchor; tall: Anchor }[];
};

type Layout = 'wide' | 'tall';

const BAR = 9;

function blockedBar(pts: Pt[]) {
  const [x1, y1] = pts[pts.length - 2];
  const [x2, y2] = pts[pts.length - 1];
  const horizontal = Math.abs(x2 - x1) > Math.abs(y2 - y1);
  return horizontal
    ? `M${x2} ${y2 - BAR}V${y2 + BAR}`
    : `M${x2 - BAR} ${y2}H${x2 + BAR}`;
}

type Marks = Record<string, number>;

function Boundary({ b, layout }: { b: Spec['boundaries'][number]; layout: Layout }) {
  const r = b[layout];
  const y = layout === 'tall' && b.tallLabelBottom ? r.y + r.h - 10 : r.y + 18;
  return (
    <g className="dia-boundary">
      <rect x={r.x} y={r.y} width={r.w} height={r.h} />
      <text x={r.x + 10} y={y}>{b.label}</text>
    </g>
  );
}

function Edge({ e, i, layout, uid }: { e: Spec['edges'][number]; i: number; layout: Layout; uid: string }) {
  const pts = e[layout];
  const d = 'M' + pts.map((p) => p.join(' ')).join('L');
  const marker = e.kind === 'flow' ? 'ink' : 'hot';
  return (
    <g className={`dia-edge ${e.kind}`}>
      <path d={d} markerEnd={e.kind === 'blocked' ? undefined : `url(#${uid}-${layout}-${marker})`} />
      {/* A packet on the wire, walking the edge in its direction; staggered so wires don't pulse together. */}
      <path className="dia-pkt" d={d} pathLength={100} style={{ animationDelay: `${-i * 1.3}s` }} />
      {e.kind === 'blocked' && <path className="dia-bar" d={blockedBar(pts)} />}
      {e.label && (
        <text className="dia-edge-label" x={e.label[layout].x} y={e.label[layout].y} textAnchor={e.label[layout].anchor ?? 'start'}>
          {e.label.text}
        </text>
      )}
    </g>
  );
}

function Node({ n, layout, on, mark }: { n: Spec['nodes'][number]; layout: Layout; on: boolean; mark?: number }) {
  const r = n[layout];
  const lines = n.label.split('\n');
  const total = lines.length + (n.sub ? 1 : 0);
  const top = r.y + r.h / 2 - ((total - 1) * 15) / 2 + 4;
  return (
    <g className={`dia-node ${n.kind}${on ? ' on' : ''}`} data-phase={n.id}>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} />
      {lines.map((l, i) => (
        <text key={i} x={r.x + r.w / 2} y={top + i * 15} textAnchor="middle">{l}</text>
      ))}
      {n.sub && <text className="dia-sub" x={r.x + r.w / 2} y={top + lines.length * 15} textAnchor="middle">{n.sub}</text>}
      {mark && (
        <g className="dia-mark">
          <rect x={r.x - 8} y={r.y - 8} width={16} height={16} />
          <text x={r.x} y={r.y + 3.5} textAnchor="middle">{mark}</text>
        </g>
      )}
      {n.badge && (
        <g className="dia-badge">
          <rect x={r.x + r.w - 84} y={r.y - 10} width={80} height={20} />
          <text x={r.x + r.w - 44} y={r.y + 4} textAnchor="middle">{n.badge}</text>
        </g>
      )}
    </g>
  );
}

function Tag({ t, layout }: { t: NonNullable<Spec['tags']>[number]; layout: Layout }) {
  const a = t[layout];
  const w = t.label.length * 7.2 + 18;
  return (
    <g className="dia-tag">
      <rect x={a.x} y={a.y - 13} width={w} height={22} />
      <text x={a.x + w / 2} y={a.y + 2} textAnchor="middle">{t.label}</text>
    </g>
  );
}

function Svg({ spec, layout, active, uid, marks }: { spec: Spec; layout: Layout; active: string | null; uid: string; marks: Marks }) {
  const [vw, vh] = spec.view[layout];
  const tid = `${uid}-${layout}-t`;
  const did = `${uid}-${layout}-d`;
  return (
    <svg className={`dia-svg dia-${layout}`} viewBox={`0 0 ${vw} ${vh}`} role="img" aria-labelledby={`${tid} ${did}`} data-active={active ?? undefined}>
      <title id={tid}>{spec.title}</title>
      <desc id={did}>{spec.desc}</desc>
      <defs>
        {(['ink', 'hot'] as const).map((m) => (
          <marker key={m} id={`${uid}-${layout}-${m}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 1.5L9 5L0 8.5Z" className={`dia-head ${m}`} />
          </marker>
        ))}
      </defs>
      {spec.boundaries.map((b) => <Boundary key={b.label} b={b} layout={layout} />)}
      {spec.edges.map((e, i) => <Edge key={i} e={e} i={i} layout={layout} uid={uid} />)}
      {spec.nodes.map((n) => <Node key={n.id} n={n} layout={layout} on={active === n.id} mark={marks[n.id]} />)}
      {spec.tags?.map((t) => <Tag key={t.label} t={t} layout={layout} />)}
    </svg>
  );
}

/** A key to the line styles, listing only the kinds this drawing uses. */
function Legend({ spec }: { spec: Spec }) {
  const has = (k: string) => spec.edges.some((e) => e.kind === k);
  const items = [
    { k: 'flow', label: 'data flow', d: 'M1 5h18' },
    spec.nodes.some((n) => n.kind === 'untrusted') && { k: 'untrusted', label: 'untrusted', d: 'M1 1h18v8H1z' },
    has('attack') && { k: 'attack', label: 'attack path', d: 'M1 5h18' },
    has('blocked') && { k: 'blocked', label: 'blocked', d: 'M1 5h15M16 1v8' },
  ].filter((x) => !!x);
  return (
    <ul className="dia-legend" aria-hidden="true">
      {items.map((it) => (
        <li key={it.k} className={`lg-${it.k}`}>
          <svg width="20" height="10" viewBox="0 0 20 10"><path d={it.d} /></svg>
          {it.label}
        </li>
      ))}
    </ul>
  );
}

/** `marks` numbers the nodes that the text links to, so the pairing reads without hovering. */
export function Diagram({ spec, active, uid, marks = {}, fig }: { spec: Spec; active: string | null; uid: string; marks?: Marks; fig?: number }) {
  return (
    <figure className="dia">
      <figcaption className="dia-cap">
        <span className="dia-fig">{fig !== undefined && <b>Fig. {String(fig).padStart(2, '0')}</b>}{spec.title}</span>
        <Legend spec={spec} />
      </figcaption>
      <Svg spec={spec} layout="wide" active={active} uid={uid} marks={marks} />
      <Svg spec={spec} layout="tall" active={active} uid={uid} marks={marks} />
    </figure>
  );
}
