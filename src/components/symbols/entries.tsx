import type { P3 } from './iso';
import { Glyph } from './Glyph';
import { Arc, Box, Cyl, Face, Wire } from './parts';

// One SYMBOL per entry (a job, project, degree, or piece of writing): isometric objects on the shared ground (parts.tsx).
type P = { size?: number | string };

/** Keysight: a test chassis, a row of ports on its face, one lit. */
export function Chassis({ size }: P) {
  const port = (x: number): P3[] => [[x, 10, 1.5], [x + 2, 10, 1.5], [x + 2, 10, 3.5], [x, 10, 3.5]];
  return (
    <Glyph size={size}>
      <Box at={[0, 3, 0]} s={[12, 7, 5]} />
      <Wire p={[[...port(2), port(2)[0]], [...port(5), port(5)[0]]]} />
      <Face p={port(8)} acc />
    </Glyph>
  );
}

/** Vestmark: a ledger block, ruled rows on top, a margin rule lit. */
export function Ledger({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[1, 2, 0]} s={[10, 8, 4]} />
      <Wire p={[4, 6, 8].map((y) => [[1, y, 4], [11, y, 4]])} />
      <Wire p={[1, 2, 3].map((z) => [[11, 2.5, z], [11, 9.5, z]])} tone="dim" />
      <Wire p={[[[4, 2, 4], [4, 10, 4]]]} tone="acc" />
    </Glyph>
  );
}

/** ACE research: a lattice cube, its faces split in halves, one top cell lit. */
export function Lattice({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[2, 2, 0]} s={[8, 8, 8]} hidden />
      <Face p={[[6, 6, 8], [10, 6, 8], [10, 10, 8], [6, 10, 8]]} top acc />
      <Wire p={[
        [[2, 6, 8], [6, 6, 8]], [[6, 2, 8], [6, 6, 8]],
        [[6, 10, 8], [6, 10, 0]], [[2, 10, 4], [10, 10, 4], [10, 2, 4]], [[10, 6, 8], [10, 6, 0]],
      ]} />
    </Glyph>
  );
}

/** Matrix Origin: a query plate held over a table cylinder. */
export function Query({ size }: P) {
  return (
    <Glyph size={size}>
      <Cyl c={[6, 6]} z={0} h={5} r={4.5} />
      <Arc c={[6, 6]} z={2.5} r={4.5} tone="dim" />
      <Wire p={[[[6, 6, 5], [6, 6, 9]]]} tone="dim" />
      <Face p={[[4, 4, 9], [8, 4, 9], [8, 8, 9], [4, 8, 9]]} top acc />
    </Glyph>
  );
}

/** Quelto: a wireframe cube, faces split into triangles, one triangle lit. */
export function Cube({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[2, 2, 0]} s={[8, 8, 8]} hidden />
      <Face p={[[2, 10, 0], [10, 10, 0], [10, 10, 8]]} acc />
      <Wire p={[[[2, 10, 8], [10, 2, 8]], [[10, 10, 0], [10, 2, 8]]]} />
    </Glyph>
  );
}

/** Andal: three column segments side by side, the middle one split, its top segment lit. */
export function Columns({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[0.5, 4.5, 0]} s={[3, 3, 5]} />
      <Box at={[4.5, 4.5, 0]} s={[3, 3, 4]} />
      <Box at={[4.5, 4.5, 4.5]} s={[3, 3, 3]} acc="all" />
      <Box at={[8.5, 4.5, 0]} s={[3, 3, 6]} />
    </Glyph>
  );
}

// A hexagonal cell on the ground: vertices every 60°, the first pointing at the viewer.
const hex = (r: number, z: number): P3[] =>
  [45, 105, 165, 225, 285, 345].map((a) => [6 + r * Math.cos((a * Math.PI) / 180), 6 + r * Math.sin((a * Math.PI) / 180), z]);
const LO = hex(5.5, 0);
const HI = hex(5.5, 4);

/** Tarbar: a honeypot cell, a hexagonal prism with a smaller cell lit on top. */
export function Hive({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[HI[5], HI[0], LO[0], LO[5]]} />
      <Face p={[HI[0], HI[1], LO[1], LO[0]]} />
      <Face p={HI} top />
      <Face p={hex(2.5, 4)} top acc />
    </Glyph>
  );
}

/** Northeastern: a hall with a tower, windows down its face. */
export function Campus({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[0, 3, 0]} s={[12, 6, 4]} />
      <Wire p={[...[2, 4, 8, 10].map((x): P3[] => [[x, 9, 1], [x, 9, 3]]), ...[5, 7].map((y): P3[] => [[12, y, 1], [12, y, 3]])]} tone="dim" />
      <Box at={[4.5, 4.5, 4]} s={[3, 3, 4]} acc="top" />
    </Glyph>
  );
}

/** Blades in Blue: a sword planted point-down on a ground plate, the crossguard lit. */
export function Blade({ size }: P) {
  return (
    <Glyph size={size}>
      <Wire p={[[[3, 3, 0], [9, 3, 0], [9, 9, 0], [3, 9, 0], [3, 3, 0]]]} tone="dim" />
      <Face p={[[6, 6, 0], [5, 6, 1.5], [5, 6, 7], [7, 6, 7], [7, 6, 1.5]]} />
      <Box at={[3, 5.5, 7]} s={[6, 1, 1]} acc="all" />
      <Wire p={[[[6, 6, 8], [6, 6, 10.5]]]} />
    </Glyph>
  );
}

/** The ACE paper: a stack of pages, ruled on top, a citation stamp lit. */
export function Paper({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[2, 1, 0]} s={[8, 10, 2]} />
      <Wire p={[[[2, 11, 1], [10, 11, 1], [10, 1, 1]]]} tone="dim" />
      <Wire p={[3, 5, 7].map((y) => [[3.5, y, 2], [8.5, y, 2]])} tone="dim" />
      <Face p={[[6.5, 8.5, 2], [8.5, 8.5, 2], [8.5, 10, 2], [6.5, 10, 2]]} acc />
    </Glyph>
  );
}

/** Coats of Arms: a strategy board, a city tower and a unit on it, the tile it can reach lit. */
export function Board({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]]} top />
      <Wire p={[3, 6, 9].flatMap((k): P3[][] => [[[k, 0, 0], [k, 12, 0]], [[0, k, 0], [12, k, 0]]])} tone="dim" />
      <Face p={[[6, 3, 0], [9, 3, 0], [9, 6, 0], [6, 6, 0]]} top acc />
      <Box at={[0.75, 3.75, 0]} s={[1.5, 1.5, 6]} />
      <Box at={[3.75, 6.75, 0]} s={[1.5, 1.5, 2.5]} acc="top" />
    </Glyph>
  );
}
