// Inputs for the hero field (components/Field.tsx). Only inputs live here; the rules that transform them live in Field.tsx.

// Inbound machine code, two per lane (lane i carries [2i], [2i+1]): the instructions, and what the call touches.
// Same bytes can carry different targets (lane 0 vs lane 1 reads): only the application level can tell them apart.
export const inbound = [
  { asm: ['xor eax, eax', 'syscall'], arg: 'notes.md' }, { asm: ['push 59', 'pop rax', 'syscall'], arg: '/bin/sh' },
  { asm: ['push 42', 'pop rax', 'syscall'], arg: 'pypi.org' }, { asm: ['xor eax, eax', 'syscall'], arg: '.env' },
  { asm: ['mov eax, 59', 'syscall'], arg: 'pytest' }, { asm: ['mov eax, 1', 'syscall'], arg: 'out.log' },
  { asm: ['push 42', 'pop rax', 'syscall'], arg: 'ngrok.io' }, { asm: ['push 42', 'pop rax', 'syscall'], arg: 'github.com' },
];

// Outbound calls from a process inside the box, two per lane.
export const outbound = [
  { app: 'net.fetch', host: 'pypi.org' }, { app: 'net.post', host: 'pastebin.com' },
  { app: 'net.fetch', host: 'github.com' }, { app: 'net.fetch', host: 'crates.io' },
  { app: 'net.fetch', host: 'npmjs.org' }, { app: 'net.post', host: 'webhook.site' },
];

// The fence's policy: hosts and programs are allowlisted; files are open except secrets.
export const policy = {
  hosts: ['pypi.org', 'github.com', 'crates.io', 'npmjs.org'],
  programs: ['pytest', 'git'],
  secrets: ['.env', '~/.ssh'],
};
