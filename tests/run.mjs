// Runs the repository's checks: hook tests and the engine type check.
// Usage: node tests/run.mjs   (or: cd tools/growxq-remotion && npm test)
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const steps = [
  ['GO gate hook', 'node', [path.join(ROOT, 'tests', 'gate.test.mjs')], ROOT],
  ['GO from Telegram', 'node', [path.join(ROOT, 'tests', 'telegram-go.test.mjs')], ROOT],
  ['keys and git guard hook', 'node', [path.join(ROOT, 'tests', 'guard.test.mjs')], ROOT],
  ['tracker and Stop hook', 'node', [path.join(ROOT, 'tests', 'tracker.test.mjs')], ROOT],
  ['Telegram relay', 'node', [path.join(ROOT, 'tests', 'telegram.test.mjs')], ROOT],
  ['engine type check', process.platform === 'win32' ? 'npx.cmd' : 'npx', ['tsc', '--noEmit', '-p', '.'], path.join(ROOT, 'tools', 'growxq-remotion')],
];
let failed = 0;
for (const [name, cmd, args, cwd] of steps) {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', shell: process.platform === 'win32' });
  const out = `${r.stdout || ''}${r.stderr || ''}`;
  const ok = r.status === 0 && !/FAIL|\d+ failed/.test(out);
  if (!ok) { failed++; console.log(out.trim()); }
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
}
process.exit(failed ? 1 : 0);
