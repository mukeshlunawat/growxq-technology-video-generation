// Tests scripts/track.mjs (connector fallback and the direct web-app update) and the Stop hook.
// Never touches the real sheet: the keys file is replaced by a missing one, and the web app by a local mock.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KIT = path.join(ROOT, 'tools', 'growxq-remotion');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-'));
const base = { ...process.env, GROWXQ_FINAL: out, GROWXQ_ENV: path.join(out, 'no-keys-file'), CLAUDE_PROJECT_DIR: ROOT };
delete base.GROWXQ_AUTOMATION_URL; delete base.GROWXQ_AUTOMATION_TOKEN;

const run = (cmd, args, { env = base, input = '', cwd = KIT } = {}) => new Promise((res) => {
  const p = spawn(cmd, args, { cwd, env });
  let stdout = '';
  p.stdout.on('data', (d) => { stdout += d; });
  p.on('close', (status) => res({ status, stdout }));
  p.stdin.end(input);
});
const track = (args, env) => run('node', ['scripts/track.mjs', ...args], { env });
const stop = async (input = {}) => (await run('node', [path.join(ROOT, '.claude/hooks/tracker-check.mjs')], { input: JSON.stringify(input) })).stdout;
const record = (slug) => JSON.parse(fs.readFileSync(path.join(out, slug, '.tracker.json'), 'utf8'));

let bad = 0;
const check = (ok, name) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); };

check(await stop() === '', 'no videos: session may stop');
check((await track(['test-video', 'Not a stage'])).status === 1, 'unknown status is refused');
check((await track(['test-video', 'Pre-go: waiting for GO', '--next', 'Owner reads the package', '--waiting', 'Owner'])).status === 0, 'status recorded (no web app: connector fallback)');
check(fs.existsSync(path.join(out, 'test-video', 'Production status.md')), 'Production status.md written');
check(/"decision":"block"/.test(await stop()), 'sheet behind: session kept going');
check(await stop({ stop_hook_active: true }) === '', 'reminds only once (no loop)');
check((await track(['test-video', '--synced'])).status === 0, 'marked synced');
check(await stop() === '', 'sheet up to date: session may stop');

// Direct update through a mock of the tracker web app.
let got = null;
const server = http.createServer((req, res) => {
  let b = ''; req.on('data', (d) => { b += d; });
  req.on('end', () => {
    got = JSON.parse(b);
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(got.token === 'tok' ? { ok: true, row: 7, created: false } : { ok: false, error: 'bad token' }));
  });
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/exec`;
const r1 = await track(['web-video', 'Voice', '--next', 'Pace scenes'], { ...base, GROWXQ_AUTOMATION_URL: url, GROWXQ_AUTOMATION_TOKEN: 'tok' });
check(r1.status === 0 && record('web-video').synced && got?.action === 'track' && got?.status === 'Voice' && got?.slug === 'web-video', 'web app: sheet updated directly, no pending row');
check(await stop() === '', 'web app: session may stop');
await track(['web-video', 'Recording'], { ...base, GROWXQ_AUTOMATION_URL: url, GROWXQ_AUTOMATION_TOKEN: 'wrong' });
check(record('web-video').synced === false && /"decision":"block"/.test(await stop()), 'web app refuses bad token: stays pending for the Stop hook');
server.close();

fs.rmSync(out, { recursive: true, force: true });
console.log(bad ? `${bad} failed` : 'all passed');
