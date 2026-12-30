// Record a video's stage change, so the GrowXQ video tracker Google Sheet never falls behind.
//   node scripts/track.mjs <slug> "<Status>" [--next "next action"] [--waiting "Owner"]
//   node scripts/track.mjs <slug> --synced     (after the sheet row is updated)
//   node scripts/track.mjs --list              (show every video's last status and whether the sheet has it)
// Writes output/<video name>/.tracker.json and a dated line in Production status.md.
// Until --synced is run, the Stop hook keeps the session from ending without updating the sheet.
import fs from 'node:fs';
import path from 'node:path';
import { projectPaths, FINAL, setting, loadKey } from './env.mjs';

export const STATUSES = ['To do', 'Research', 'Script', 'Script QA', 'Pre-go: waiting for GO', 'Voice', 'Recording',
  'Scenes and stills', 'Stills: waiting for approval', 'Parts and QA', 'Parts: waiting for review',
  'Assembly and final QA', 'Packaging', 'Delivered', 'On hold', 'Dropped'];
const SHEET = '1C6XUR4UGgrlCJQWP58saaqbNrvUl55NDT6gDC1143Gs';
const today = () => new Date().toISOString().slice(0, 10);

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] || '' : ''; };

if (args[0] === '--list') {
  if (!fs.existsSync(FINAL)) process.exit(0);
  for (const d of fs.readdirSync(FINAL)) {
    const f = path.join(FINAL, d, '.tracker.json');
    if (!fs.existsSync(f)) continue;
    const t = JSON.parse(fs.readFileSync(f, 'utf8'));
    console.log(`${t.synced ? 'synced ' : 'PENDING'}  ${d}: ${t.status} (${t.updated})${t.next ? ' - next: ' + t.next : ''}`);
  }
  process.exit(0);
}

const [slug, status] = args;
if (!slug || !status) { console.error('Usage: node scripts/track.mjs <slug> "<Status>" [--next "..."] [--waiting "..."] | <slug> --synced | --list'); process.exit(1); }
const { final } = projectPaths(slug);
const file = path.join(final, '.tracker.json');

if (status === '--synced') {
  if (!fs.existsSync(file)) { console.error(`No tracker record for ${slug}.`); process.exit(1); }
  const t = JSON.parse(fs.readFileSync(file, 'utf8'));
  t.synced = true; t.syncedAt = new Date().toISOString();
  fs.writeFileSync(file, JSON.stringify(t, null, 1));
  console.log(`Tracker marked up to date: ${path.basename(final)} = ${t.status}`);
  process.exit(0);
}

if (!STATUSES.includes(status)) { console.error(`Unknown status "${status}". Use one of:\n  ${STATUSES.join('\n  ')}`); process.exit(1); }
const t = { slug, video: path.basename(final), status, next: opt('--next'), waiting: opt('--waiting'), updated: today(), synced: false };
fs.mkdirSync(final, { recursive: true });
fs.writeFileSync(file, JSON.stringify(t, null, 1));
const log = path.join(final, 'Production status.md');
if (!fs.existsSync(log)) fs.writeFileSync(log, `# ${t.video}: production status\n\n| Date | Status | Next action | Waiting on |\n|---|---|---|---|\n`);
fs.appendFileSync(log, `| ${t.updated} | ${status} | ${t.next} | ${t.waiting} |\n`);
// Direct update through the shared automation web app, when it is set up.
const url = setting('GROWXQ_AUTOMATION_URL');
let token = '';
if (url) { try { token = loadKey('GROWXQ_AUTOMATION_TOKEN'); } catch {} }
if (url && token) {
  try {
    const r = await fetch(url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ token, action: 'track', slug, video: t.video, status, next: t.next, waiting: t.waiting, updated: t.updated }) });
    const j = JSON.parse(await r.text());
    if (j.ok) {
      t.synced = true; t.syncedAt = new Date().toISOString(); t.via = 'web app';
      fs.writeFileSync(file, JSON.stringify(t, null, 1));
      console.log(`Recorded: ${t.video} = ${status}. Tracker sheet updated (row ${j.row}${j.created ? ', new row' : ''}).`);
      process.exit(0);
    }
    console.log(`Tracker web app refused the update: ${j.error}. Falling back to the Sheets connector.`);
  } catch (e) {
    console.log(`Tracker web app not reachable (${e.message}). Falling back to the Sheets connector.`);
  }
}
console.log(`Recorded: ${t.video} = ${status}.
Now update the tracker sheet (Google Sheets connector), spreadsheet ${SHEET}, tab "Videos":
  find the row whose Slug is "${slug}" (or Video name "${t.video}"; append a new row if there is none) and set
  Status = ${status} | Next action / notes = ${t.next || '(clear)'} | Waiting on = ${t.waiting || '(clear)'} | Last updated = ${t.updated}
  (Started on a new row; Delivered date when Delivered; never touch "Owner notes").
Then run: node scripts/track.mjs ${slug} --synced`);
