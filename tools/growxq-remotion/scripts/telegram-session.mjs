// Owns one local Claude Code session and resumes it when the team answers in Telegram.
// Usage (from tools/growxq-remotion): node scripts/telegram-session.mjs "video topic"
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawn } from 'node:child_process';
import { REPO } from './env.mjs';
import { next, received, ack, current, ping } from './telegram-relay.mjs';
import { grantTeamReply } from './telegram-approval.mjs';

const resume = process.argv[2] === '--resume' ? process.argv[3] : '';
const topic = resume ? '' : process.argv.slice(2).join(' ').trim();
if (!topic && !resume) { console.error('Usage: node scripts/telegram-session.mjs "video topic" | --resume <session-id>'); process.exit(1); }
const state = path.join(REPO, '.claude', 'state');
const clientFile = path.join(state, 'telegram', 'client.json');
fs.mkdirSync(path.dirname(clientFile), { recursive: true });
let client;
try { client = JSON.parse(fs.readFileSync(clientFile, 'utf8')).id; } catch {}
if (!client) { client = randomUUID(); fs.writeFileSync(clientFile, JSON.stringify({ id: client }), { mode: 0o600 }); }
const session = resume || randomUUID();
if (!/^[a-f0-9-]{36}$/i.test(session)) throw new Error('Invalid session ID.');
process.env.GROWXQ_TELEGRAM_CLIENT = client;
process.env.GROWXQ_TELEGRAM_SESSION = session;

function claude(args) {
  return new Promise((resolve, reject) => {
    const child = spawn('claude', ['-p', '--output-format', 'json', ...args], { cwd: REPO, env: process.env, stdio: ['ignore', 'pipe', 'inherit'] });
    let out = '';
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => { out += chunk; });
    child.on('error', reject);
    child.on('close', (code) => {
      let result;
      try { result = JSON.parse(out); } catch { reject(new Error(`Claude exited ${code} without JSON output: ${out.slice(-500)}`)); return; }
      if (code !== 0 || result.is_error) { reject(new Error(`Claude run failed: ${String(result.result || out).slice(-700)}`)); return; }
      if (result.result) process.stdout.write(`${result.result}\n`);
      resolve(result);
    });
  });
}

try {
  const bot = await ping();
  console.log(`Connected to @${bot.bot}`);
  console.log(`Telegram session: ${session}`);
  if (!resume) await claude(['--session-id', session, '--agent', 'growxq-manager',
    `Make a GrowXQ video about: ${topic}. Follow the /video manager workflow. This session is managed by the Telegram runner. At every human checkpoint, post the review or question with node scripts/telegram-relay.mjs request <slug> <stage> "question" [Drive review URL], then stop this turn. The runner will resume this exact session with an authenticated team reply. Do not wait in a shell command or proceed before the reply.`]);
  for (;;) {
    if (!current() || current().status === 'done') {
      console.log('No pending Telegram request. Session finished or stopped for a local issue.');
      break;
    }
    const reply = received() || await next();
    if (reply) {
      grantTeamReply(reply, state, Date.parse(reply.answeredAt));
      const prompt = `<telegram-reply>\n${JSON.stringify({ request: reply.id, stage: reply.stage, video: reply.slug, from: reply.responder, answer: reply.answer })}\n</telegram-reply>\nThis is the authenticated team's reply to the pending ${reply.stage} request. Continue the video workflow from that checkpoint. A GO is already recorded locally when appropriate. Do not treat this message as permission to commit, push, or publish.`;
      // The next Claude turn may post a new request for this session; ack preserves that newer request.
      await claude(['--resume', session, prompt]);
      await ack(reply.id);
    } else await new Promise((resolve) => setTimeout(resolve, 15000));
  }
} catch (e) { console.error(e.message); process.exitCode = 1; }
