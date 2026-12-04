import type { Spec } from './Diagram';

export const matrix: Spec = {
  title: 'NL-to-SQL pipeline',
  desc: 'A plain-English question goes through few-shot prompting, decomposition into sub-questions, and refinement, then runs against a database of production queries. Execution errors feed back into refinement. 40% more accurate than a vanilla LLM.',
  view: { wide: [760, 240], tall: [360, 440] },
  boundaries: [],
  nodes: [
    { id: 'question', label: 'Question', sub: 'plain English', kind: 'trusted', wide: { x: 16, y: 60, w: 110, h: 56 }, tall: { x: 110, y: 10, w: 140, h: 48 } },
    { id: 'fewshot', label: 'Few-shot', sub: 'examples', kind: 'trusted', wide: { x: 156, y: 60, w: 120, h: 56 }, tall: { x: 110, y: 90, w: 140, h: 48 } },
    { id: 'decompose', label: 'Decompose', sub: 'sub-questions', kind: 'trusted', wide: { x: 306, y: 60, w: 120, h: 56 }, tall: { x: 110, y: 170, w: 140, h: 48 } },
    { id: 'refine', label: 'Refine', sub: 'self-correct', kind: 'trusted', wide: { x: 456, y: 60, w: 120, h: 56 }, tall: { x: 110, y: 250, w: 140, h: 48 } },
    { id: 'db', label: 'Database', sub: '1K+ prod queries', kind: 'trusted', wide: { x: 606, y: 60, w: 138, h: 56 }, tall: { x: 110, y: 330, w: 140, h: 48 } },
  ],
  edges: [
    { kind: 'flow', wide: [[126, 88], [156, 88]], tall: [[180, 58], [180, 90]] },
    { kind: 'flow', wide: [[276, 88], [306, 88]], tall: [[180, 138], [180, 170]] },
    { kind: 'flow', wide: [[426, 88], [456, 88]], tall: [[180, 218], [180, 250]] },
    { kind: 'flow', wide: [[576, 88], [606, 88]], tall: [[180, 298], [180, 330]] },
    {
      kind: 'flow',
      wide: [[675, 116], [675, 160], [516, 160], [516, 116]],
      tall: [[250, 354], [300, 354], [300, 274], [250, 274]],
      label: { text: 'Execution errors', wide: { x: 596, y: 180, anchor: 'middle' }, tall: { x: 300, y: 396, anchor: 'middle' } },
    },
  ],
  tags: [{ label: '+40% vs. vanilla LLM', wide: { x: 16, y: 214 }, tall: { x: 99, y: 416 } }],
};

export const ace: Spec = {
  title: 'ACE architecture',
  desc: 'A trusted user query becomes an abstract plan, then a concrete plan over installed apps that is statically checked, then execution with barriers between apps, all inside one enforcement boundary. Third-party apps sit outside. Their poisoned descriptions and poisoned outputs stop at the boundary.',
  view: { wide: [760, 310], tall: [360, 640] },
  boundaries: [{ label: 'Enforced by ACE', wide: { x: 136, y: 40, w: 452, h: 220 }, tall: { x: 20, y: 80, w: 320, h: 380 } }],
  nodes: [
    { id: 'query', label: 'User query', kind: 'trusted', wide: { x: 16, y: 120, w: 96, h: 52 }, tall: { x: 130, y: 10, w: 100, h: 44 } },
    { id: 'abstract', label: 'Abstract plan', sub: 'query only', kind: 'trusted', wide: { x: 152, y: 110, w: 124, h: 64 }, tall: { x: 100, y: 110, w: 160, h: 56 } },
    { id: 'concrete', label: 'Concrete plan', sub: 'installed apps', badge: 'static check', kind: 'trusted', wide: { x: 300, y: 110, w: 124, h: 64 }, tall: { x: 100, y: 210, w: 160, h: 56 } },
    { id: 'execute', label: 'Execute', sub: 'with barriers', kind: 'trusted', wide: { x: 448, y: 110, w: 124, h: 64 }, tall: { x: 100, y: 310, w: 160, h: 56 } },
    { id: 'apps', label: 'Third-party\napps', kind: 'untrusted', wide: { x: 640, y: 110, w: 104, h: 64 }, tall: { x: 110, y: 560, w: 140, h: 52 } },
  ],
  edges: [
    { kind: 'flow', wide: [[112, 146], [152, 146]], tall: [[150, 54], [150, 110]] },
    { kind: 'flow', wide: [[276, 142], [300, 142]], tall: [[150, 166], [150, 210]] },
    { kind: 'flow', wide: [[424, 142], [448, 142]], tall: [[150, 266], [150, 310]] },
    { kind: 'flow', wide: [[572, 142], [640, 142]], tall: [[180, 366], [180, 560]] },
    {
      kind: 'blocked',
      wide: [[692, 110], [692, 22], [214, 22], [214, 40]],
      tall: [[110, 586], [8, 586], [8, 138], [20, 138]],
      label: { text: 'Poisoned descriptions', wide: { x: 452, y: 15, anchor: 'middle' }, tall: { x: 20, y: 632 } },
    },
    {
      kind: 'blocked',
      wide: [[692, 174], [692, 288], [510, 288], [510, 260]],
      tall: [[250, 586], [352, 586], [352, 338], [340, 338]],
      label: { text: 'Poisoned outputs', wide: { x: 600, y: 304, anchor: 'middle' }, tall: { x: 340, y: 632, anchor: 'end' } },
    },
  ],
};

export const vestmark: Spec = {
  title: 'Agent harness for financial services',
  desc: 'Outside news is ingested and passes guardrails before it reaches the agent and its working memory. The agent reads and writes through a parallelized repository layer, 150% faster, and every step emits telemetry. Code leaking out of the agent is blocked at the harness boundary.',
  view: { wide: [760, 290], tall: [360, 430] },
  boundaries: [{ label: 'Agent harness', wide: { x: 160, y: 30, w: 584, h: 240 }, tall: { x: 20, y: 90, w: 320, h: 320 } }],
  nodes: [
    { id: 'ingest', label: 'News feed', sub: 'ingested', kind: 'untrusted', wide: { x: 16, y: 112, w: 120, h: 56 }, tall: { x: 110, y: 10, w: 140, h: 52 } },
    { id: 'guard', label: 'Guardrails', kind: 'trusted', wide: { x: 186, y: 112, w: 120, h: 56 }, tall: { x: 110, y: 120, w: 140, h: 52 } },
    { id: 'memory', label: 'Agent', sub: 'working memory', kind: 'trusted', wide: { x: 346, y: 112, w: 150, h: 56 }, tall: { x: 110, y: 210, w: 140, h: 56 } },
    { id: 'telemetry', label: 'Telemetry', sub: 'traces, metrics', kind: 'trusted', wide: { x: 536, y: 168, w: 190, h: 56 }, tall: { x: 188, y: 330, w: 136, h: 56 } },
    { id: 'repo', label: 'Repository', sub: 'parallel SQL', badge: '+150%', kind: 'trusted', wide: { x: 536, y: 56, w: 190, h: 56 }, tall: { x: 36, y: 330, w: 136, h: 56 } },
  ],
  edges: [
    { kind: 'flow', wide: [[136, 140], [186, 140]], tall: [[180, 62], [180, 120]] },
    { kind: 'flow', wide: [[306, 140], [346, 140]], tall: [[180, 172], [180, 210]] },
    { kind: 'flow', wide: [[496, 128], [516, 128], [516, 84], [536, 84]], tall: [[160, 266], [160, 298], [104, 298], [104, 330]] },
    { kind: 'flow', wide: [[496, 152], [516, 152], [516, 196], [536, 196]], tall: [[200, 266], [200, 298], [256, 298], [256, 330]] },
    {
      kind: 'blocked',
      wide: [[421, 168], [421, 270]],
      tall: [[110, 238], [20, 238]],
      label: { text: 'Code leakage', wide: { x: 432, y: 250 }, tall: { x: 26, y: 228 } },
    },
  ],
};

export const keysight: Spec = {
  title: 'Guarded MCP orchestration for network test gear',
  desc: 'Context assembled by RAG pipelines (41% more accurate) feeds a test agent, which drives BreakingPoint and CyPerf on a shared test chassis only through a guarded MCP layer. The chassis sends test traffic at a firewall under test, and stats and bottlenecks flow back to the agent. Unguarded port operations straight to the chassis are blocked.',
  view: { wide: [760, 310], tall: [360, 520] },
  boundaries: [{ label: 'Test chassis', wide: { x: 556, y: 34, w: 188, h: 172 }, tall: { x: 20, y: 290, w: 320, h: 110 } }],
  nodes: [
    { id: 'ctx', label: 'Context', sub: 'RAG pipelines', badge: '+41%', kind: 'trusted', wide: { x: 16, y: 60, w: 130, h: 56 }, tall: { x: 110, y: 20, w: 140, h: 52 } },
    { id: 'agent', label: 'Test agent', sub: 'workflows', kind: 'trusted', wide: { x: 186, y: 60, w: 140, h: 56 }, tall: { x: 110, y: 110, w: 140, h: 52 } },
    { id: 'mcp', label: 'MCP layer', sub: 'guarded ports', kind: 'trusted', wide: { x: 366, y: 60, w: 160, h: 56 }, tall: { x: 100, y: 200, w: 160, h: 52 } },
    { id: 'bp', label: 'BreakingPoint', kind: 'trusted', wide: { x: 576, y: 62, w: 148, h: 44 }, tall: { x: 36, y: 326, w: 136, h: 48 } },
    { id: 'cy', label: 'CyPerf', kind: 'trusted', wide: { x: 576, y: 130, w: 148, h: 44 }, tall: { x: 188, y: 326, w: 136, h: 48 } },
    { id: 'dut', label: 'Firewall\nunder test', kind: 'trusted', wide: { x: 556, y: 240, w: 188, h: 52 }, tall: { x: 90, y: 450, w: 180, h: 52 } },
  ],
  edges: [
    { kind: 'flow', wide: [[146, 88], [186, 88]], tall: [[180, 72], [180, 110]] },
    { kind: 'flow', wide: [[326, 88], [366, 88]], tall: [[180, 162], [180, 200]] },
    { kind: 'flow', wide: [[526, 84], [576, 84]], tall: [[140, 252], [140, 272], [104, 272], [104, 326]] },
    { kind: 'flow', wide: [[526, 100], [546, 100], [546, 152], [576, 152]], tall: [[220, 252], [220, 272], [256, 272], [256, 326]] },
    { kind: 'attack', wide: [[650, 206], [650, 240]], tall: [[180, 400], [180, 450]], label: { text: 'Test traffic', wide: { x: 660, y: 228 }, tall: { x: 192, y: 430 } } },
    {
      kind: 'flow',
      wide: [[556, 266], [256, 266], [256, 116]],
      tall: [[90, 476], [10, 476], [10, 136], [110, 136]],
      label: { text: 'Stats, bottlenecks', wide: { x: 270, y: 258 }, tall: { x: 16, y: 428 } },
    },
    {
      kind: 'blocked',
      wide: [[296, 60], [296, 16], [650, 16], [650, 34]],
      tall: [[250, 136], [346, 136], [346, 300], [340, 300]],
      label: { text: 'Unguarded port ops', wide: { x: 473, y: 11, anchor: 'middle' }, tall: { x: 338, y: 186, anchor: 'end' } },
    },
  ],
};
