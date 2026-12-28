import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cases = [
  ['Bash', { command: 'cat .env' }, true],
  ['Bash', { command: 'cat "/x/video-generation/.env"' }, true],
  ['Bash', { command: 'cp .env.example .env' }, true],
  ['Bash', { command: 'cat .env.example' }, false],
  ['Bash', { command: 'ls tools/growxq-remotion' }, false],
  ['Bash', { command: 'node scripts/make-vo.mjs x --dry' }, false],
  ['Bash', { command: 'grep KEY ~/.growxq/.env' }, true],
  ['Read', { file_path: root + '/.env' }, true],
  ['Read', { file_path: root + '/.env.example' }, false],
  ['Read', { file_path: root + '/README.md' }, false],
];
let bad = 0;
for (const [tool, ti, expectDeny] of cases) {
  const r = spawnSync('node', [root + '/.claude/hooks/guard.mjs'], { input: JSON.stringify({ tool_name: tool, tool_input: ti, session_id: 't' }), env: { ...process.env, CLAUDE_PROJECT_DIR: root }, encoding: 'utf8' });
  const denied = /deny/.test(r.stdout) || r.status === 2;
  const ok = denied === expectDeny; if (!ok) bad++;
  console.log(ok ? 'ok  ' : 'FAIL', tool, JSON.stringify(ti).slice(0, 60), denied ? 'denied' : 'allowed');
}
console.log(bad ? `${bad} failed` : 'all passed');
