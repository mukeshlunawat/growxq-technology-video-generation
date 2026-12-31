// Team approval transport. The bot token lives only in the Google Apps Script relay.
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { REPO, setting, loadKey } from './env.mjs';

const stateDir = path.join(REPO, '.claude', 'state', 'telegram');
const url = setting('GROWXQ_AUTOMATION_URL');
const key = () => loadKey('GROWXQ_AUTOMATION_TOKEN');
const cli = process.argv.slice(2);
const identity = () => ({ session: process.env.GROWXQ_TELEGRAM_SESSION, client: process.env.GROWXQ_TELEGRAM_CLIENT });

async function call(action, payload = {}) {
  if (!url || !/^https:\/\//.test(url)) throw new Error('Set GROWXQ_AUTOMATION_URL to the deployed Apps Script HTTPS URL in .env.');
  const response = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ token: key(), action, ...payload }), signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || !result.ok) throw new Error(result.error || `Telegram relay HTTP ${response.status}`);
  return result;
}

function save(file, value) {
  fs.mkdirSync(stateDir, { recursive: true });
  fs.writeFileSync(path.join(stateDir, file), JSON.stringify(value, null, 2), { mode: 0o600 });
}
function read(file) {
  try { return JSON.parse(fs.readFileSync(path.join(stateDir, file), 'utf8')); } catch { return null; }
}

export async function ping() { return call('ping'); }

export async function request(slug, stage, question, link = '') {
  const { session, client } = identity();
  if (!session || !client) throw new Error('Start the video with node scripts/telegram-session.mjs so Telegram replies can resume this Claude session.');
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid video slug.');
  if (!['pre-go', 'stills', 'parts', 'question'].includes(stage)) throw new Error('Stage must be pre-go, stills, parts, or question.');
  if (!question || question.length > 2500) throw new Error('Question must be 1 to 2500 characters.');
  if (stage !== 'question' && !link) throw new Error('A shared Drive review link is required for this checkpoint.');
  if (link && (!/^https:\/\//.test(link) || link.length > 800)) throw new Error('Review link must be an HTTPS URL of at most 800 characters.');
  const id = randomUUID();
  const result = await call('request', { id, client, session, slug, stage, question, link });
  save(`${session}.json`, { id, client, session, slug, stage, question, status: 'waiting' });
  return result;
}

export async function next() {
  const { session, client } = identity();
  if (!session || !client) throw new Error('Telegram runner identity is missing.');
  const pending = read(`${session}.json`);
  if (!pending || pending.status !== 'waiting') return null;
  const result = await call('next', { client, session, id: pending.id });
  if (!result.answer) return null;
  save(`${session}.json`, { ...pending, status: 'received', answer: result.answer, responder: result.responder, answeredAt: result.answeredAt });
  return { ...pending, answer: result.answer, responder: result.responder, answeredAt: result.answeredAt };
}

export async function ack(id) {
  const { session, client } = identity();
  const pending = read(`${session}.json`);
  await call('ack', { client, session, id });
  if (pending?.id === id) save(`${session}.json`, { ...pending, status: 'done' });
}

export function received() {
  const { session } = identity();
  const pending = read(`${session}.json`);
  return pending?.status === 'received' ? pending : null;
}

export function current() {
  const { session } = identity();
  return read(`${session}.json`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (cli[0] !== 'request') throw new Error('Usage: node scripts/telegram-relay.mjs request <slug> <pre-go|stills|parts|question> "question" [review URL]');
    await request(cli[1], cli[2], cli[3], cli[4]);
    console.log('Posted to the team Telegram bot. Stop this turn; the Telegram session runner will resume when someone replies.');
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
