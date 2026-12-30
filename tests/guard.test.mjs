import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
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
// A Telegram GO permits production, but part rendering still waits for stills approval.
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'guard-telegram-'));
fs.mkdirSync(path.join(temp, '.claude', 'state', 'go'), { recursive: true });
fs.writeFileSync(path.join(temp, '.claude', 'state', 'go', 'demo.json'), JSON.stringify({ at: Date.now(), slug: 'demo' }));
const render = () => spawnSync('node', [root + '/.claude/hooks/guard.mjs'], {
  input: JSON.stringify({ tool_name: 'Bash', tool_input: { command: 'node scripts/parts.mjs demo render 1' }, session_id: 't' }),
  env: { ...process.env, CLAUDE_PROJECT_DIR: temp, GROWXQ_TELEGRAM_SESSION: 's' }, encoding: 'utf8',
}).stdout;
if (!/deny/.test(render())) bad++;
fs.mkdirSync(path.join(temp, '.claude', 'state', 'telegram-approvals'), { recursive: true });
fs.writeFileSync(path.join(temp, '.claude', 'state', 'telegram-approvals', 'demo-stills.json'), '{}');
if (/deny/.test(render())) bad++;
const pendingDir = path.join(temp, '.claude', 'state', 'telegram');
fs.mkdirSync(pendingDir, { recursive: true });
fs.writeFileSync(path.join(pendingDir, 's.json'), JSON.stringify({ id: 'new', slug: 'demo', stage: 'stills', status: 'waiting' }));
if (!/deny/.test(render())) bad++;
fs.writeFileSync(path.join(temp, '.claude', 'state', 'telegram-approvals', 'demo-stills.json'), JSON.stringify({ request: 'new' }));
if (/deny/.test(render())) bad++;
fs.rmSync(temp, { recursive: true, force: true });
console.log(bad ? `${bad} failed` : 'all passed');
