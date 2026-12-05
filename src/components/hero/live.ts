import { useSyncExternalStore } from 'react';

// One clock for both layers, so the human and agent copies always print the same second.
let sec = Math.floor(Date.now() / 1000);
const subs = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribeClock(cb: () => void) {
  subs.add(cb);
  timer ??= setInterval(() => {
    const s = Math.floor(Date.now() / 1000);
    if (s === sec) return;
    sec = s;
    subs.forEach((f) => f());
  }, 250);
  return () => {
    subs.delete(cb);
    if (subs.size) return;
    clearInterval(timer);
    timer = undefined;
  };
}

export const useSecond = () => useSyncExternalStore(subscribeClock, () => sec);

const viewport = () => `${innerWidth}×${innerHeight}`;
function subscribeViewport(cb: () => void) {
  addEventListener('resize', cb);
  return () => removeEventListener('resize', cb);
}

export const useViewport = () => useSyncExternalStore(subscribeViewport, viewport);

const boston = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short',
});

/** Wall time where he's based, e.g. "14:02:11 EST". Always 12 characters. */
export const bostonTime = (s: number) => boston.format(s * 1000);

const pad = (n: number) => String(n).padStart(2, '0');
const loaded = Math.floor(performance.timeOrigin / 1000);

/** Time since this page was opened, hh:mm:ss. */
export function uptime(s: number) {
  const t = Math.max(0, s - loaded);
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
}
