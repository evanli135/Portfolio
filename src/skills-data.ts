// Skills tab content: exactly the résumé's skills section, one group per line.
// Rendered by components/Skills.tsx: one small isometric graphic (symbols/skills.tsx) per group, then a square tile per tool (symbols/tools.tsx).

export type DisplayId = 'harness' | 'os' | 'net' | 'ml' | 'lang';
export type ToolIconId =
  | 'mcp' | 'langchain' | 'bedrock' | 'nemo' | 'promptfoo' | 'garak' | 'otel' | 'atlas'
  | 'asm' | 'bash' | 'docker' | 'valgrind' | 'gdb' | 'qemu' | 'cgroups' | 'libfuzzer'
  | 'wireshark' | 'dot1x' | 'acl' | 'scapy' | 'zeek' | 'tunnel'
  | 'numpy' | 'sklearn' | 'pytorch' | 'hf' | 'vllm'
  | 'python' | 'c' | 'cpp' | 'rust' | 'ts' | 'sql';

import type { Hue } from './data';

export type Tool = { name: string; icon: ToolIconId };
/** Where Evan used a tool: an entry elsewhere on the site, opened by its tab and file. */
export type Use = { at: string; what: string; tab: string; file: string };
export type SkillGroup = {
  id: DisplayId;
  title: string;
  hue: Hue;
  summary: string; // not rendered yet
  tools: Tool[];
};

const tool = (name: string, icon: ToolIconId): Tool => ({ name, icon });

export const skillGroups: SkillGroup[] = [
  // TODO(evan): confirm each summary clause.
  {
    id: 'lang',
    hue: 'cyan',
    title: 'Programming Languages',
    summary: 'Systems code in C and Rust; product code in TypeScript, Python, and SQL.',
    tools: [tool('Python', 'python'), tool('C', 'c'), tool('C++', 'cpp'), tool('Rust', 'rust'), tool('TypeScript', 'ts'), tool('SQL', 'sql')],
  },
  {
    id: 'harness',
    hue: 'green',
    title: 'Agent Harness',
    summary: 'Building the guarded layer between agents and their tools, then red-teaming it.',
    tools: [
      tool('MCP', 'mcp'), tool('LangChain', 'langchain'), tool('Bedrock Guardrails', 'bedrock'), tool('NeMo Guardrails', 'nemo'),
      tool('Promptfoo', 'promptfoo'), tool('Garak', 'garak'), tool('OpenTelemetry', 'otel'), tool('MITRE ATLAS', 'atlas'),
    ],
  },
  {
    id: 'os',
    hue: 'yellow',
    title: 'Operating Systems',
    summary: 'Debugging and isolating code down to the instruction and the container wall.',
    tools: [
      tool('x86-64 ASM', 'asm'), tool('Bash', 'bash'), tool('Docker', 'docker'), tool('Valgrind', 'valgrind'),
      tool('GDB', 'gdb'), tool('QEMU', 'qemu'), tool('cgroups v2', 'cgroups'), tool('libFuzzer', 'libfuzzer'),
    ],
  },
  {
    id: 'net',
    hue: 'violet',
    title: 'Computer Networks',
    summary: 'Controlling who gets on the wire, and capturing what crosses it.',
    tools: [
      tool('Wireshark', 'wireshark'), tool('802.1X', 'dot1x'), tool('ACLs', 'acl'),
      tool('Scapy', 'scapy'), tool('Zeek', 'zeek'), tool('IPsec/WireGuard', 'tunnel'),
    ],
  },
  {
    id: 'ml',
    hue: 'pink',
    title: 'Machine Learning',
    summary: 'From arrays and classic models to serving open weights.',
    tools: [tool('NumPy', 'numpy'), tool('scikit-learn', 'sklearn'), tool('PyTorch', 'pytorch'), tool('Hugging Face', 'hf'), tool('vLLM', 'vllm')],
  },
];

// Opened from a tile: what each tool is, and where Evan used it (the résumé, plus his own list from 2026-12-04).
// Where he named the tool and place but not the detail, the wording is inferred and marked TODO(evan).
const KEYSIGHT = { at: 'Keysight', tab: 'work', file: 'keysight.log' };
const VESTMARK = { at: 'Vestmark', tab: 'work', file: 'vestmark.log' };
const KHOURY = { at: 'Khoury NDS2 Lab', tab: 'work', file: 'khoury-nds2.log' };
const MATRIX = { at: 'Matrix Origin', tab: 'work', file: 'matrix-origin.log' };
const QUELTO = { at: 'Quelto', tab: 'projects', file: 'quelto/' };
const ANDAL = { at: 'Andal', tab: 'projects', file: 'andal/' };
const COATS = { at: 'Coats of Arms', tab: 'projects', file: 'coats-of-arms/' };

export const toolInfo: Record<ToolIconId, { about: string; used?: Use[] }> = {
  python: { about: 'General-purpose language; the default for ML, tooling, and glue code.', used: [
    { ...KEYSIGHT, what: 'Agentic engineering: the MCP orchestration layer and agent workflows' }, // TODO(evan): confirm detail
    { ...KHOURY, what: "ACE's context management, abstract planning, and static checking" },
    { ...ANDAL, what: 'CPython bindings for the C storage engine' }] },
  c: { about: 'Systems language with manual memory and direct access to the machine.', used: [
    { ...ANDAL, what: 'Columnar storage engine from scratch, with WAL recovery and partition pruning' }] },
  cpp: { about: 'C with classes, templates, and RAII, for performance-critical systems.', used: [
    { ...COATS, what: 'Turn-based strategy game in C++17 and Raylib' }] },
  rust: { about: 'Systems language whose ownership rules make memory safety a compile-time check.', used: [
    { ...VESTMARK, what: 'Prototypes for proactive agentic system design' },
    { ...QUELTO, what: 'Rust/WASM game engine: software rendering and deterministic physics' }] },
  ts: { about: 'JavaScript with static types, for web apps, servers, and tooling.', used: [
    { ...VESTMARK, what: 'Repository layer made 150% faster through parallelization' },
    { ...QUELTO, what: 'Agentic compilation framework in TypeScript/Electron' }] },
  sql: { about: 'The query language of relational databases.', used: [
    { ...KEYSIGHT, what: 'Stored user preferences for the agent workflows' }, // TODO(evan): confirm detail
    { ...VESTMARK, what: 'Restructured repository-layer queries' },
    { ...MATRIX, what: 'NL-to-SQL pipeline, 40% more accurate on 1K+ production queries' }] },
  mcp: { about: 'Model Context Protocol: an open standard for connecting agents to tools and data.', used: [
    { ...KEYSIGHT, what: 'Unified MCP orchestration layer across BreakingPoint and CyPerf' }] },
  langchain: { about: 'Framework for composing LLM calls, tools, retrieval, and agents.', used: [
    { ...KHOURY, what: "ACE's context management, planning, and static checking" }] },
  bedrock: { about: "AWS's configurable safeguards for LLM apps: denied topics, content filters, PII redaction.", used: [
    { ...VESTMARK, what: 'Agent security: guardrails on the agent harness' }] },
  nemo: { about: "NVIDIA's open-source toolkit for programmable rails around LLM conversations." },
  promptfoo: { about: 'Open-source test runner for evaluating and red-teaming LLM apps.' },
  garak: { about: 'LLM vulnerability scanner that probes models for jailbreaks, injection, and leakage.' },
  otel: { about: 'Vendor-neutral standard for traces, metrics, and logs.', used: [
    { ...VESTMARK, what: "Agent observability: telemetry for the agent harness" }] },
  atlas: { about: "MITRE's knowledge base of adversary tactics and techniques against AI systems.", used: [
    { ...KHOURY, what: 'Threat modeling for the attacks on LLM agent systems' }] }, // TODO(evan): confirm detail
  asm: { about: 'The instruction set of 64-bit Intel and AMD processors, read and written by hand.' },
  bash: { about: 'The standard Unix shell and its scripting language.', used: [
    { ...KHOURY, what: 'Scripted and ran the security experiments' }] }, // TODO(evan): confirm detail
  docker: { about: 'Packages software into containers that share the host kernel but run isolated.', used: [
    { ...VESTMARK, what: 'Containerized the agent harness services' }, // TODO(evan): confirm detail
    { ...KHOURY, what: "ACE's context management, planning, and static checking" }] },
  valgrind: { about: 'Instrumentation framework for finding memory errors and leaks.', used: [
    { ...COATS, what: 'Hunted memory errors and leaks in the game' }] }, // TODO(evan): confirm detail
  gdb: { about: 'The GNU debugger: breakpoints, stepping, and memory inspection for native code.' },
  qemu: { about: 'Machine emulator and virtualizer for whole systems and foreign architectures.' },
  cgroups: { about: 'Linux control groups: per-group limits on CPU, memory, and I/O, in one unified tree.' },
  libfuzzer: { about: "LLVM's in-process, coverage-guided fuzzing engine." },
  wireshark: { about: 'Packet capture and protocol analyzer.', used: [
    { ...KEYSIGHT, what: 'Packet inspection of test traffic' }] }, // TODO(evan): confirm detail
  dot1x: { about: 'Port-based network access control: a device authenticates before the switch port opens.' },
  acl: { about: 'Ordered allow and deny rules on routers, switches, and firewalls.', used: [
    { ...KEYSIGHT, what: 'Engineered ACL tooling control for agents: which tools each agent may call' }] }, // TODO(evan): confirm the clause after the colon
  scapy: { about: 'Python library for crafting, sending, sniffing, and dissecting packets.' },
  zeek: { about: 'Network security monitor that turns traffic into structured logs.' },
  tunnel: { about: 'Encrypted tunnels: IPsec at the IP layer, WireGuard as a minimal modern VPN.' },
  numpy: { about: 'N-dimensional arrays and vectorized math for Python.' },
  sklearn: { about: 'Classic machine learning in Python: regression, classification, clustering, evaluation.' },
  pytorch: { about: 'Deep learning framework with tensors, autograd, and GPU acceleration.' },
  hf: { about: 'Hub and libraries for open models, datasets, and tokenizers.', used: [
    { ...MATRIX, what: 'Accessed SQL-specific models for the NL-to-SQL pipeline' }] },
  vllm: { about: 'High-throughput engine for serving LLM inference.', used: [
    { ...KHOURY, what: 'Served local models for the experiments' }] },
};
