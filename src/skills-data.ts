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
