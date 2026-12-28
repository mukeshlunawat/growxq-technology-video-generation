// Tests scripts/track.mjs and the Stop hook that keeps the tracker sheet from falling behind.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KIT = path.join(ROOT, 'tools', 'growxq-remotion');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-'));
const env = { ...process.env, GROWXQ_FINAL: out, CLAUDE_PROJECT_DIR: ROOT };
const track = (...a) => spawnSync('node', ['scripts/track.mjs', ...a], { cwd: KIT, env, encoding: 'utf8' });
const stop = (input = {}) => spawnSync('node', [path.join(ROOT, '.claude/hooks/tracker-check.mjs')], { input: JSON.stringify(input), env, encoding: 'utf8' }).stdout;

let bad = 0;
const check = (ok, name) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}`); };
check(stop() === '', 'no videos: session may stop');
check(track('test-video', 'Not a stage').status === 1, 'unknown status is refused');
check(track('test-video', 'Pre-go: waiting for GO', '--next', 'Owner reads the package', '--waiting', 'Owner').status === 0, 'status recorded');
check(/Production status/.test(fs.readdirSync(path.join(out, 'test-video')).join()), 'Production status.md written');
check(/"decision":"block"/.test(stop()), 'sheet behind: session kept going');
check(stop({ stop_hook_active: true }) === '', 'reminds only once (no loop)');
check(track('test-video', '--synced').status === 0, 'marked synced');
check(stop() === '', 'sheet up to date: session may stop');
fs.rmSync(out, { recursive: true, force: true });
console.log(bad ? `${bad} failed` : 'all passed');
