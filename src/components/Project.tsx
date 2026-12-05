import type { Entry, Feature, Figure } from '../data';
import { Sym } from './symbols/sections';

// A project's real look (a screenshot, or code from its README) and its feature bullets, each with a symbol.

type Lit = { shown: string | null; hover: (p: string | null) => void; pin: (p: string | null) => void };

function FeatureRow({ f, lit }: { f: Feature; lit: Lit }) {
  const p = f.phase ?? null;
  return (
    <li
      className={p && lit.shown === p ? 'on' : undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && lit.hover(p)}
      onPointerLeave={() => lit.hover(null)}
      onClick={() => lit.pin(p)}
    >
      <span className="ft-sym"><Sym id={f.sym} size={40} /></span>
      <span className="ft-name">{f.name}</span>
      <span className="ft-detail">{f.detail}</span>
    </li>
  );
}

/** The feature bullets; hovering one lights the phrase in the text that names it, and the other way round. */
export function Features({ features, lit }: { features: NonNullable<Entry['features']>; lit: Lit }) {
  return (
    <ul className="features" aria-label="Features">
      {features.map((f) => <FeatureRow key={f.name} f={f} lit={lit} />)}
    </ul>
  );
}

// A small Python highlighter: enough for README snippets. Order matters: comments and strings first.
const RULES: [RegExp, string][] = [
  [/#.*/y, 'com'],
  [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y, 'str'],
  [/\b\d+(?:\.\d+)?\b/y, 'num'],
  [/\b(?:import|from|as|for|in|if|else|elif|def|return|with|while|class|not|and|or|None|True|False)\b/y, 'kw'],
  [/\b[A-Za-z_]\w*(?==[^=])/y, 'arg'],
  [/\b[A-Za-z_]\w*(?=\()/y, 'fn'],
  [/[()[\]{}.,:=]/y, 'pun'],
];

function tokens(line: string): [string, string | null][] {
  const out: [string, string | null][] = [];
  let i = 0, plain = '';
  while (i < line.length) {
    const hit = RULES.find(([re]) => { re.lastIndex = i; return re.test(line); });
    if (!hit) { plain += line[i++]; continue; }
    const [re, cls] = hit;
    re.lastIndex = i;
    const m = re.exec(line)![0];
    if (plain) { out.push([plain, null]); plain = ''; }
    out.push([m, cls]);
    i += m.length;
  }
  if (plain) out.push([plain, null]);
  return out;
}

/** One code line, highlighted; its number comes from a CSS counter so it isn't page text. */
function CodeLine({ line }: { line: string }) {
  return (
    <span className="cl">
      {tokens(line).map(([t, c], k) => (c ? <span key={k} className={`tk-${c}`}>{t}</span> : t))}
      {'\n'}
    </span>
  );
}

/** The figure in a window frame: a title bar naming the file, then the screenshot or the code. */
export function ProjectFigure({ fig, n }: { fig: Figure; n: number }) {
  const name = fig.kind === 'image' ? fig.src.split('/').pop() : fig.file;
  return (
    <figure className="pfig">
      <div className="pfig-bar" data-t={name} data-lang={fig.kind === 'code' ? 'python' : undefined}><span className="pfig-n">Fig. {String(n).padStart(2, '0')}</span></div>
      {fig.kind === 'image'
        ? <img className="pfig-img" src={fig.src} width={fig.w} height={fig.h} alt={fig.alt} loading="lazy" decoding="async" />
        : <pre className="pfig-code"><code>{fig.code.split('\n').map((l, i) => <CodeLine key={i} line={l} />)}</code></pre>}
      <figcaption className="pfig-cap">{fig.caption}</figcaption>
    </figure>
  );
}
