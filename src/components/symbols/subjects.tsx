import type { P3 } from './iso';
import { Glyph } from './Glyph';
import { Arc, Box, Cyl, Face, Wire } from './parts';

// One small SYMBOL per coursework subject, on the same ground as the entry symbols (parts.tsx).
type P = { size?: number | string };

// Points in the upright plane that faces the viewer: u runs screen-right, z up.
const q = (u: number, z: number): P3 => [6 + u, 6 - u, z];

/** Distributed systems: three replicas wired together, the leader lit. */
export function Consensus({ size }: P) {
  return (
    <Glyph size={size}>
      <Wire p={[[[10, 2, 0], [2, 2, 0], [2, 10, 0]]]} />
      <Box at={[0.5, 0.5, 0]} s={[3, 3, 3]} acc="top" />
      <Box at={[8.5, 0.5, 0]} s={[3, 3, 3]} />
      <Box at={[0.5, 8.5, 0]} s={[3, 3, 3]} />
    </Glyph>
  );
}

/** Computer systems: memory laid out in frames, one page resident. */
export function Memory({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]]} top />
      <Wire p={[4, 8].flatMap((k): P3[][] => [[[k, 0, 0], [k, 12, 0]], [[0, k, 0], [12, k, 0]]])} tone="dim" />
      <Box at={[8, 4, 0]} s={[4, 4, 2]} acc="top" />
    </Glyph>
  );
}

/** Networks: two hosts on a wire, a packet in flight. */
export function Network({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[0, 4, 0]} s={[4, 4, 3]} />
      <Wire p={[[[4, 6, 1.5], [8, 6, 1.5]]]} />
      <Box at={[5.5, 5.5, 1]} s={[1, 1, 1]} acc="all" />
      <Box at={[8, 4, 0]} s={[4, 4, 3]} />
    </Glyph>
  );
}

/** Security: a padlock, the keyhole lit. */
export function Lock({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[2, 4, 0]} s={[8, 4, 6]} />
      <Wire p={[[[3.5, 6, 6], [3.5, 6, 9.5], [8.5, 6, 9.5], [8.5, 6, 6]]]} />
      <Wire p={[[[6, 8, 2], [6, 8, 4]]]} tone="acc" />
    </Glyph>
  );
}

/** Databases: a cylinder of stored rows, one band lit. */
export function Database({ size }: P) {
  return (
    <Glyph size={size}>
      <Cyl c={[6, 6]} z={0} h={6} r={4.5} />
      <Arc c={[6, 6]} z={2} r={4.5} />
      <Arc c={[6, 6]} z={4} r={4.5} tone="acc" />
    </Glyph>
  );
}

/** Machine learning: three inputs fanning into one neuron. */
export function Neural({ size }: P) {
  const ins = [1, 5, 9];
  return (
    <Glyph size={size}>
      <Wire p={ins.map((y): P3[] => [[1, y + 1, 1], [10, 6, 5]])} />
      {ins.map((y) => <Box key={y} at={[0, y, 0]} s={[2, 2, 2]} />)}
      <Box at={[9, 5, 4]} s={[2, 2, 2]} acc="all" />
    </Glyph>
  );
}

// The tree's nodes as [u, z] in the upright plane; edges join parent to child by index.
const NODES = [[0, 7], [-3.5, 3.5], [3.5, 3.5], [1.5, 0], [5.5, 0]];
const EDGES = [[0, 1], [0, 2], [2, 3], [2, 4]];

/** Algorithms: a binary tree, the root lit. */
export function BinTree({ size }: P) {
  const mid = (i: number) => q(NODES[i][0], NODES[i][1] + 1);
  return (
    <Glyph size={size}>
      <Wire p={EDGES.map(([a, b]) => [mid(a), mid(b)])} />
      {NODES.map(([u, z], i) => <Box key={i} at={[5 + u, 5 - u, z]} s={[2, 2, 2]} acc={i === 0 ? 'all' : undefined} />)}
    </Glyph>
  );
}

const PTS: P3[] = [[2, 9, 1.5], [7, 4, 4], [5, 7, 3], [10, 2, 5.5]];

/** Data science: points on stems over a ground plate, a fitted line lit. */
export function Scatter({ size }: P) {
  return (
    <Glyph size={size}>
      <Face p={[[0, 0, 0], [12, 0, 0], [12, 12, 0], [0, 12, 0]]} top />
      <Wire p={PTS.map(([x, y, z]): P3[] => [[x, y, 0], [x, y, z]])} tone="dim" />
      <Wire p={[[[1, 10, 1], [11, 1, 6]]]} tone="acc" />
      {PTS.map(([x, y, z]) => <Box key={x} at={[x - 0.5, y - 0.5, z - 0.5]} s={[1, 1, 1]} />)}
    </Glyph>
  );
}

/** Theory: two states and a transition, the accepting state ringed. */
export function Automaton({ size }: P) {
  return (
    <Glyph size={size}>
      <Cyl c={[3, 9]} z={0} h={1.5} r={3} />
      <Cyl c={[9, 3]} z={0} h={1.5} r={3} />
      <Wire p={[[q(-1.5, 1.5), q(-0.75, 3.5), q(0.75, 3.5), q(1.5, 1.5)], [q(0.5, 2), q(1.5, 1.5), q(1.5, 2.75)]]} />
      <Arc c={[9, 3]} z={1.5} r={1.75} full tone="acc" />
    </Glyph>
  );
}

/** Object-oriented design: a class over two subclasses, the base class lit. */
export function Classes({ size }: P) {
  return (
    <Glyph size={size}>
      <Box at={[0, 8, 0]} s={[4, 4, 2]} />
      <Box at={[8, 0, 0]} s={[4, 4, 2]} />
      <Wire p={[[[2, 10, 2], [2, 10, 3.5], [10, 2, 3.5], [10, 2, 2]], [[6, 6, 3.5], [6, 6, 7]]]} />
      <Box at={[4, 4, 7]} s={[4, 4, 2]} acc="top" />
    </Glyph>
  );
}
