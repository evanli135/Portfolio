import type { P3 } from './iso';
import { Glyph } from './Glyph';
import { Box, Face, Wire } from './parts';

// One SYMBOL per project feature bullet, on the same 12x12 ground as the entry symbols (parts.tsx). One lit part each.
type P = { size?: number | string };

/** The 12 edges of a box, as wires: a cage you can see into. */
const cage = ([x, y, z]: P3, [w, d, h]: P3): P3[][] => [
  [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h], [x, y, z + h]],
  [[x + w, y, z], [x + w, y + d, z], [x, y + d, z]],
  [[x + w, y, z], [x + w, y, z + h]], [[x + w, y + d, z], [x + w, y + d, z + h]], [[x, y + d, z], [x, y + d, z + h]],
];

/** CPython bindings: a C core with a lit Python handle plugged into its face. */
export function Binding({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[0, 2, 0]} s={[7, 7, 6]} />
      <Wire p={[[[7, 5.5, 3], [9, 5.5, 3]]]} />
      <Box at={[9, 4.5, 2]} s={[3, 2, 2]} acc="all" />
    </Glyph>
  );
}

/** Write-ahead log: entries in a row, the newest one lit. */
export function Log({ size }: P) {
  return (
    <Glyph size={size}>
      {[0, 3, 6].map((x) => <Box key={x} at={[x, 3, 0]} s={[1.6, 6, 5]} />)}
      <Box at={[9, 3, 0]} s={[1.6, 6, 5]} acc="all" />
    </Glyph>
  );
}

/** Columnar memory: one tall array per field, one lit. */
export function Columnar({ size }: P) {
  return (
    <Glyph size={size}>
      {[0, 3, 6, 9].map((x) => <Box key={x} at={[x, 5, 0]} s={[2.2, 2.2, 8]} acc={x === 6 ? 'all' : undefined} />)}
    </Glyph>
  );
}

/** Immutable segments: sealed files stacked on disk, the newest on top. */
export function Segments({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[1, 1, 0]} s={[10, 10, 2]} />
      <Box at={[1, 1, 3]} s={[10, 10, 2]} />
      <Box at={[1, 1, 6]} s={[10, 10, 2]} acc="top" />
    </Glyph>
  );
}

/** Partition pruning: time ranges on a rail, one bracketed by the query. */
export function Prune({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[[0, 4, 0], [12, 4, 0], [12, 8, 0], [0, 8, 0]]} top />
      <Wire p={[[[0.5, 6, 0], [3.5, 6, 0]], [[8.5, 6, 0], [11.5, 6, 0]]]} tone="dim" />
      <Wire p={[[[4.5, 6, 0], [7.5, 6, 0]], [[4, 2.5, 0], [4, 9.5, 0]], [[8, 2.5, 0], [8, 9.5, 0]]]} tone="acc" />
    </Glyph>
  );
}

/** A custom DSL: a sheet of script, one line lit. */
export function Script({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[1, 1, 0]} s={[10, 10, 1]} />
      <Wire p={[[[3, 3, 1], [9, 3, 1]], [[3, 8, 1], [7, 8, 1]]]} />
      <Wire p={[[[3, 5.5, 1], [8, 5.5, 1]]]} tone="acc" />
    </Glyph>
  );
}

/** Code generation: an agent in its own cage, isolated to one node. */
export function Agent({ size }: P) {
  return (
    <Glyph size={size}>
      <Wire p={cage([2, 2, 0], [8, 8, 8])} tone="dim" />
      <Box at={[4.5, 4.5, 0]} s={[3, 3, 3]} acc="all" />
      <Wire p={cage([2, 2, 0], [8, 8, 8]).slice(1)} />
    </Glyph>
  );
}

/** Headless verification: a gate the build has to pass through, its scan lines lit. */
export function Gate({ size }: P) {
  return (
    <Glyph size={size}>
      <Wire p={[[[6, 1, 0], [6, 1, 9], [6, 11, 9], [6, 11, 0]]]} />
      <Wire p={[2.5, 5, 7.5].map((z): P3[] => [[6, 1.5, z], [6, 10.5, z]])} tone="acc" />
      <Box at={[1, 5, 0]} s={[2, 2, 2]} />
    </Glyph>
  );
}

/** Engine kernel: a chip, pins on two sides, the die lit. */
export function Kernel({ size }: P) {
  return (
    <Glyph size={size}>
      <Wire p={[3, 6, 9].flatMap((k): P3[][] => [[[k, 12, 0.5], [k, 10, 0.5]], [[12, k, 0.5], [10, k, 0.5]]])} />
      <Box at={[2, 2, 0]} s={[8, 8, 2]} />
      <Box at={[4, 4, 2]} s={[4, 4, 1]} acc="all" />
    </Glyph>
  );
}

/** Contract enforcement: a behavior fenced in to what its contract grants. */
export function Fence({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]]} top />
      <Box at={[4.5, 4.5, 0]} s={[3, 3, 3]} acc="all" />
      <Wire p={[[[0, 12, 3], [12, 12, 3], [12, 0, 3]], [[0, 12, 0], [0, 12, 3]], [[12, 12, 0], [12, 12, 3]], [[12, 0, 0], [12, 0, 3]], [[6, 12, 0], [6, 12, 3]], [[12, 6, 0], [12, 6, 3]]]} />
    </Glyph>
  );
}
