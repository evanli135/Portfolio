// All site content. Add a job, paper, course, or post here without touching components.
// Anything Evan hasn't confirmed is a TODO(evan) comment next to it.
import type { SymId } from './components/symbols/sections';

export type Link = { label: string; href: string };

/** A piece of a sentence. `phase` ties it to a diagram node of the same id. */
export type Segment = { text: string; phase?: string };

export type Entry = {
  title: string;
  file: string; // its name in the index tree; a trailing '/' makes it a directory
  sym: SymId; // its symbol (components/symbols)
  org?: string;
  meta?: string; // dates · place
  diagram?: 'matrix' | 'ace' | 'vestmark' | 'keysight';
  figure?: Figure; // a real look at a project: a screenshot, or code from its README
  features?: Feature[]; // a project's feature bullets, each with its symbol
  body?: Segment[][]; // paragraphs
  code?: string;
  paper?: { venue: string; title: string; byline: string; note?: string; href: string };
  rowsTitle?: string;
  rows?: { tag?: string; name: string; detail: string; sym?: SymId }[]; // a compact list, like coursework
  links?: Link[];
  tags?: string[]; // small mono chips under the text
  pdf?: { src: string; title: string }; // shown inline in a viewer
  span?: Span; // a role's months, for the Work timeline
};

/** A role on the Work timeline: first and last month (YYYY-MM, inclusive), a short name, and its kind. */
export type Span = { from: string; to: string; short: string; kind: 'Internship' | 'Co-op' };

/** A feature bullet. `phase` ties it to a phrase in the body, so hovering either lights both. */
export type Feature = { sym: SymId; name: string; detail: string; phase?: string };
export type Figure =
  | { kind: 'image'; src: string; w: number; h: number; alt: string; caption: string }
  | { kind: 'code'; file: string; code: string; caption: string };

/** A section's accent; maps to a color token (styles/base.css, [data-hue]). */
export type Hue = 'green' | 'cyan' | 'violet' | 'pink' | 'yellow' | 'blue';
export type Category = { id: string; label: string; sym: SymId; hue: Hue; entries: Entry[] };

export const site = {
  name: 'Evan Li',
  line: 'Systems Engineer and Researcher focusing on Agentic Harnessing, AI Security, and Low Level Computing',
  // The tagline types out lead + one focus at a time; `line` is the still version (reduced motion, screen readers).
  lead: 'Systems Engineer and Researcher focusing on',
  focus: ['Agentic Harnessing', 'AI Security', 'Low Level Computing'],
  meta: ['From Westchester, NY', 'Based in Boston, MA', 'Incoming San Francisco, CA'],
  school: 'Northeastern CS, May 2027',
  url: 'https://www.evanli.org/',
  email: 'evanlie.737@gmail.com',
};

export const links: Link[] = [
  { label: 'Résumé', href: '/evan-li-resume.pdf' },
  { label: 'Scholar', href: 'https://www.evanli.org/scholar' },
  { label: 'GitHub', href: 'https://github.com/evanli135' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/evan-li-ff/' },
  { label: 'Email', href: `mailto:${site.email}` },
];

const t = (text: string, phase?: string): Segment => ({ text, phase });
const p = (text: string): Segment[] => [t(text)];

const ACE_PAPER = {
  venue: 'NDSS 2026',
  title: 'ACE: A Security Architecture for LLM-Integrated App Systems',
  byline: 'Co-first author with Tushin Mallick and Evan Rose · with William Robertson, Alina Oprea, Cristina Nita-Rotaru',
  note: 'Top-4 security venue · 86+ citations',
  href: 'https://arxiv.org/abs/2504.20984',
};

/** Floating shortcuts on the landing screen; `file` names the window. `tab` opens a section below instead of following a link. */
export type Shortcut = { label: string; file: string; href?: string; tab?: string };
export const shortcuts: Shortcut[] = [
  { label: 'Read my paper', file: 'ace-ndss26.pdf', href: ACE_PAPER.href },
  { label: 'See my résumé', file: 'resume.pdf', tab: 'resume' },
  { label: 'See my projects', file: 'projects/', tab: 'projects' },
];

const work: Category = {
  id: 'work',
  label: 'Work',
  sym: 'work',
  hue: 'green',
  entries: [
    {
      title: 'Software Engineer, R&D Networks',
      file: 'keysight.log',
      sym: 'chassis',
      org: 'Keysight Technologies',
      meta: 'Jun to Aug 2026 · Calabasas, CA',
      span: { from: '2026-06', to: '2026-08', short: 'Keysight', kind: 'Internship' },
      diagram: 'keysight',
      body: [
        p('Network test chassis are physical, shared, and can flood a lab, so an agent driving them needs a guarded interface.'),
        [
          t('Engineered '),
          t('a unified MCP orchestration layer across BreakingPoint and CyPerf', 'mcp'),
          t(' with guarded chassis and port management, '),
          t('context assembly and RAG pipelines', 'ctx'),
          t(' for test orchestration, and '),
          t('agentic workflows for test provisioning, firewall rules, bottleneck detection, and statistical and ML analysis', 'agent'),
          t('.'),
        ],
        p('Benchmark accuracy up 41%.'),
      ],
    },
    {
      title: 'Software Engineer, Agentic Systems',
      file: 'vestmark.log',
      sym: 'ledger',
      org: 'Vestmark',
      meta: 'Jan to Jun 2026 · Cambridge, MA',
      span: { from: '2026-01', to: '2026-06', short: 'Vestmark', kind: 'Co-op' },
      diagram: 'vestmark',
      body: [
        p('Financial services agents read outside news, keep working memory, and sit next to client data.'),
        [
          t('Engineered '),
          t('Bedrock Guardrails policies', 'guard'),
          t(', '),
          t('news ingestion jobs', 'ingest'),
          t(', '),
          t('Mastra working memory', 'memory'),
          t(', and '),
          t('OpenTelemetry', 'telemetry'),
          t(' for financial agents, and '),
          t('restructured the TypeScript repository layer', 'repo'),
          t(' with parallel, rewritten SQL queries.'),
        ],
        p('Found and fixed 12+ time-out, code leakage, and data race bugs in a penetration-test readiness review. Repository layer 150% faster.'),
      ],
    },
    {
      title: 'AI Security Researcher',
      file: 'khoury-nds2.log',
      sym: 'lattice',
      org: 'Khoury Network and Distributed Systems Security Lab',
      meta: 'Jan to Jun 2025 · Boston, MA',
      span: { from: '2025-01', to: '2025-06', short: 'Khoury NDS2 Lab', kind: 'Co-op' },
      diagram: 'ace',
      body: [
        p('Apps installed into an LLM agent can hijack it, through a poisoned description while it plans or a poisoned output while it runs.'),
        p('Red-teamed IsolateGPT and found config poisoning and return-channel attacks that break its isolation guarantees.'),
        [
          t('ACE '),
          t('builds an abstract plan from the trusted user query alone', 'abstract'),
          t(', '),
          t('maps it onto installed apps and statically checks it against lattice-based confidentiality policies', 'concrete'),
          t(', then '),
          t('executes it with data and capability barriers between apps', 'execute'),
          t('. Built on sockets, Python, Docker, and LangChain, with sandboxed execution.'),
        ],
        p('It blocked 100% of the evaluated prompt injections on InjecAgent.'),
      ],
      paper: ACE_PAPER,
    },
    {
      title: 'NLP Engineer',
      file: 'matrix-origin.log',
      sym: 'query',
      org: 'Matrix Origin',
      meta: 'Jul to Sep 2024 · San Francisco, CA',
      span: { from: '2024-07', to: '2024-09', short: 'Matrix Origin', kind: 'Internship' },
      diagram: 'matrix',
      body: [
        p('A model that turns a plain-English question into SQL is easy to demo and hard to trust.'),
        [
          t('Built an NL-to-SQL pipeline: '),
          t('few-shot prompting', 'fewshot'),
          t(', '),
          t('question decomposition', 'decompose'),
          t(', and '),
          t('refinement', 'refine'),
          t(' against '),
          t('production queries', 'db'),
          t('.'),
        ],
        p('40% more accurate than a vanilla LLM on 1K+ production queries.'),
      ],
    },
  ],
};

const projects: Category = {
  id: 'projects',
  label: 'Projects',
  sym: 'projects',
  hue: 'violet',
  entries: [
    {
      title: 'Quelto',
      file: 'quelto/',
      sym: 'cube',
      org: 'Agentic Game Engine',
      figure: {
        kind: 'image',
        src: '/projects/quelto-editor.jpg',
        w: 2000,
        h: 1263,
        alt: 'The Quelto editor: a pixel-art platformer stage in the center, the scene tree below it, the Player inspector and its Quelto Script on the right, and per-behavior ship statuses (off, outdated, not shipped) over the stage.',
        caption: 'The editor: the stage running on the Rust kernel, the inspector and Quelto Script, and each behavior’s ship status.',
      },
      features: [
        { sym: 'script', name: 'Quelto Script', detail: 'Developers declare rules, checkpoints and goals per behavior instead of writing game code.', phase: 'dsl' },
        { sym: 'agent', name: 'Incremental codegen', detail: 'An orchestrator diffs contract hashes against a lockfile; only changed nodes get an agent, each isolated to its own node.', phase: 'codegen' },
        { sym: 'gate', name: 'Headless verification', detail: 'cargo build, then every stage played headlessly. Compile errors and checkpoint breaks go back to the owning agent.', phase: 'verify' },
        { sym: 'kernel', name: 'Rust kernel', detail: 'A fixed 60 Hz deterministic tick, AABB physics and a software renderer, built to WASM for the editor and native for headless runs.', phase: 'kernel' },
        { sym: 'fence', name: 'Contract enforcement', detail: 'Behaviors are pure functions. The kernel enforces each contract’s reads, writes and emits; a fault drops only that delta.', phase: 'enforce' },
      ],
      body: [
        [
          t('A '),
          t('game engine from scratch in Rust and WebAssembly', 'kernel'),
          t(', with software rendering, deterministic physics, and '),
          t('behavioral contract enforcement', 'enforce'),
          t('.'),
        ],
        [
          t('An agentic compiler on top: '),
          t('a custom DSL', 'dsl'),
          t(', '),
          t('incremental code generation', 'codegen'),
          t(', and '),
          t('headless verification', 'verify'),
          t(' in TypeScript and Electron.'),
        ],
      ],
      tags: ['Rust', 'WASM', 'TypeScript', 'Electron'],
      links: [{ label: 'quelto.io', href: 'https://quelto.io' }],
    },
    {
      title: 'Andal',
      file: 'andal/',
      sym: 'columns',
      org: 'Embedded Event Store',
      figure: {
        kind: 'code',
        file: 'quickstart.py',
        code: `import andal

# Open or create a store
store = andal.EventStore("./data")

# Track events (kwargs become properties)
store.track("page_view", user_id=123, page="/pricing")
store.track("click", user_id=123, button="signup")
store.track("purchase", user_id=123, amount=99.99)

# Query events
results = store.filter(event_type="purchase", user_id=123)
for event in results:
    print(event["timestamp"], event["user_id"], event["properties"])

store.close()`,
        caption: 'The whole setup, from the README: open a path, track, query.',
      },
      features: [
        { sym: 'columnar', name: 'Columnar blocks', detail: 'One array per field in memory: type, user, timestamp, properties. Flushes at 10K events, 4 MB, or 1 s.', phase: 'block' },
        { sym: 'log', name: 'WAL recovery', detail: 'Every append is fdatasync’d to the write-ahead log before memory, and replayed on open after a crash.', phase: 'wal' },
        { sym: 'segments', name: 'Immutable segments', detail: 'Flushed blocks become read-only files: dictionary-encoded types, delta + LEB128 timestamps, lazy-loaded per query.', phase: 'seg' },
        { sym: 'prune', name: 'Partition pruning', detail: 'A sorted index of each segment’s time range; a query skips every segment it doesn’t overlap.', phase: 'part' },
        { sym: 'binding', name: 'CPython bindings', detail: 'A C extension under andal.EventStore: track, filter, count_by, unique, funnel.', phase: 'py' },
      ],
      body: [
        [
          t('A '),
          t('columnar storage engine', 'block'),
          t(' from scratch in C, with '),
          t('WAL recovery', 'wal'),
          t(', '),
          t('immutable segments', 'seg'),
          t(', '),
          t('partition pruning', 'part'),
          t(', and '),
          t('CPython bindings', 'py'),
          t('. No server, no config.'),
        ],
      ],
      tags: ['C', 'CPython API', 'WAL'],
      code: 'pip install andal',
      links: [{ label: 'GitHub', href: 'https://github.com/evanli135/andal' }],
    },
    {
      title: 'Coats of Arms',
      file: 'coats-of-arms/',
      sym: 'board',
      org: 'Turn-Based Strategy Game',
      body: [
        p('A 2D turn-based war simulator in C++17 and Raylib, built around resources: cities, construction, unit training, and a spirits and magic system.'),
        p('Units move by Dijkstra pathfinding over terrain costs and see through fog of war by their own sight range. Game state, input, and rendering are split model-view-controller.'),
      ],
      tags: ['C++17', 'Raylib', 'Valgrind'],
      links: [{ label: 'GitHub', href: 'https://github.com/evanli135/CoatsOfArms' }],
    },
    {
      title: 'Tarbar',
      file: 'tarbar/',
      sym: 'hive',
      org: 'Compromised Agent Honeypot',
      body: [p('A tripwire service that seeds mock assets and tools, then quarantines and analyzes any agent that reaches for them.')],
      tags: ['Honeypot', 'Quarantine', 'Attack analysis'],
      links: [{ label: 'GitHub', href: 'https://github.com/evanli135/tarbar' }],
    },
  ],
};

const education: Category = {
  id: 'education',
  label: 'Education',
  sym: 'education',
  hue: 'yellow',
  entries: [
    {
      title: 'Northeastern University',
      file: 'northeastern.edu',
      sym: 'campus',
      org: 'B.S. in Computer Science, Systems Engineering Concentration',
      meta: '2023 to May 2027 · Boston, MA · GPA 3.81',
      body: [p('Leadership: Community Director of rev.')],
      rowsTitle: 'Coursework',
      rows: [
        { tag: 'CS 7610', sym: 'consensus', name: 'Foundations of Distributed Systems (Graduate)', detail: 'Raft, Paxos, leader election, failure detection, GFS, Spanner, Spark' },
        { tag: 'CS 3650', sym: 'memory', name: 'Computer Systems', detail: 'x86 assembly, linkers, virtual memory, page tables, POSIX threads, race analysis' },
        { tag: 'CS 4700', sym: 'network', name: 'Network Fundamentals', detail: 'TCP/IP, congestion control, sockets, firewalls, NAT, DNS' },
        { tag: 'CY 2550', sym: 'lock', name: 'Foundations of Cybersecurity', detail: 'AES, RSA, signatures, SQL injection, XSS, CSRF, password cracking, scanning' },
        { tag: 'CS 3200', sym: 'database', name: 'Introduction to Databases', detail: 'SQL, normalization, transactions, isolation, MongoDB' },
        { tag: 'DS 4400', sym: 'neural', name: 'Machine Learning', detail: 'Regression, classification, clustering, boosting, decision trees' },
        { tag: 'CS 3000', sym: 'bintree', name: 'Data Structures and Algorithms', detail: 'Divide and conquer, dynamic programming, greedy, graph algorithms' },
        { tag: 'DS 3000', sym: 'scatter', name: 'Foundations of Data Science', detail: 'Pandas, NumPy, Matplotlib, regression, classification' },
        { tag: 'CS 3800', sym: 'automaton', name: 'Theory of Computation', detail: 'Automata, CFGs, Turing machines, P vs. NP' },
        { tag: 'CS 3500', sym: 'classes', name: 'Object-Oriented Design', detail: 'Observer, Strategy, MVC, Factory in Java, JUnit, test-driven development' },
      ],
      // TODO(evan): résumé says "Network Systems"; confirm CS 4700 is the right course, and the rev description
    },
  ],
};

// The Skills tab renders its own panel (components/Skills.tsx) from skills-data.ts.
const skills: Category = { id: 'skills', label: 'Skills', sym: 'skills', hue: 'cyan', entries: [] };

const writing: Category = {
  id: 'writing',
  label: 'Writing',
  sym: 'writing',
  hue: 'pink',
  entries: [
    {
      title: 'Blades in Blue',
      file: 'blades-in-blue.pdf',
      sym: 'blade',
      org: 'Novel in Progress',
      body: [p('Fantasy and science fiction about war, technology, and what progress costs. Industrial empires, chivalric orders, and nomadic hunters, told from six points of view across enemy lines.')],
      tags: ['Fantasy', 'Science fiction', 'Six points of view'],
      pdf: { src: '/blades-in-blue-excerpt.pdf', title: 'Blades in Blue, excerpt' },
      links: [{ label: 'Open the excerpt in a new tab', href: '/blades-in-blue-excerpt.pdf' }],
    },
    {
      title: 'ACE',
      file: 'ace-ndss26.pdf',
      sym: 'paper',
      org: 'LLM Security Paper',
      body: [p('A security architecture for LLM agents that install third-party apps. It plans from the trusted user query alone, enforces lattice-based confidentiality policies by statically checking the plan, and blocked 100% of the evaluated prompt injections on InjecAgent.')],
      tags: ['NDSS 2026', 'Prompt injection', 'Information flow control'],
      paper: ACE_PAPER,
    },
  ],
};

const RESUME_PDF = '/evan-li-resume.pdf';
const resume: Category = {
  id: 'resume',
  label: 'Résumé',
  sym: 'resume',
  hue: 'blue',
  entries: [
    {
      title: 'Résumé',
      file: 'evan-li-resume.pdf',
      sym: 'resume',
      org: 'One page, PDF',
      body: [p('Experience, research, projects, and skills on one page.')],
      pdf: { src: RESUME_PDF, title: 'Evan Li, résumé' },
      links: [{ label: 'Open the résumé in a new tab', href: RESUME_PDF }],
    },
  ],
};

export const categories: Category[] = [work, skills, projects, education, writing, resume];
