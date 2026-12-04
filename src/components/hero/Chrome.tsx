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

/** One key per section below; pressing it opens that tab and scrolls there. */
export function FnKeys() {
  const { tab } = useShared();
  const human = useLayer() === 'human';
  const go = useOpenTab();
  return (
    <nav className="fkeys" aria-label="Jump to a section" data-prov="trusted" data-prov-label="first-party nav">
      {categories.map((c, i) => (
        <button key={c.id} type="button" className={`fkey${c.id === tab ? ' on' : ''}`} data-hue={c.hue} tabIndex={human ? 0 : -1} onClick={() => go(c.id)}>
          <kbd>F{i + 1}</kbd>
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
