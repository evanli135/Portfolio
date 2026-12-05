import { inbound, outbound, policy } from '../field-data';

// The traffic around the name box. From the right, machine code is read upward, bytes to assembly to syscall to the
// application call it serves, and the fence admits or stops it by that intent. From the top, the mirror: calls made
// inside the box go down to a syscall and out as a TCP SYN, unless the fence stops them first.
// Inputs vary by lane; every rule below is fixed, so each step can be checked by eye.
// Deterministic, so both layers draw the same field. All text sits in data-t and is drawn by CSS, so no layer counts it.

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;
type Band = { f: number; t: string };
type Pkt = { forms: string[]; deny: boolean; mem: string }; // mem: what the lens shows, the packet as bytes at an address

/* The ladder's rules. */
// x86-64 encodings of the instruction forms the inputs use (checked against clang + objdump). push takes an imm8.
const ENCODE: [RegExp, (n: number) => number[]][] = [
  [/^xor eax, eax$/, () => [0x31, 0xc0]],
  [/^mov eax, (\d+)$/, (n) => [0xb8, ...[0, 8, 16, 24].map((s) => (n >>> s) & 255)]],
  [/^push (\d+)$/, (n) => [0x6a, n]],
  [/^pop rax$/, () => [0x58]],
  [/^syscall$/, () => [0x0f, 0x05]],
];
function encode(ins: string) {
  for (const [re, bytes] of ENCODE) {
    const m = ins.match(re);
    if (m) return bytes(Number(m[1]));
  }
  throw new Error(`field: no encoding for "${ins}"`);
}
const hex = (asm: string[]) => asm.flatMap(encode).map((b) => b.toString(16).padStart(2, '0')).join(' ');

// The syscall is whatever rax holds when `syscall` runs.
function sysno(asm: string[]) {
  let rax = 0;
  const stack: number[] = [];
  for (const ins of asm) {
    const [op, a, b] = ins.split(/,? /);
    if (op === 'xor') rax = 0;
    else if (op === 'mov') rax = Number(b);
    else if (op === 'push') stack.push(Number(a));
    else if (op === 'pop') rax = stack.pop() ?? 0;
  }
  return rax;
}

// Linux x86-64 syscall numbers: the kernel's view of the call, and the application call it serves.
const SYSCALLS: Record<number, { sig: string; app: string }> = {
  0: { sig: 'read(fd, buf, n)', app: 'tool.read' },
  1: { sig: 'write(fd, buf, n)', app: 'tool.write' },
  42: { sig: 'connect(fd, addr, len)', app: 'net.fetch' },
  59: { sig: 'execve(path, argv, envp)', app: 'agent.exec' },
};
const sigOf = (app: string) => Object.values(SYSCALLS).find((s) => s.app.split('.')[0] === app.split('.')[0])!.sig;

// Judged on the intent, not the bytes: the same read is fine for notes.md and stopped for .env.
function allowed(app: string, arg: string) {
  if (app.startsWith('net.')) return policy.hosts.includes(arg);
  if (app === 'agent.exec') return policy.programs.includes(arg);
  return !policy.secrets.includes(arg);
}

// Under the lens every packet is what the machine holds: its bytes at an address. Inbound code sits in a mapped
// buffer it arrived in; outbound calls are the stub in the box's own text segment that makes the syscall.
const IN_BASE = 0x7f3c2a00, OUT_BASE = 0x401000;
const at = (base: number, k: number, bytes: string) => `0x${(base + k * 0x40).toString(16)}: ${bytes}`;
const noOf = (app: string) => Number(Object.keys(SYSCALLS).find((n) => SYSCALLS[+n].app.split('.')[0] === app.split('.')[0]));

function inPacket({ asm, arg }: { asm: string[]; arg: string }, k: number): Pkt {
  const { sig, app } = SYSCALLS[sysno(asm)];
  return { forms: [hex(asm), asm.join('; '), sig, `${app}(${arg})`], deny: !allowed(app, arg), mem: at(IN_BASE, k, hex(asm)) };
}
function outPacket({ app, host }: { app: string; host: string }, k: number): Pkt {
  const deny = !allowed(app, host);
  const mem = at(OUT_BASE, k, hex([`mov eax, ${noOf(app)}`, 'syscall']));
  return { forms: deny ? [`${app}(${host})`] : [`${app}(${host})`, sigOf(app), '[S]'], deny, mem };
}

/* Timing. Each lane alternates two packets, so the keyframes in field.css cover two cycles. */
const IN_CYCLE = 13;
const OUT_CYCLE = 10;
// Fraction of the rail from the fence. field.css crosses inbound bands at 40 * (1 - f)%, outbound at 10 + 32f%.
const IN_BANDS: Band[] = [{ f: 1, t: 'bytes' }, { f: 0.72, t: 'asm' }, { f: 0.46, t: 'syscall' }, { f: 0.2, t: 'intent' }];
const OUT_BANDS: Band[] = [{ f: 0, t: 'intent' }, { f: 0.36, t: 'syscall' }, { f: 0.72, t: 'wire' }];
// Reduced motion freezes lane i's first packet here, so the still frame shows each stage once.
const IN_STILL = [6, 16, 27, 44];
const OUT_STILL = [5, 26, 35];

/** Two packets per lane, half a lane cycle apart. Lanes step by the golden ratio, so no two run in phase. */
function laneTiming(lane: number, cycle: number, still: number[], seed: number) {
  const base = -(((lane * 0.618 + seed) % 1) * cycle * 2);
  const frozen = -(still[lane] / 100) * cycle * 2;
  return [0, 1].map((n) => ({ '--dl': `${(base - n * cycle).toFixed(2)}s`, '--still': `${(frozen - n * cycle).toFixed(2)}s` }) as Vars);
}

function Bands({ bands, axis }: { bands: Band[]; axis: 'x' | 'y' }) {
  return bands.map((b) => <span key={b.t} className={`band ${axis}`} data-t={b.t} data-edge={b.f % 1 === 0 || undefined} style={{ '--f': b.f } as Vars} />);
}

/** One packet: its forms stacked, each shown while the packet is in that stage. */
function Packet({ p, style }: { p: Pkt; style: Vars }) {
  return (
    <span className="pkw" data-fate={p.deny ? 'deny' : 'allow'} style={style}>
      <span className="mv an">
        {p.forms.map((t, i) => <span key={i} className="f an" data-s={i} data-t={t} data-mem={p.mem} />)}
      </span>
    </span>
  );
}

function Rail({ side, cycle, bands, lanes }: { side: 'r' | 't'; cycle: number; bands: Band[]; lanes: { pkts: Pkt[]; timing: Vars[] }[] }) {
  return (
    <span className={`rail ${side}`} style={{ '--dur': `${cycle * 2}s` } as Vars}>
      <Bands bands={bands} axis={side === 'r' ? 'x' : 'y'} />
      {lanes.map((l, i) => (
        <span key={i} className={`lane ${side}`} data-m={i} style={{ '--k': i / (lanes.length - 1) } as Vars}>
          {l.pkts.map((p, n) => <Packet key={n} p={p} style={l.timing[n]} />)}
        </span>
      ))}
    </span>
  );
}

const pairs = <T,>(xs: T[]) => Array.from({ length: xs.length / 2 }, (_, i) => [xs[2 * i], xs[2 * i + 1]]);
const IN_LANES = pairs(inbound.map(inPacket)).map((pkts, i) => ({ pkts, timing: laneTiming(i, IN_CYCLE, IN_STILL, 0.1) }));
const OUT_LANES = pairs(outbound.map(outPacket)).map((pkts, i) => ({ pkts, timing: laneTiming(i, OUT_CYCLE, OUT_STILL, 0.3) }));

/** The traffic around the name box. Rendered inside .fence by Hero; both layers draw it. */
export function Field() {
  return (
    <div className="field" aria-hidden="true" data-prov="untrusted" data-prov-label="untrusted code: read up to its intent, checked at the fence">
      <Rail side="t" cycle={OUT_CYCLE} bands={OUT_BANDS} lanes={OUT_LANES} />
      <Rail side="r" cycle={IN_CYCLE} bands={IN_BANDS} lanes={IN_LANES} />
    </div>
  );
}
