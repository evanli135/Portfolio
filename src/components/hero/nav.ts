import { useCallback } from 'react';
import { useShared } from '../../layer';

/** Opens a section's tab and scrolls to it. */
export function useOpenTab() {
  const { setTab } = useShared();
  return useCallback((id: string) => {
    setTab(id);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // After the new tab renders, so the target doesn't move mid-scroll.
    requestAnimationFrame(() => document.querySelector('.human-layer .journey')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }));
  }, [setTab]);
}

/** Opens a tab and scrolls to one of its entries, by the entry's file name. */
export function useOpenEntry() {
  const { setTab } = useShared();
  return useCallback((tab: string, file: string) => {
    setTab(tab);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Two frames: the tab renders, then its entries lay out.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const el = document.querySelector<HTMLElement>(`.human-layer [data-file="${CSS.escape(file)}"]`);
      el?.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      el?.focus({ preventScroll: true });
    }));
  }, [setTab]);
}
