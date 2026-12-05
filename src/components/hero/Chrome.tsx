import { useEffect } from 'react';
import { categories, site } from '../../data';
import { useLayer, useShared } from '../../layer';
import { useOpenTab } from './nav';

// The window frame around the name: a title bar and one key per section.
const host = new URL(site.url).host.replace(/^www\./, '');

export function TitleBar() {
  return (
    <div className="win-bar">
      <span className="win-title">{host}</span>
    </div>
  );
}

// Number keys open sections from anywhere on the page, unless the visitor is typing or holding a modifier.
const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

function useNumberKeys(go: (id: string) => void, on: boolean) {
  useEffect(() => {
    if (!on) return;
    const key = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || typing(e.target)) return;
      const c = categories[Number(e.key) - 1];
      if (!c) return;
      go(c.id);
      document.querySelector<HTMLElement>(`.human-layer #tab-${c.id}`)?.focus({ preventScroll: true });
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [go, on]);
}

/** One key per section below; pressing it (or its number on the keyboard) opens that tab and scrolls there. */
export function FnKeys() {
  const { tab } = useShared();
  const human = useLayer() === 'human';
  const go = useOpenTab();
  useNumberKeys(go, human);
  return (
    <nav className="fkeys" aria-label="Jump to a section (keys 1 to 6)" data-prov="trusted" data-prov-label="first-party nav">
      {categories.map((c, i) => (
        <button
          key={c.id}
          type="button"
          className={`fkey${c.id === tab ? ' on' : ''}`}
          data-hue={c.hue}
          tabIndex={human ? 0 : -1}
          aria-keyshortcuts={String(i + 1)}
          aria-current={c.id === tab ? 'true' : undefined}
          title={`${c.label} (press ${i + 1})`}
          onClick={() => go(c.id)}
        >
          <kbd>{i + 1}</kbd>
          <span>{c.label}</span>
        </button>
      ))}
    </nav>
  );
}
