import { useEffect } from 'react';
import { categories, site } from '../../data';
import { useLayer, useShared } from '../../layer';
import { Glyph } from '../symbols/Glyph';
import { bostonTime, uptime, useSecond, useViewport } from './live';
import { useOpenTab } from './nav';

// The window frame around the name: a title bar of live readouts, function keys, registration marks.
const host = new URL(site.url).host.replace(/^www\./, '');

function WindowGlyph() {
  return (
    <Glyph size={11} view={12}>
      <rect className="g-line" x="1" y="1" width="10" height="10" />
      <path className="g-line" d="M1 4h10" />
      <rect className="g-fill" x="2.5" y="6" width="3" height="3" />
    </Glyph>
  );
}

/** Drawn, not pressable: this window doesn't close. */
function Controls() {
  return (
    <span className="win-ctl" aria-hidden="true">
      <Glyph size={9} view={10}><path className="g-line" d="M1 9h8" /></Glyph>
      <Glyph size={9} view={10}><rect className="g-line" x="1" y="1" width="8" height="8" /></Glyph>
      <Glyph size={9} view={10}><path className="g-line" d="M1 1l8 8M9 1l-8 8" /></Glyph>
    </span>
  );
}

function Readouts() {
  const s = useSecond();
  const vp = useViewport();
  return (
    <span className="win-read" data-prov="tool" data-prov-label="computed in your browser">
      <span title="Local time in Boston">BOS <b>{bostonTime(s)}</b></span>
      <span className="opt" title="Time since you opened this page">UP <b>{uptime(s)}</b></span>
      <span className="opt" title="Your viewport">VP <b className="vp">{vp}</b></span>
    </span>
  );
}

export function TitleBar() {
  return (
    <div className="win-bar">
      <WindowGlyph />
      <span className="win-title">{host}<span className="win-sep">/</span>tty1</span>
      <Readouts />
      <Controls />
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

/** Blueprint registration marks just off each corner of the boundary. */
export function RegMarks() {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((k) => (
        <Glyph key={k} size={13} view={14} className={`reg ${k}`}>
          <circle className="g-dim" cx="7" cy="7" r="4" />
          <path className="g-line" d="M7 0v14M0 7h14" />
        </Glyph>
      ))}
    </>
  );
}
