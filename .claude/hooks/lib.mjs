// Shared helpers for the GrowXQ hooks. State lives in .claude/state/ (git-ignored, per machine).
// Only the UserPromptSubmit hook writes approvals there; the guard stops Claude from writing them itself.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';

export const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
export const STATE = path.join(ROOT, '.claude', 'state');
export const GO_DIR = path.join(STATE, 'go');
export const KIT = path.join(ROOT, 'tools', 'growxq-remotion');

export async function readInput() {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

export function readJson(p) { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } }
export function writeJson(p, v) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1)); }

/** Is this message an approval? 'go', 'end-to-end', 'cancel' or ''. The same wording rules on the Mac and on Telegram. */
export function goKind(text) {
  if (/^(cancel|revoke|undo|no)\s+go[.!\s]*$/i.test(text)) return 'cancel';
  if (/^(please\s+)?(go\s+ahead\s+and\s+)?produce (it |this |the video )?end[- ]to[- ]end\b/i.test(text)) return 'end-to-end';
  if (/^\s*go[.!\s]*$/i.test(text) || /^GO(?![A-Za-z])/.test(text)) return 'go'; // just "go", or starts with the capitalised word GO
  return '';
}

// When a GO was last used and last cancelled (kept outside go/, where every file is an approval).
export const TG_MARK = path.join(STATE, 'telegram-go.json');
// Telegram GOs count from this change on. Earlier ones were for steps already done and must not unlock the next video.
const TG_SINCE = Date.parse('2026-12-31T14:00:00Z');

/** Newest GO and newest cancel sent as a private message to the owner's own bot (Claude Code's Telegram plugin).
 *  Read from the session transcript, where Claude Code itself stamps the origin of each message; text that only
 *  looks like a Telegram message has no such stamp. The sender must be on the bot's allowlist. */
export async function telegramApprovals(transcript) {
  const out = { go: null, cancelAt: 0 };
  const allowed = readJson(path.join(os.homedir(), '.claude', 'channels', 'telegram', 'access.json'))?.allowFrom;
  if (!transcript || !Array.isArray(allowed) || !allowed.length) return out;
  if (!fs.existsSync(transcript)) return out;
  // line by line: a long session's transcript runs to hundreds of MB
  for await (const line of readline.createInterface({ input: fs.createReadStream(transcript), crlfDelay: Infinity })) {
    if (!line.includes('plugin:telegram:telegram')) continue;
    let r; try { r = JSON.parse(line); } catch { continue; }
    const queued = r.type === 'attachment' && r.attachment?.type === 'queued_command'; // sent while Claude was busy
    if (!queued && r.type !== 'user') continue;
    const origin = queued ? r.attachment.origin : r.origin;
    const text = queued ? r.attachment.prompt : r.message?.content;
    if (origin?.kind !== 'channel' || origin.server !== 'plugin:telegram:telegram' || typeof text !== 'string') continue;
    const m = text.match(/^<channel ([^>]*)>\n?([\s\S]*?)\n?<\/channel>$/);
    if (!m) continue;
    const attr = (k) => m[1].match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`))?.[1];
    const user = attr('user_id'), at = Date.parse(attr('ts') ?? '');
    // private chat only: there the chat id is the sender's own id
    if (!user || user !== attr('chat_id') || !allowed.map(String).includes(user) || !(at >= TG_SINCE)) continue;
    const body = m[2].trim(), kind = goKind(body);
    if (kind === 'cancel') out.cancelAt = Math.max(out.cancelAt, at);
    else if (kind && at > (out.go?.at ?? 0)) out.go = { at, endToEnd: kind === 'end-to-end', excerpt: body.slice(0, 200), source: 'telegram-dm' };
  }
  return out;
}

/** Deny a tool call (PreToolUse). Claude sees the reason. */
export function deny(reason) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }));
  process.exit(0);
}
