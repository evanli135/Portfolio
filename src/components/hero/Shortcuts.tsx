import { shortcuts, type Shortcut } from '../../data';
import { useLayer } from '../../layer';
import { useOpenTab } from './nav';

// Three links under the tagline: the paper, the résumé, the projects.
export function Shortcuts() {
  return (
    <nav className="shortcuts" aria-label="Shortcuts">
      {shortcuts.map((s) => <Item key={s.label} s={s} />)}
    </nav>
  );
}

function Item({ s }: { s: Shortcut }) {
  const tab = useLayer() === 'human' ? 0 : -1;
  const open = useOpenTab();
  const body = s.label;
  const common = { className: 'sc', tabIndex: tab };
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
