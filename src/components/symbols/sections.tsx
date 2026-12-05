import type { P3 } from './iso';
import { Glyph } from './Glyph';
import { Box, Face, Wire } from './parts';
import { Blade, Board, Campus, Chassis, Columns, Cube, Hive, Lattice, Ledger, Paper, Query } from './entries';
import { Automaton, BinTree, Classes, Consensus, Database, Lock, Memory, Network, Neural, Scatter } from './subjects';
import { Agent, Binding, Columnar, Fence, Gate, Kernel, Log, Prune, Script, Segments } from './features';

// The six section SYMBOLS for the index tree, the selection cursor, and the id -> symbol registry data.ts refers to.
// All are isometric wireframe objects on one ground plane (symbols/parts.tsx).
type P = { size?: number | string };

/** Work: a two-unit rack, one status light. */
function Work({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[1, 3, 0]} s={[10, 6, 7]} />
      <Wire p={[[[1, 9, 3.5], [11, 9, 3.5], [11, 3, 3.5]], [[2.5, 9, 5.25], [6, 9, 5.25]], [[2.5, 9, 1.75], [6, 9, 1.75]]]} />
      <Face p={[[8.5, 9, 4.75], [9.5, 9, 4.75], [9.5, 9, 5.75], [8.5, 9, 5.75]]} acc />
    </Glyph>
  );
}

/** Projects: a chip on a board, its front pins down. */
function Projects({ size }: P) {
  const pins: P3[][] = [4, 6, 8].flatMap((k) => [[[k, 9, 0], [k, 10.5, 0]], [[9, k, 0], [10.5, k, 0]]] as P3[][]);
  return (
    <Glyph size={size}>
      <Face p={[[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]]} top />
      <Wire p={pins} />
      <Box at={[3, 3, 0]} s={[6, 6, 1.5]} acc="top" />
    </Glyph>
  );
}

/** Education: a small columned building, the pediment lit. */
function Education({ size }: P) {
  const cols: P3[][] = [1.5, 4.5, 7.5, 10.5].map((x) => [[x, 10.5, 1], [x, 10.5, 6]]);
  const side: P3[][] = [1.5, 4.5, 7.5].map((y) => [[10.5, y, 1], [10.5, y, 6]]);
  return (
    <Glyph size={size}>
      <Box at={[0, 0, 0]} s={[12, 12, 1]} />
      <Wire p={[...cols, ...side]} />
      <Face p={[[0.5, 0.5, 6], [11.5, 0.5, 6], [11.5, 6, 8.5], [0.5, 6, 8.5]]} top />
      <Face p={[[0.5, 6, 8.5], [11.5, 6, 8.5], [11.5, 11.5, 6], [0.5, 11.5, 6]]} top />
      <Face p={[[11.5, 0.5, 6], [11.5, 11.5, 6], [11.5, 6, 8.5]]} acc />
    </Glyph>
  );
}

/** Skills: three stacked layer plates, the top one lit. */
function Skills({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[1, 1, 0]} s={[10, 10, 1]} />
      <Box at={[1, 1, 3]} s={[10, 10, 1]} />
      <Box at={[1, 1, 6]} s={[10, 10, 1]} acc="top" />
    </Glyph>
  );
}

// The writing sheet leans back: z rises toward its far edge.
const lean = (x: number, y: number): P3 => [x, y, (11 - y) / 2];

/** Writing: a leaning sheet, ruled, its corner folded over. */
function Writing({ size }: P) {
  const rules: P3[][] = [3, 5, 7].map((y) => [lean(3.5, y), lean(8.5, y)]);
  return (
    <Glyph size={size}>
      <Face p={[lean(2, 1), lean(10, 1), lean(10, 8), lean(7, 11), lean(2, 11)]} top />
      <Wire p={[...rules, [lean(3.5, 9), lean(5.5, 9)]]} tone="dim" />
      <Face p={[lean(10, 8), lean(7, 11), lean(7, 8)]} acc />
    </Glyph>
  );
}

/** Résumé: a card standing on edge, a lit photo block over ruled lines. */
function Resume({ size }: P) {
  const f = 6; // the card's front face, toward the viewer's left
  return (
    <Glyph size={size}>
      <Box at={[2, 5, 0]} s={[8, 1, 11]} />
      <Face p={[[3, f, 7], [5.5, f, 7], [5.5, f, 9.5], [3, f, 9.5]]} acc />
      <Wire p={[[[6.5, f, 9], [9, f, 9]], [[6.5, f, 7.5], [8.5, f, 7.5]], ...[5, 3.5, 2].map((z): P3[] => [[3, f, z], [9, f, z]])]} tone="dim" />
    </Glyph>
  );
}

// The cursor wedge lies in the plane facing the viewer: u runs screen-right, s toward the viewer.
const wedge = (u: number, z: number, s: number): P3 => [6 + u + s, 6 - u + s, z];

/** The selection cursor: a small wedge pointing at the open directory. */
export function Cursor({ size = 14 }: P) {
  return (
    <Glyph size={size}>
      <Face p={[wedge(-4, 8, -3), wedge(4, 4, -3), wedge(4, 4, 2), wedge(-4, 8, 2)]} top acc />
      <Face p={[wedge(-4, 8, 2), wedge(-4, 0, 2), wedge(4, 4, 2)]} acc />
    </Glyph>
  );
}

const SYMS = {
  work: Work, projects: Projects, education: Education, skills: Skills, writing: Writing, resume: Resume,
  chassis: Chassis, ledger: Ledger, lattice: Lattice, query: Query,
  cube: Cube, columns: Columns, hive: Hive, board: Board, campus: Campus, blade: Blade, paper: Paper,
  consensus: Consensus, memory: Memory, network: Network, lock: Lock, database: Database,
  neural: Neural, bintree: BinTree, scatter: Scatter, automaton: Automaton, classes: Classes,
  binding: Binding, log: Log, columnar: Columnar, segments: Segments, prune: Prune,
  script: Script, agent: Agent, gate: Gate, kernel: Kernel, fence: Fence,
};
export type SymId = keyof typeof SYMS;

/** Draws a symbol by its id from data.ts. */
export function Sym({ id, size }: { id: SymId; size?: number | string }) {
  const S = SYMS[id];
  return <S size={size} />;
}
