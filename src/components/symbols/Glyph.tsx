// Every SYMBOL on the site is hand-drawn SVG inside this frame, so they share one look:
// 1.5px square-capped strokes in currentColor, accents in --acc, a faint fill for depth.
// Draw with the classes: g-line (stroke), g-acc (accent stroke), g-dim (faint stroke), g-fill (solid), g-soft (faint fill).
export function Glyph({ size = 24, view = 24, label, className, children }: {
  size?: number | string;
  view?: number;
  label?: string; // omit for decoration; it's then hidden from assistive tech
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      className={`glyph ${className ?? ''}`}
      width={size}
      height={size}
      viewBox={`0 0 ${view} ${view}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </svg>
  );
}
