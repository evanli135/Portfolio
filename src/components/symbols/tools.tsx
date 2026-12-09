import { Glyph } from './Glyph';
import { Block, Cyl, Dot, Frame, Line, Plate, Ring, Tube } from './skills';
import type { ToolIconId } from '../../skills-data';
// Official logos: path data from simple-icons (CC0); the marks themselves are trademarks of their owners.
import {
  siAnthropic, siC, siCplusplus, siDocker, siGnubash, siLangchain, siModelcontextprotocol, siNvidia, siOpentelemetry,
  siPostgresql, siPydantic, siPython, siQemu, siRedis, siRust, siSqlite, siTypescript, siWireshark,
  type SimpleIcon,
} from 'simple-icons';

// Tools with an official logo show it (LOGOS); the rest get a small isometric blueprint mark of what they do, never letters.
// Glyphs: 20-unit view, ground center at (10, 13.5); footprints stay within ±5 units and about 8 units tall, so the set shares one scale.

type Icons = Partial<Record<ToolIconId, React.ReactElement>>;

const HARNESS: Icons = {
  // Two agents, a task handed across between them.
  a2a: <><Block at={[-5.5, -1.5, 0]} s={[3, 3, 6]} /><Line pts={[[-2.5, 0, 3.5], [2.5, 0, 3.5]]} c="g-acc" /><Dot p={[0, 0, 3.5]} r={0.9} acc /><Block at={[2.5, -1.5, 0]} s={[3, 3, 6]} acc /></>,
  // A workflow: three steps on a rail, the running one lit.
  mastra: <><Plate at={[-5.5, -1.5, 0]} w={11} d={3} c="g-dim" /><Line pts={[[-3, 0, 1.5], [3, 0, 1.5]]} c="g-dim" /><Block at={[-5, -1, 0]} s={[2.4, 2, 3]} /><Block at={[-1.2, -1, 0]} s={[2.4, 2, 3]} acc /><Block at={[2.6, -1, 0]} s={[2.4, 2, 3]} /></>,
  // Points in a vector space, a query's nearest neighbors ringed.
  faiss: <><Plate at={[-5, -5, 0]} w={10} d={10} />{[[-3, -3], [-3.5, 2.5], [3, -3.5], [3.5, 3], [-0.5, 3.8]].map(([x, y]) => <Dot key={`${x}${y}`} p={[x, y, 0]} r={0.6} />)}<Ring c={[0.8, 0.3, 0]} r={2.4} cls="g-acc" /><Dot p={[0.8, 0.3, 0]} r={0.75} acc /><Dot p={[2.2, -1, 0]} r={0.6} /><Dot p={[-0.6, 1.6, 0]} r={0.6} /></>,
  // A store whose top holds embeddings, one lit.
  chroma: <><Cyl c={[0, 0, 0]} r={4.5} h={6} />{[[-2, -1.2], [1.6, -1.6], [-0.6, 1.8], [2, 1.4]].map(([x, y], i) => <Dot key={i} p={[x, y, 6]} r={0.6} acc={i === 1} />)}</>,
  // Memories filed upright, one drawn out.
  mem0: <>{[-4.5, -1.5, 1.5].map((x) => <Block key={x} at={[x, -4, 0]} s={[1.3, 8, 6]} acc={x === -1.5} />)}</>,
};

const SEC: Icons = {
  // A model on bedrock, walled in on two sides.
  bedrock: <><Block at={[-5, -5, 0]} s={[10, 10, 2]} /><Block at={[-5, -5, 2]} s={[10, 1.2, 4]} acc /><Block at={[-5, -3.8, 2]} s={[1.2, 8.8, 4]} acc /><Block at={[-1, -1, 2]} s={[3.5, 3.5, 3.5]} /></>,
  // A sheet of source under a lens, one line flagged.
  sast: <><Block at={[-5, -5, 0]} s={[10, 10, 1]} />{[-3, 0, 3].map((y) => <Line key={y} pts={[[-3.5, y, 1], [y === 0 ? 3.5 : 2, y, 1]]} c={y === 0 ? 'g-acc' : 'g-dim'} />)}<Ring c={[1.5, 0, 4.5]} r={2.6} cls="g-acc" /><Line pts={[[1.5, 0, 1], [1.5, 0, 4.5]]} c="g-dim" /></>,
  // A process caged in its sandbox.
  sandbox: <><Plate at={[-4.5, -4.5, 0]} w={9} d={9} c="g-dim" /><Frame at={[-4.5, -4.5, 0]} s={[9, 9, 8]}><Block at={[-1.5, -1.5, 0]} s={[3, 3, 3]} acc /></Frame></>,
  // A test grid, one case flagged.
  promptfoo: <><Plate at={[-5, -5, 0]} w={10} d={10} /><Line pts={[[-5, -1.67, 0], [5, -1.67, 0]]} c="g-dim" /><Line pts={[[-5, 1.67, 0], [5, 1.67, 0]]} c="g-dim" /><Line pts={[[-1.67, -5, 0], [-1.67, 5, 0]]} c="g-dim" /><Line pts={[[1.67, -5, 0], [1.67, 5, 0]]} c="g-dim" /><Block at={[1.67, -1.67, 0]} s={[3.33, 3.33, 3]} acc /></>,
  // A probe touching a target.
  garak: <><Block at={[-3, -3, 0]} s={[6, 6, 6]} /><Line pts={[[0, 3, 3], [-1, 10, 9]]} c="g-acc" /><Dot p={[0, 3, 3]} r={0.9} acc /></>,
};

const PINS = [-2.5, 0, 2.5];
const OS: Icons = {
  // A chip: pins out of the package, the die lit.
  asm: <>{PINS.map((v) => <Line key={`r${v}`} pts={[[4, v, 0.8], [5.8, v, 0.8]]} />)}{PINS.map((v) => <Line key={`l${v}`} pts={[[v, 4, 0.8], [v, 5.8, 0.8]]} />)}<Block at={[-4, -4, 0]} s={[8, 8, 1.6]} /><Block at={[-2, -2, 1.6]} s={[4, 4, 0.8]} acc /></>,
  // A memory row missing one cell, the leaked block beside it.
  valgrind: <><Plate at={[1.5, -3, 0]} w={2.2} d={3} c="g-dim" />{[-6, -3.5, -1].map((x) => <Block key={x} at={[x, -3, 0]} s={[2.2, 3, 2.5]} />)}<Block at={[1, 2, 0]} s={[2.2, 2.2, 2.2]} acc /></>,
  // Groups nested in a root, each filled to its own limit.
  cgroups: <><Block at={[-5, -5, 0]} s={[10, 10, 1.2]} /><Frame at={[-4, -4, 1.2]} s={[3.5, 8, 6]}><Block at={[-4, -4, 1.2]} s={[3.5, 8, 3]} /></Frame><Frame at={[0.5, -4, 1.2]} s={[3.5, 8, 6]}><Block at={[0.5, -4, 1.2]} s={[3.5, 8, 4.5]} acc /></Frame></>,
  // Random inputs thrown at a target.
  libfuzzer: <><Block at={[-6, 4, 5]} s={[1.5, 1.5, 1.5]} /><Block at={[-4, 7, 1]} s={[1.5, 1.5, 1.5]} /><Block at={[-1, -3, 0]} s={[6, 6, 5]} /><Block at={[-2.5, 3.5, 2.5]} s={[1.5, 1.5, 1.5]} acc /></>,
};

const NET: Icons = {
  // Two endpoints and the three-way handshake zig-zagging between them, the SYN-ACK lit.
  tcpip: <><Block at={[-6, -1, 0]} s={[2, 2, 8]} /><Line pts={[[-4, 0, 7], [4, 0, 5]]} /><Line pts={[[4, 0, 5], [-4, 0, 3]]} c="g-acc" /><Line pts={[[-4, 0, 3], [4, 0, 1]]} /><Block at={[4, -1, 0]} s={[2, 2, 8]} /></>,
  // A name tree: a root over three zones, one resolved.
  dns: <><Line pts={[[0, 0, 6], [-4.5, 0, 2]]} c="g-dim" /><Line pts={[[0, 0, 6], [0, -4.5, 2]]} c="g-dim" /><Line pts={[[0, 0, 6], [3, 3, 2]]} c="g-acc" /><Block at={[-5.5, -1, 0]} s={[2, 2, 2]} /><Block at={[-1, -5.5, 0]} s={[2, 2, 2]} /><Block at={[-1, -1, 6]} s={[2, 2, 2]} /><Block at={[2, 2, 0]} s={[2, 2, 2]} acc /></>,
  // A boom gate across a lane.
  acl: <><Line pts={[[-6, 2, 0], [7, 2, 0]]} c="g-dim" /><Block at={[-5, -1, 0]} s={[2, 2, 6]} /><Block at={[-3, -0.5, 4.5]} s={[9, 1, 1]} acc /></>,
  // Protocol layers stacked by hand.
  scapy: <><Block at={[-5, -5, 0]} s={[10, 10, 1.5]} /><Block at={[-4, -4, 2.5]} s={[8, 8, 1.5]} /><Block at={[-3, -3, 5]} s={[6, 6, 1.5]} acc /></>,
  // Two gateways and the sealed tunnel between them.
  ipsec: <><Block at={[-6.5, -1.5, 0]} s={[2.5, 3, 5]} /><Tube x0={-4} x1={4} y={0} z={2.5} r={1.4} acc /><Block at={[4, -1.5, 0]} s={[2.5, 3, 5]} /></>,
};

const LANG: Icons = {
  // A table store.
  sql: <><Cyl c={[0, 0, 0]} r={4.5} h={7} /><path d="M-5.51 -3.5A5.51 3.18 0 0 0 5.51 -3.5" className="g-acc" /></>,
};

const GLYPHS = { ...HARNESS, ...SEC, ...OS, ...NET, ...LANG } as Record<ToolIconId, React.ReactElement>;

const LOGOS: Partial<Record<ToolIconId, SimpleIcon>> = {
  python: siPython, rust: siRust, c: siC, cpp: siCplusplus, ts: siTypescript,
  mcp: siModelcontextprotocol, anthropic: siAnthropic, pydantic: siPydantic, langchain: siLangchain, otel: siOpentelemetry,
  nemo: siNvidia,
  postgres: siPostgresql, sqlite: siSqlite, redis: siRedis, wireshark: siWireshark,
  bash: siGnubash, docker: siDocker, qemu: siQemu,
};

/** A tool's mark on the Skills tab: its official logo in phosphor monochrome, else a blueprint glyph. */
export function ToolIcon({ id, size = 32 }: { id: ToolIconId; size?: number }) {
  const logo = LOGOS[id];
  if (logo) {
    return (
      <svg className="sk-logo" width={size - 6} height={size - 6} viewBox="0 0 24 24" aria-hidden>
        <path d={logo.path} />
      </svg>
    );
  }
  return <Glyph size={size} view={20}><g transform="translate(10 13.5)">{GLYPHS[id]}</g></Glyph>;
}
