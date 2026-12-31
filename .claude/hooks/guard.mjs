// PreToolUse guard for Bash, Read, Write and Edit. Enforces the gates that got cuts rejected, for the lead and every subagent:
//  1. GO gate: real voice generation, voice auditions, part renders and assembly need the owner's GO: typed on the Mac (recorded by
//     prompt-gate.mjs) or sent to their own Telegram bot (read from the session transcript, telegramApprovals in lib.mjs).
//     Assembly (parts.mjs assemble / finish.mjs) needs a GO given AFTER the newest part was rendered: the owner has seen the parts.
//  2. Approvals: Claude cannot write .claude/state (where approvals are kept).
//  3. Keys: never read or print the .env keys file (repo root or the older ~/.growxq/.env) or the key variables.
//  4. Git: no commit or push unless the owner asked in this session.
// Free steps stay open: lint, make-vo --dry, remotion still, studio, QA scripts.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GO_DIR, KIT, STATE, TG_MARK, deny, readInput, readJson, telegramApprovals, writeJson } from './lib.mjs';

const input = await readInput();
const tool = input.tool_name;
const ti = input.tool_input ?? {};

// The keys file: <repo>/.env (and any .env.local etc.), the older ~/.growxq/.env, or $GROWXQ_ENV. .env.example is allowed.
const KEYFILE = /\.growxq[\\/]+\.env|GROWXQ_ENV|(^|[\s"'=\/\\(])\.env(?!\.example)(\.[\w-]+)?(?=$|[\s"';|&)<>])/;
const STATEPATH = /\.claude[\\/]+state([\\/]|$)/;
// Session transcripts carry the owner's Telegram GO, so Claude never edits them. Reading is fine.
const TRANSCRIPT = /\.claude[\\/]+projects[\\/].*\.jsonl/;
const EDITS_JSONL = /(>|\b(tee|cp|mv|rm|truncate|dd)\b[^;&|]*|\bsed\s+-i[^;&|]*)\s*[^\s;&|]*\.jsonl/;

if (tool === 'Read' || tool === 'Write' || tool === 'Edit') {
  const p = String(ti.file_path ?? '');
  if (tool === 'Read' && KEYFILE.test(p)) deny('The keys file is never read or shown. The kit scripts load keys themselves (scripts/env.mjs).');
  if (tool !== 'Read' && STATEPATH.test(p)) deny('.claude/state holds the owner\'s approvals (GO, commit). Only the owner\'s own messages create them. Ask the owner.');
  if (tool !== 'Read' && TRANSCRIPT.test(p)) deny('Session transcripts hold the owner\'s Telegram approvals and are never edited.');
  process.exit(0);
}
if (tool !== 'Bash') process.exit(0);

const cmd = String(ti.command ?? '');

// 2 and 3
const WRITES = />|\b(touch|mv|cp|rm|tee|mkdir|sed|awk|node|python3?|perl|ruby|ln|dd|install|rsync|chmod|truncate)\b/;
if (STATEPATH.test(cmd) && WRITES.test(cmd)) deny('.claude/state holds the owner\'s approvals. Only the owner\'s own messages create them. Ask the owner.');
if (TRANSCRIPT.test(cmd) && EDITS_JSONL.test(cmd)) deny('Session transcripts hold the owner\'s Telegram approvals and are never edited.');
if (KEYFILE.test(cmd) || /\$\{?(SMALLEST|SARVAM)_API_KEY/.test(cmd) || /\bprintenv\b|^\s*env\s*($|\|)|\bset\s*\|/.test(cmd)) {
  deny('Keys are never printed or read in a command. To save a missing key, ask the owner to paste it into the .env file in the project folder themselves (or into the cloud environment\'s variables).');
}

// 4
if (/\bgit\b[^;&|]*\s(commit|push)\b/.test(cmd)) {
  const ok = readJson(path.join(STATE, `git-${input.session_id}.json`)) ?? {};
  const isPush = /\bgit\b[^;&|]*\spush\b/.test(cmd);
  if (isPush ? !ok.push : !ok.commit) deny(`No git ${isPush ? 'push' : 'commit'} unless the owner asks for it in this conversation (rules section 1). Leave the edits uncommitted and say so.`);
}

// 1. GO gate
const q = `["']?`;
const slugOf = (re) => cmd.match(re)?.[1];
let slug, kind;
const vo = cmd.match(new RegExp(`make-vo\\.mjs${q}\\s+${q}([a-z0-9-]+)${q}([^;&|]*)`));
if (vo && !/--dry\b/.test(vo[2])) { slug = vo[1]; kind = 'voice generation'; }
const parts = cmd.match(new RegExp(`parts\\.mjs${q}\\s+${q}([a-z0-9-]+)${q}\\s+(render|assemble)`));
if (parts) { slug = parts[1]; kind = parts[2] === 'assemble' ? 'assembly' : 'rendering parts'; }
if ((slug = slug ?? slugOf(new RegExp(`finish\\.mjs${q}\\s+${q}([a-z0-9-]+)`)))) kind = kind ?? 'assembly';
const rr = slugOf(/remotion\s+render\s+["']?(?:\.\/)?src\/([a-z0-9-]+)\//);
if (rr && !slug) { slug = rr; kind = 'rendering'; }
const audition = /tts\.mjs["']?\s+say\b/.test(cmd);
if (!slug && !audition) process.exit(0);
if (slug === '_template') process.exit(0);

const pendingFile = path.join(GO_DIR, '_pending.json');
let pending = readJson(pendingFile);
// A GO sent to the owner's own Telegram bot counts like a typed one: the newest wins, each is used for one video, "cancel GO" withdraws it.
const tg = await telegramApprovals(input.transcript_path);
const mark = readJson(TG_MARK) ?? {};
if (pending && tg.cancelAt > pending.at) { fs.rmSync(pendingFile, { force: true }); pending = null; }
if (tg.go && tg.go.at > Math.max(mark.usedAt ?? 0, mark.cancelledAt ?? 0, tg.cancelAt, pending?.at ?? 0)) pending = tg.go;
if (audition) {
  if (pending || (fs.existsSync(GO_DIR) && fs.readdirSync(GO_DIR).length)) process.exit(0);
  deny('Voice auditions cost money. The house voice is reva; auditions only when the owner asks to try other voices, after GO.');
}
const slugFile = path.join(GO_DIR, `${slug}.json`);
let rec = readJson(slugFile);
if (pending && (!rec || pending.at > rec.at)) { rec = { ...pending, slug }; writeJson(slugFile, rec); fs.rmSync(pendingFile, { force: true }); writeJson(TG_MARK, { ...mark, usedAt: Math.max(mark.usedAt ?? 0, rec.at) }); }
const telegramSession = process.env.GROWXQ_TELEGRAM_SESSION;
const telegramPending = telegramSession ? readJson(path.join(STATE, 'telegram', `${telegramSession}.json`)) : null;
if (telegramPending?.slug === slug && telegramPending.status !== 'done') {
  if (telegramPending.stage === 'pre-go' && rec?.request !== telegramPending.id)
    deny(`Wait for a GO on the current pre-go Telegram request for "${slug}".`);
  if (telegramPending.stage === 'parts' && kind === 'assembly' && rec?.request !== telegramPending.id)
    deny(`Wait for a GO on the current parts Telegram request for "${slug}".`);
}
if (!rec) deny(`${kind} for "${slug}" needs a GO. Show the pre-go package (research, hooks, script and storyboard in one table) and wait for the owner's GO, typed here or sent to their own Telegram bot (the message is just GO, or starts with GO), or a team reply in a Telegram-run session.`);

// Telegram-run sessions must also have an explicit stills review before part rendering.
if ((kind === 'rendering parts' || kind === 'rendering') && process.env.GROWXQ_TELEGRAM_SESSION) {
  const stills = readJson(path.join(STATE, 'telegram-approvals', `${slug}-stills.json`));
  if (!stills || telegramPending?.slug === slug && telegramPending.stage === 'stills' && telegramPending.status !== 'done' && stills.request !== telegramPending.id)
    deny(`Part rendering for "${slug}" needs the team's approval of the current scene stills in Telegram.`);
}

if (kind === 'assembly' && !rec.endToEnd) {
  let newest = 0, partsDir = '';
  try {
    const { projectPaths } = await import(pathToFileURL(path.join(KIT, 'scripts', 'env.mjs')).href);
    partsDir = path.join(projectPaths(slug).final, 'Parts');
    for (const f of fs.readdirSync(partsDir)) if (/\.mp4$/.test(f)) newest = Math.max(newest, fs.statSync(path.join(partsDir, f)).mtimeMs);
  } catch { /* no parts yet: parts.mjs reports the missing files itself */ }
  if (newest > rec.at) deny(`Assembly joins the film, which needs a GO after the team reviewed the latest parts (newest part in ${partsDir} is newer than the last GO). Send the parts for review and wait for GO.`);
}
process.exit(0);
