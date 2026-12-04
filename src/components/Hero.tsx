import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { site } from '../data';
import { useLayer } from '../layer';
import { AgentOnly, Text } from './Text';
import { Field } from './Field';
import { FnKeys, RegMarks, TitleBar } from './hero/Chrome';
import { Shortcuts } from './hero/Shortcuts';
import { useTyped } from './hero/typing';
import portrait from '../assets/portrait.jpg';

/** What an agent reading this page would tally. Counted from the human layer, never typed in. */
function PageFacts() {
  const [facts, setFacts] = useState('');
  useEffect(() => {
    const page = document.querySelector('.human-layer');
    if (!page) return;
    const words = (page.textContent ?? '').trim().split(/\s+/).length;
    const linksAll = page.querySelectorAll('a[href]');
    const out = Array.from(linksAll).filter((a) => /^https?:/.test(a.getAttribute('href') ?? '')).length;
    setFacts(`${words.toLocaleString()} words · ${linksAll.length} links, ${out} leave the site · ${Math.max(1, Math.round(words / 230))} min read`);
  }, []);
  return <AgentOnly className="facts">{facts}</AgentOnly>;
}

/** The tagline as a line printed at a prompt. Its last phrase types, deletes, and cycles through his focus areas. */
function Tagline() {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <p className="line" data-prov="trusted" data-prov-label="the one line that explains itself">
      <span className="line-head" aria-hidden="true">motd</span>
      {still ? (
        <span className="line-body">
          <span className="prompt" aria-hidden="true">$</span>
          <Text>{site.line}</Text>
          <span className="cursor" aria-hidden="true" />
        </span>
      ) : (
        <>
          <span className="sr-only">{site.line}</span>
          <Typing />
        </>
      )}
    </p>
  );
}

/** Ghosts of every full line hold the tallest wrap, so the hero never jumps as the phrase changes. */
function Typing() {
  const typed = useTyped();
  return (
    <span className="line-stack" aria-hidden="true">
      {site.focus.map((f) => <span key={f} className="line-body line-ghost" data-t={`${site.lead} ${f}`} />)}
      <span className="line-body">
        <span className="prompt">$</span>
        <Text>{site.lead}</Text>{' '}
        <span className="typed"><Text>{typed}</Text></span>
        <span className="cursor" />
      </span>
    </span>
  );
}

function Screen() {
  return (
    <div className="screen">
      <div className="name-wrap">
        <h1>
          <span>Evan</span>
          <span>Li</span>
        </h1>
        <span className="portrait-wrap" data-prov="trusted" data-prov-label="first-party photo">
          <img className="portrait" src={portrait} alt="Evan Li" width={640} height={640} />
          <AgentOnly className="note-photo">640 × 640 · 1 face · no hidden text</AgentOnly>
        </span>
      </div>
      <AgentOnly className="note-h1">h1 · 2 tokens · 1 of 1</AgentOnly>
    </div>
  );
}

/** Sets --side on the hero: how far below the fence's top the right column ends, so the inbound lanes start under it. */
function useSideClearance() {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const hero = ref.current, side = hero?.querySelector('.hero-side'), fence = hero?.querySelector('.fence');
    if (!hero || !side || !fence) return;
    const fit = () => hero.style.setProperty('--side', `${Math.round(side.getBoundingClientRect().bottom - fence.getBoundingClientRect().top + 16)}px`);
    const ro = new ResizeObserver(fit);
    ro.observe(side);
    ro.observe(fence);
    return () => ro.disconnect();
  }, []);
  return ref;
}

export function Hero() {
  const agent = useLayer() === 'agent';
  const ref = useSideClearance();

  return (
    <header className="hero" ref={ref}>
      {agent && <PageFacts />}
      <div className="hero-side">
        <Tagline />
        <Shortcuts />
      </div>
      <div className="fence" data-prov="trusted" data-prov-label="enforcement point">
        <TitleBar />
        <Screen />
        <p className="hero-meta" data-prov="trusted" data-prov-label="where he's from">
          {site.meta.map((m) => <span key={m}><Text>{m}</Text></span>)}
        </p>
        <FnKeys />
        <RegMarks />
        {/* TODO(evan): add something worth finding for agents (.note-egg) */}
        <Field />
      </div>
    </header>
  );
}
