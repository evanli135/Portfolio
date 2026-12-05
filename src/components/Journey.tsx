import { useEffect, useRef, useState } from 'react';
import { categories, type Category, type Entry } from '../data';
import { Diagram } from '../diagrams/Diagram';
import * as specs from '../diagrams/specs';
import { useId, useLayer, useShared } from '../layer';
import { Features, ProjectFigure } from './Project';
import { Text } from './Text';
import { Skills } from './Skills';
import { Cursor, Sym } from './symbols/sections';

// A pinned index drawn as a file tree; the open section's entries scroll as a normal page, one file panel each.

type Seg = NonNullable<Entry['body']>[number][number];
type Phases = { shown: string | null; hover: (p: string | null) => void; pin: (p: string | null) => void; marks: Record<string, number>; tab: number };

function Segment({ s, ph }: { s: Seg; ph: Phases }) {
  if (!s.phase) return <Text>{s.text}</Text>;
  const p = s.phase;
  return (
    <span
      className={`seg${ph.shown === p ? ' on' : ''}`}
      tabIndex={ph.tab}
      onPointerEnter={() => ph.hover(p)}
      onPointerLeave={() => ph.hover(null)}
      onFocus={() => ph.hover(p)}
      onBlur={() => ph.hover(null)}
      onClick={() => ph.pin(p)}
    >
      <Text>{s.text}</Text>
      {ph.marks[p] && <sup className="mark" aria-hidden="true">{ph.marks[p]}</sup>}
    </span>
  );
}

/** The window bar: where this file lives, and its readouts (dates, place, position). */
function Bar({ catId, entry, index, total }: { catId: string; entry: Entry; index: number; total: number }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <header className="ch-bar">
      <span className="ch-path"><span className="ch-dir">~/{catId}/</span>{entry.file}</span>
      <span className="ch-ros">
        {entry.meta?.split(' · ').map((m) => <span key={m} className="ch-ro">{m}</span>)}
        <span className="ch-ro">{pad(index + 1)}/{pad(total)}</span>
      </span>
    </header>
  );
}

function Head({ entry, work }: { entry: Entry; work: boolean }) {
  const title = work ? entry.org : entry.title;
  const sub = work ? entry.title : entry.org;
  return (
    <div className="ch-head">
      <span className="ch-tile"><Sym id={entry.sym} size={44} /></span>
      <div>
        {title && <h2 className="ch-title">{title}</h2>}
        {sub && <p className="ch-sub">{sub}</p>}
      </div>
    </div>
  );
}

function Courses({ entry }: { entry: Entry }) {
  const rows = entry.rows!;
  const tagged = rows.some((r) => r.tag);
  return (
    <div className="courses-wrap">
      {entry.rowsTitle && (
        <h3 className="courses-h"><span>{entry.rowsTitle}</span><span>{rows.length} entries</span></h3>
      )}
      <ul className={`courses${tagged ? '' : ' untagged'}`}>
        {rows.map((r) => (
          <li key={r.name}>
            <span className="c-sym">{r.sym && <Sym id={r.sym} size={22} />}</span>
            {r.tag && <span className="c-code">{r.tag}</span>}
            <span className="c-name">{r.name}</span>
            <span className="c-topics"><Text>{r.detail}</Text></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PaperCard({ paper, tab }: { paper: NonNullable<Entry['paper']>; tab: number }) {
  const arxiv = paper.href.match(/arxiv\.org\/abs\/([\w.]+)/)?.[1];
  return (
    <a className="paper" href={paper.href} tabIndex={tab} data-prov="untrusted" data-prov-label="peer-reviewed, leaves the site">
      <span className="paper-bar"><span>Publication</span>{arxiv && <span>arXiv {arxiv}</span>}</span>
      <span className="paper-venue">{paper.venue}</span>
      <span className="paper-title">{paper.title}</span>
      {paper.note && <span className="paper-note">{paper.note}</span>}
      <span className="paper-by">{paper.byline}</span>
      <span className="paper-go">Read the paper ↗</span>
    </a>
  );
}

function Links({ links, tab }: { links: NonNullable<Entry['links']>; tab: number }) {
  return (
    <p className="ch-links">
      {links.map((l) => {
        const own = l.href.startsWith('/');
        return (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" tabIndex={tab} data-prov={own ? 'trusted' : 'untrusted'} data-prov-label={own ? 'first-party file' : 'leaves the site'}>
            {l.label} ↗
          </a>
        );
      })}
    </p>
  );
}

/** Everything under the paragraphs: chips, the install line, coursework, the paper, links. */
function Extras({ entry, tab }: { entry: Entry; tab: number }) {
  return (
    <>
      {entry.tags && (
        <ul className="tags" aria-label="Topics">
          {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
      {entry.code && (
        <code className="code"><span className="code-ps" aria-hidden="true">$</span>{entry.code}</code>
      )}
      {entry.rows && <Courses entry={entry} />}
      {entry.paper && <PaperCard paper={entry.paper} tab={tab} />}
      {entry.links && <Links links={entry.links} tab={tab} />}
    </>
  );
}

function Pdf({ pdf, tab }: { pdf: NonNullable<Entry['pdf']>; tab: number }) {
  return (
    <figure className="ch-pdf" data-prov="trusted" data-prov-label="first-party file">
      <figcaption>
        <span className="pdf-name">{pdf.src.split('/').pop()}</span>
        <span className="pdf-ro">PDF · read-only</span>
      </figcaption>
      <object data={`${pdf.src}#view=FitH&navpanes=0`} type="application/pdf" aria-label={pdf.title}>
        <p>Your browser can't show PDFs inline. <a href={pdf.src} tabIndex={tab}>Open the PDF ↗</a></p>
      </object>
    </figure>
  );
}

function Chapter({ cat, entry, index }: { cat: Category; entry: Entry; index: number }) {
  const layer = useLayer();
  const { phase, setHover, togglePin } = useShared();
  // Phases are scoped to this entry, since two diagrams can share a phase name.
  const key = `${cat.id}${index}:`;
  const order = [...new Set(entry.body?.flat().map((s) => s.phase).filter((p): p is string => !!p))];
  const phases = new Set(order);
  const phaseAt = (target: EventTarget) => {
    const id = (target as Element).closest?.('[data-phase]')?.getAttribute('data-phase');
    return id && phases.has(id) ? id : null;
  };
  const spec = entry.diagram ? specs[entry.diagram] : null;
  const ph: Phases = {
    shown: phase?.startsWith(key) ? phase.slice(key.length) : null,
    hover: (p) => setHover(p && key + p),
    pin: (p) => togglePin(p && key + p),
    marks: spec && !spec.unordered ? Object.fromEntries(order.map((p, i) => [p, i + 1])) : {},
    tab: layer === 'human' ? 0 : -1,
  };

  return (
    <article className={`chapter${spec || entry.figure ? ' has-dia' : ''}`} data-file={entry.file} tabIndex={-1}>
      <Bar catId={cat.id} entry={entry} index={index} total={cat.entries.length} />
      <div className="ch-body">
        <div className="ch-read">
          <Head entry={entry} work={cat.id === 'work'} />
          <div className="ch-text" data-prov="trusted" data-prov-label="authored by Evan">
            {entry.body?.map((segs, i) => <p key={i}>{segs.map((s, j) => <Segment key={j} s={s} ph={ph} />)}</p>)}
            {entry.features && <Features features={entry.features} lit={ph} />}
            <Extras entry={entry} tab={ph.tab} />
          </div>
        </div>
        {entry.pdf && <Pdf pdf={entry.pdf} tab={ph.tab} />}
        {entry.figure && (
          <div className="ch-dia" data-prov="trusted" data-prov-label={entry.figure.kind === 'image' ? 'screenshot of the project' : 'from the project README'}>
            <ProjectFigure fig={entry.figure} n={index + 1} />
          </div>
        )}
        {spec && (
          <div
            className="ch-dia"
            data-prov="trusted"
            data-prov-label={entry.paper ? 'drawn from the paper' : 'generic, nothing confidential'}
            onPointerOver={(e) => e.pointerType === 'mouse' && ph.hover(phaseAt(e.target))}
            onPointerLeave={() => ph.hover(null)}
            onClick={(e) => ph.pin(phaseAt(e.target))}
          >
            <Diagram spec={spec} active={ph.shown} uid={`${layer}-${cat.id}-${index}`} marks={ph.marks} fig={index + 1} />
          </div>
        )}
      </div>
    </article>
  );
}

/** One directory in the tree. It is a tab; the cursor symbol marks the open one. */
function DirTab({ c, row, last, on, onPick }: { c: Category; row: number; last: boolean; on: boolean; onPick: () => void }) {
  const id = useId();
  const human = useLayer() === 'human';
  return (
    <button
      role="tab"
      className={`dir${last ? ' last' : ''}`}
      data-hue={c.hue}
      style={{ gridRow: row }}
      id={id(`tab-${c.id}`)}
      aria-selected={on}
      aria-controls={id('j-panel')}
      aria-label={c.label}
      tabIndex={human && on ? 0 : -1}
      onClick={onPick}
    >
      <span className="dir-cur">{on && <Cursor />}</span>
      <span className="twig" aria-hidden="true" />
      <span className="dir-sym"><Sym id={c.sym} size={24} /></span>
      <span className="dir-name">{c.id}/</span>
    </button>
  );
}

/** The open directory's files. Clicking one scrolls to its panel. */
function Files({ cat, row, last, current, open }: { cat: Category; row: number; last: boolean; current: string | null; open: (file: string) => void }) {
  const tab = useLayer() === 'human' ? 0 : -1;
  return (
    <ul className={`files${last ? ' last' : ''}`} data-hue={cat.hue} style={{ gridRow: row }} aria-label={`${cat.label} entries`}>
      {cat.entries.map((e) => (
        <li key={e.file}>
          <button tabIndex={tab} aria-current={current === e.file ? 'location' : undefined} onClick={() => open(e.file)}>
            <span className="twig" aria-hidden="true" />
            <Sym id={e.sym} size={16} />
            <span className="file-name">{e.file}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

const DIRS = categories.length + categories.reduce((n, c) => n + c.entries.filter((e) => e.file.endsWith('/')).length, 0);
const FILES = categories.reduce((n, c) => n + c.entries.filter((e) => !e.file.endsWith('/')).length, 0);

/** Arrow keys move between directories, as a vertical tablist should. */
function onTreeKey(e: React.KeyboardEvent<HTMLDivElement>, sel: number, pick: (id: string) => void) {
  const n = categories.length;
  const next = { ArrowDown: sel + 1, ArrowRight: sel + 1, ArrowUp: sel - 1, ArrowLeft: sel - 1, Home: 0, End: n - 1 }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const i = (next + n) % n;
  pick(categories[i].id);
  e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[i]?.focus();
}

function Tree({ cat, current, pick, open }: { cat: Category; current: string | null; pick: (id: string) => void; open: (file: string) => void }) {
  const sel = categories.indexOf(cat);
  const n = categories.length;
  return (
    <div className="tree">
      <p className="tree-bar"><span>Index</span><span>tty0</span></p>
      <p className="tree-cmd"><span className="tree-ps">$</span> tree -F ~</p>
      <div className="tree-grid">
        <p className="tree-root">/home/evan/</p>
        <div className="tree-tabs" role="tablist" aria-label="Sections" aria-orientation="vertical" onKeyDown={(e) => onTreeKey(e, sel, pick)}>
          {categories.map((c, i) => (
            <DirTab key={c.id} c={c} row={i + 2 + (i > sel ? 1 : 0)} last={i === n - 1} on={i === sel} onPick={() => pick(c.id)} />
          ))}
        </div>
        {cat.entries.length > 0 && <Files cat={cat} row={sel + 3} last={sel === n - 1} current={current} open={open} />}
      </div>
      <p className="tree-sum">{DIRS} directories, {FILES} files</p>
    </div>
  );
}

/** Which file panel is under the reading line. */
function useCurrent(root: React.RefObject<HTMLElement | null>, key: string) {
  const [cur, setCur] = useState<string | null>(null);
  useEffect(() => {
    const els = root.current?.querySelectorAll('.chapter[data-file]') ?? [];
    const io = new IntersectionObserver(
      (seen) => seen.forEach((s) => s.isIntersecting && setCur(s.target.getAttribute('data-file'))),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [root, key]);
  return cur;
}

export function Journey() {
  const id = useId();
  const { tab, setTab } = useShared();
  const cat = categories.find((c) => c.id === tab) ?? categories[0];
  const section = useRef<HTMLElement>(null);
  const entries = useRef<HTMLDivElement>(null);
  const current = useCurrent(entries, cat.id);

  const pick = (next: string) => {
    setTab(next);
    const top = section.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > innerHeight * 0.5) section.current?.scrollIntoView();
  };
  const open = (file: string) => {
    const el = entries.current?.querySelector<HTMLElement>(`[data-file="${CSS.escape(file)}"]`);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    el?.focus({ preventScroll: true });
  };

  return (
    <section className="journey" ref={section} aria-label="Sections">
      <aside className="j-side">
        <Tree cat={cat} current={cat.entries.some((e) => e.file === current) ? current : null} pick={pick} open={open} />
      </aside>

      <div className="j-main" id={id('j-panel')} role="tabpanel" aria-labelledby={id(`tab-${cat.id}`)}>
        <div className="entries" data-hue={cat.hue} key={cat.id} ref={entries}>
          {cat.id === 'skills' ? <Skills /> : cat.entries.map((e, i) => <Chapter key={`${cat.id}-${e.title}`} cat={cat} entry={e} index={i} />)}
        </div>
      </div>

    </section>
  );
}
