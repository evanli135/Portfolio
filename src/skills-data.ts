// Skills tab content: exactly the résumé's skills section (Resume_EL-9, 2026-12-08), one group per line.
// Rendered by components/Skills.tsx: one small isometric graphic (symbols/skills.tsx) per group, then a square tile per tool (symbols/tools.tsx).

export type DisplayId = 'lang' | 'harness' | 'sec' | 'net' | 'os';
export type ToolIconId =
  | 'python' | 'rust' | 'c' | 'cpp' | 'ts' | 'sql'
  | 'mcp' | 'a2a' | 'anthropic' | 'pydantic' | 'langchain' | 'mastra' | 'faiss' | 'chroma' | 'mem0' | 'otel'
  | 'bedrock' | 'nemo' | 'sast' | 'sandbox' | 'promptfoo' | 'garak'
  | 'postgres' | 'sqlite' | 'redis' | 'tcpip' | 'dns' | 'wireshark' | 'acl' | 'scapy' | 'ipsec'
  | 'asm' | 'bash' | 'docker' | 'valgrind' | 'qemu' | 'cgroups' | 'libfuzzer';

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
    summary: 'Systems code in Rust, C, and C++; product code in Python, TypeScript, and SQL.',
    tools: [tool('Python', 'python'), tool('Rust', 'rust'), tool('C', 'c'), tool('C++', 'cpp'), tool('TypeScript', 'ts'), tool('SQL', 'sql')],
  },
  {
    id: 'harness',
    hue: 'green',
    title: 'Agent Harness',
    summary: 'The layer around a model: tools, protocols, memory, retrieval, and traces.',
    tools: [
      tool('MCP', 'mcp'), tool('A2A', 'a2a'), tool('Anthropic SDK', 'anthropic'), tool('Pydantic', 'pydantic'), tool('LangChain', 'langchain'),
      tool('Mastra', 'mastra'), tool('FAISS', 'faiss'), tool('ChromaDB', 'chroma'), tool('Mem0', 'mem0'), tool('OpenTelemetry', 'otel'),
    ],
  },
  {
    id: 'sec',
    hue: 'pink',
    title: 'AI Security',
    summary: 'Guarding agents at runtime, sandboxing what they run, and red-teaming them.',
    tools: [
      tool('Bedrock Guardrails', 'bedrock'), tool('NeMo Guardrails', 'nemo'), tool('SAST', 'sast'),
      tool('OpenSandbox', 'sandbox'), tool('Promptfoo', 'promptfoo'), tool('Garak', 'garak'),
    ],
  },
  {
    id: 'net',
    hue: 'violet',
    title: 'Databases/Networks',
    summary: 'Where the data sits, and what crosses the wire to reach it.',
    tools: [
      tool('PostgreSQL', 'postgres'), tool('SQLite', 'sqlite'), tool('Redis', 'redis'), tool('TCP/IP', 'tcpip'), tool('DNS', 'dns'),
      tool('Wireshark', 'wireshark'), tool('ACLs', 'acl'), tool('Scapy', 'scapy'), tool('IPsec', 'ipsec'),
    ],
  },
  {
    id: 'os',
    hue: 'yellow',
    title: 'Systems Engineering',
    summary: 'Debugging and isolating code down to the instruction and the container wall.',
    tools: [
      tool('x86-64 ASM', 'asm'), tool('Bash', 'bash'), tool('Docker', 'docker'), tool('Valgrind', 'valgrind'),
      tool('QEMU', 'qemu'), tool('cgroups v2', 'cgroups'), tool('libFuzzer', 'libfuzzer'),
    ],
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
    { ...KHOURY, what: "ACE's context management, abstract planning, and sandboxed execution" },
    { ...ANDAL, what: 'CPython bindings for the C storage engine' }] },
  rust: { about: 'Systems language whose ownership rules make memory safety a compile-time check.', used: [
    { ...VESTMARK, what: 'Prototypes for proactive agentic system design' },
    { ...QUELTO, what: 'Rust/WASM game engine: software rendering and deterministic physics' }] },
  c: { about: 'Systems language with manual memory and direct access to the machine.', used: [
    { ...ANDAL, what: 'Columnar storage engine from scratch, with WAL recovery and partition pruning' }] },
  cpp: { about: 'C with classes, templates, and RAII, for performance-critical systems.', used: [
    { ...COATS, what: 'Turn-based strategy game in C++17 and Raylib' }] },
  ts: { about: 'JavaScript with static types, for web apps, servers, and tooling.', used: [
    { ...VESTMARK, what: 'Repository layer made 150% faster through parallelization' },
    { ...QUELTO, what: 'Agentic compilation framework in TypeScript/Electron' }] },
  sql: { about: 'The query language of relational databases.', used: [
    { ...KEYSIGHT, what: 'Stored user preferences for the agent workflows' }, // TODO(evan): confirm detail
    { ...VESTMARK, what: 'Restructured repository-layer queries' },
    { ...MATRIX, what: 'NL-to-SQL pipeline, 40% more accurate on 1K+ production queries' }] },

  mcp: { about: 'Model Context Protocol: an open standard for connecting agents to tools and data.', used: [
    { ...KEYSIGHT, what: 'Unified MCP orchestration layer across BreakingPoint and CyPerf' }] },
  a2a: { about: 'Agent2Agent: an open protocol for agents to discover each other and hand off tasks.' },
  anthropic: { about: "Anthropic's SDK for calling Claude models, with tool use and streaming.", used: [
    { ...KEYSIGHT, what: 'LLM integration for the MCP orchestration layer' },
    { ...VESTMARK, what: 'LLM integration for the financial agents' },
    { ...KHOURY, what: "LLM integration for ACE's planner and apps" }] }, // TODO(evan): confirm what each integration served
  pydantic: { about: 'Data validation from Python type hints, for typed tool inputs and model outputs.', used: [
    { ...KEYSIGHT, what: 'Typed schemas for the MCP tools' }, // TODO(evan): confirm detail
    { ...KHOURY, what: "Typed schemas for ACE's plans and app calls" }] }, // TODO(evan): confirm detail
  langchain: { about: 'Framework for composing LLM calls, tools, retrieval, and agents.', used: [
    { ...KHOURY, what: "ACE's context management, abstract planning, and sandboxed execution" }] },
  mastra: { about: 'TypeScript framework for agents, workflows, and agent memory.', used: [
    { ...VESTMARK, what: 'Working memory for financial agents' }] },
  faiss: { about: "Meta's library for fast similarity search over dense vectors.", used: [
    { ...KHOURY, what: 'Vector search for the agent systems under test' }] }, // TODO(evan): confirm detail
  chroma: { about: 'Open-source embedding database for retrieval.', used: [
    { ...KEYSIGHT, what: "Embedding store for the MCP server's RAG pipelines" }] },
  mem0: { about: 'A memory layer that gives agents long-term memory across sessions.' },
  otel: { about: 'Vendor-neutral standard for traces, metrics, and logs.', used: [
    { ...VESTMARK, what: 'Agent observability for financial agents' }] },

  bedrock: { about: "AWS's configurable safeguards for LLM apps: denied topics, content filters, PII redaction.", used: [
    { ...VESTMARK, what: 'Guardrails policies for financial agents' }] },
  nemo: { about: "NVIDIA's open-source toolkit for programmable rails around LLM conversations." },
  sast: { about: 'Static application security testing: finding vulnerabilities in source code without running it.', used: [
    { ...KHOURY, what: 'Static analysis in the security research' }] }, // TODO(evan): confirm detail
  sandbox: { about: 'A sandbox platform for running untrusted, AI-generated code in isolated environments.' },
  promptfoo: { about: 'Open-source test runner for evaluating and red-teaming LLM apps.' },
  garak: { about: 'LLM vulnerability scanner that probes models for jailbreaks, injection, and leakage.' },

  postgres: { about: 'Open-source relational database, standards-minded and extensible.', used: [
    { ...VESTMARK, what: 'The database behind the TypeScript repository layer' }] }, // TODO(evan): confirm detail
  sqlite: { about: 'A whole SQL database in one file, embedded in the app, no server.', used: [
    { ...KEYSIGHT, what: 'Agentic data retrieval' }] }, // TODO(evan): Evan named the use, not the place; Keysight is a guess
  redis: { about: 'In-memory key-value store for caches, queues, and fast shared state.' },
  tcpip: { about: "The internet's core protocols: IP routes packets, TCP turns them into a reliable stream.", used: [
    { ...KEYSIGHT, what: 'Network test provisioning on BreakingPoint and CyPerf' }] }, // TODO(evan): confirm detail
  dns: { about: "The internet's naming system: it resolves host names to addresses.", used: [
    { ...KEYSIGHT, what: 'Network test provisioning on BreakingPoint and CyPerf' }] }, // TODO(evan): confirm detail
  wireshark: { about: 'Packet capture and protocol analyzer.', used: [
    { ...KEYSIGHT, what: 'Packet inspection of test traffic' }] }, // TODO(evan): confirm detail
  acl: { about: 'Ordered allow and deny rules on routers, switches, and firewalls.', used: [
    { ...KEYSIGHT, what: 'Engineered ACL tooling control for agents: which tools each agent may call' }] }, // TODO(evan): confirm the clause after the colon
  scapy: { about: 'Python library for crafting, sending, sniffing, and dissecting packets.' },
  ipsec: { about: 'Encrypts and authenticates traffic at the IP layer, for site-to-site and VPN tunnels.' },

  asm: { about: 'The instruction set of 64-bit Intel and AMD processors, read and written by hand.' },
  bash: { about: 'The standard Unix shell and its scripting language.', used: [
    { ...VESTMARK, what: 'General scripting' },
    { ...KHOURY, what: 'Scripted and ran the security experiments' }] }, // TODO(evan): confirm detail
  docker: { about: 'Packages software into containers that share the host kernel but run isolated.', used: [
    { ...VESTMARK, what: 'Containerized the agent harness services' }, // TODO(evan): confirm detail
    { ...KHOURY, what: "Sandboxed execution for ACE's apps" }] },
  valgrind: { about: 'Instrumentation framework for finding memory errors and leaks.', used: [
    { ...COATS, what: 'Hunted memory errors and leaks in the game' }] }, // TODO(evan): confirm detail
  qemu: { about: 'Machine emulator and virtualizer for whole systems and foreign architectures.' },
  cgroups: { about: 'Linux control groups: per-group limits on CPU, memory, and I/O, in one unified tree.' },
  libfuzzer: { about: "LLVM's in-process, coverage-guided fuzzing engine." },
};
