import { shortcuts, type Shortcut } from '../../data';
import { useLayer } from '../../layer';
import { useOpenTab } from './nav';

// Three small floating windows under the tagline: the paper, the résumé, the projects.
export function Shortcuts() {
  return (
    <nav className="shortcuts" aria-label="Shortcuts">
      {shortcuts.map((s, i) => <Win key={s.label} s={s} i={i} />)}
    </nav>
  );
}

function Win({ s, i }: { s: Shortcut; i: number }) {
  const tab = useLayer() === 'human' ? 0 : -1;
  const open = useOpenTab();
  const body = (
    <>
      <span className="sc-bar" data-t={s.file} aria-hidden="true" />
      <span className="sc-label">{s.label}<span className="sc-arrow" aria-hidden="true"> -&gt;</span></span>
    </>
  );
  const common = { className: 'sc', 'data-hue': s.hue, style: { '--i': i } as React.CSSProperties, tabIndex: tab };
  if (s.tab) {
    return <button type="button" {...common} data-prov="trusted" data-prov-label="first-party nav" onClick={() => open(s.tab!)}>{body}</button>;
  }
  const external = /^https?:/.test(s.href ?? '');
  return (
    <a {...common} href={s.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
      data-prov={external ? 'untrusted' : 'trusted'} data-prov-label={external ? 'leaves the site' : 'first-party file'}>
      {body}
    </a>
  );
}
