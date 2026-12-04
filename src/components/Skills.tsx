import { skillGroups, type SkillGroup, type Tool } from '../skills-data';
import { path3 } from './symbols/iso';
import { SkillDisplay } from './symbols/skills';
import { ToolIcon } from './symbols/tools';

/** The Skills tab: per group, a small isometric graphic, its title, then a row of square tool tiles. Each group has its own hue. */
export function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((g, i) => <Group key={g.id} group={g} index={i} />)}
    </div>
  );
}

function Group({ group: g, index }: { group: SkillGroup; index: number }) {
  const n = g.tools.length;
  return (
    <section className="sk-group" data-hue={g.hue}>
      <div className="sk-art-wrap"><SkillDisplay id={g.id} /></div>
      <h2 className="sk-title" data-ix={String(index + 1).padStart(2, '0')}>{g.title}</h2>
      <ul className="sk-tools" data-n={n} style={{ '--n': n, '--half': Math.ceil(n / 2) } as React.CSSProperties} aria-label={`${g.title} tools`}>
        {g.tools.map((t, i) => <Tile key={t.name} tool={t} ix={`${index + 1}.${i + 1}`} />)}
      </ul>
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

function Tile({ tool: t, ix }: { tool: Tool; ix: string }) {
  return (
    <li className="sk-tool" data-ix={ix}>
      <span className="sk-ico">
        <Pad />
        <ToolIcon id={t.icon} size={38} />
      </span>
      <span className="sk-name">{t.name.split('/').flatMap((w, k) => (k ? ['/', <wbr key={k} />, w] : [w]))}</span>
    </li>
  );
}
