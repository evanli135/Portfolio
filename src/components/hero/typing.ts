import { useSyncExternalStore } from 'react';
import { site } from '../../data';

// One typing loop for both layers, so the human and agent copies always show the same characters.
// Starts fully typed on the first focus, so the line reads complete at load.
const TYPE = 45, DELETE = 22, HOLD = 1600, GAP = 250;

let at = 0;
let n = site.focus[0].length;
let deleting = false;
let snap = { at, n };
const subs = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;

function step() {
  const word = site.focus[at];
  if (!deleting && n === word.length) deleting = true;
  else if (deleting && n === 0) { deleting = false; at = (at + 1) % site.focus.length; }
  else n += deleting ? -1 : 1;
  snap = { at, n };
  subs.forEach((f) => f());
  timer = setTimeout(step, delay());
}

const delay = () => {
  if (!deleting && n === site.focus[at].length) return HOLD;
  if (deleting && n === 0) return GAP;
  return deleting ? DELETE : TYPE;
};

function subscribe(cb: () => void) {
  subs.add(cb);
  timer ??= setTimeout(step, delay());
  return () => {
    subs.delete(cb);
    if (subs.size) return;
    clearTimeout(timer);
    timer = undefined;
  };
}

/** The focus phrase as currently typed, e.g. "AI Sec". */
export function useTyped() {
  const s = useSyncExternalStore(subscribe, () => snap);
  return site.focus[s.at].slice(0, s.n);
}
