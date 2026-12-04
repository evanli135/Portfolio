import { useShared } from '../../layer';

/** Opens a section's tab and scrolls to it. */
export function useOpenTab() {
  const { setTab } = useShared();
  return (id: string) => {
    setTab(id);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // After the new tab renders, so the target doesn't move mid-scroll.
    requestAnimationFrame(() => document.querySelector('.human-layer .journey')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }));
  };
}
