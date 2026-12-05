import { useEffect, useState } from 'react';
import { skillGroups, toolInfo, type SkillGroup, type Tool } from '../skills-data';
import { useOpenEntry } from './hero/nav';
import { path3 } from './symbols/iso';
import { SkillDisplay } from './symbols/skills';
import { ToolIcon } from './symbols/tools';

type Open = { group: string; tool: string } | null;

/** The Skills tab: per group, a holographic graphic, its title, then a row of tool tiles. A tile opens its details below the row. */
export function Skills() {
  const [open, setOpen] = useState<Open>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  return (
    <div className="skills">
      {skillGroups.map((g, i) => (
        <Group key={g.id} group={g} index={i} open={open?.group === g.id ? open.tool : null}
          toggle={(t) => setOpen((o) => (o?.group === g.id && o.tool === t ? null : { group: g.id, tool: t }))} />
      ))}
    </div>
  );
}

function Group({ group: g, index, open, toggle }: { group: SkillGroup; index: number; open: string | null; toggle: (t: string) => void }) {
  const n = g.tools.length;
  const tool = g.tools.find((t) => t.name === open);
  return (
    <section className="sk-group" data-hue={g.hue}>
      <div className="sk-art-wrap"><SkillDisplay id={g.id} /></div>
      <h2 className="sk-title" data-ix={String(index + 1).padStart(2, '0')}>{g.title}</h2>
      <ul className="sk-tools" data-n={n} style={{ '--n': n, '--half': Math.ceil(n / 2) } as React.CSSProperties} aria-label={`${g.title} tools`}>
        {g.tools.map((t, i) => <Tile key={t.name} tool={t} ix={`${index + 1}.${i + 1}`} panel={`sk-${g.id}-panel`} on={t.name === open} toggle={() => toggle(t.name)} />)}
      </ul>
      <div className={`sk-drawer${tool ? ' open' : ''}`}>
        <div className="sk-drawer-in">{tool && <Detail key={tool.name} tool={tool} group={g} id={`sk-${g.id}-panel`} close={() => toggle(tool.name)} />}</div>
      </div>
    </section>
  );
}

// The isometric pad each icon floats over: a thin slab, top face and two sides.
const W = 9, T = 1.4;
const PAD = {
  top: path3([[-W, -W, 0], [W, -W, 0], [W, W, 0], [-W, W, 0]], 0, 0, true),
  left: path3([[-W, W, 0], [W, W, 0], [W, W, -T], [-W, W, -T]], 0, 0, true),
  right: path3([[W, -W, 0], [W, W, 0], [W, W, -T], [W, -W, -T]], 0, 0, true),
  ring: path3(Array.from({ length: 33 }, (_, k) => { const a = (k / 32) * 2 * Math.PI; return [5.5 * Math.cos(a), 5.5 * Math.sin(a), 0]; }), 0, 0, true),
};

function Pad() {
  return (
    <svg className="glyph sk-pad" viewBox="-17 -10 34 22" aria-hidden="true">
      <path className="g-face" d={PAD.left} />
      <path className="g-face" d={PAD.right} />
      <path className="g-face top" d={PAD.top} />
      <path className="g-acc sk-ring" d={PAD.ring} />
    </svg>
  );
}

function Tile({ tool: t, ix, panel, on, toggle }: { tool: Tool; ix: string; panel: string; on: boolean; toggle: () => void }) {
  return (
    <li className={`sk-tool${on ? ' on' : ''}`} data-ix={ix}>
      <button type="button" className="sk-hit" aria-expanded={on} aria-controls={on ? panel : undefined} onClick={toggle}>
        <span className="sk-ico">
          <Pad />
          <ToolIcon id={t.icon} size={38} />
        </span>
        <span className="sk-name">{t.name.split('/').flatMap((w, k) => (k ? ['/', <wbr key={k} />, w] : [w]))}</span>
      </button>
    </li>
  );
}

/** An opened tile: the tool large, what it is, and where Evan has used it. */
function Detail({ tool: t, group: g, id, close }: { tool: Tool; group: SkillGroup; id: string; close: () => void }) {
  const info = toolInfo[t.icon];
  const go = useOpenEntry();
  return (
    <div className="sk-detail" id={id} role="region" aria-label={t.name}>
      <div className="sk-d-bar" data-t={`~/skills/${g.id}/${t.icon}`}>
        <button type="button" className="sk-d-close" aria-label={`Close ${t.name}`} onClick={close}>×</button>
      </div>
      <div className="sk-d-body">
        <span className="sk-d-ico"><ToolIcon id={t.icon} size={64} /></span>
        <div className="sk-d-text">
          <h3 className="sk-d-name">{t.name}</h3>
          <p className="sk-d-about">{info.about}</p>
          {info.used && (
            <ul className="sk-d-used" aria-label="Where I've used it">
              {info.used.map((u) => (
                <li key={u.at + u.what}>
                  <button type="button" onClick={() => go(u.tab, u.file)}><b>{u.at}</b><span>{u.what}</span><i aria-hidden="true">-&gt;</i></button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
