// Stop hook: if a video's stage changed (scripts/track.mjs) but the tracker Google Sheet was not updated
// (no "track.mjs <slug> --synced"), keep the session going once so the manager updates the sheet.
import fs from 'node:fs';
import path from 'node:path';
import { readInput, KIT } from './lib.mjs';

const input = await readInput();
if (input.stop_hook_active) process.exit(0); // already reminded once in this stop; never loop

let FINAL;
try { ({ FINAL } = await import(path.join(KIT, 'scripts', 'env.mjs'))); } catch { process.exit(0); }
if (!FINAL || !fs.existsSync(FINAL)) process.exit(0);

const pending = [];
for (const d of fs.readdirSync(FINAL)) {
  try {
    const t = JSON.parse(fs.readFileSync(path.join(FINAL, d, '.tracker.json'), 'utf8'));
    if (!t.synced) pending.push(`${d} (${t.slug}): ${t.status}`);
  } catch {}
}
if (!pending.length) process.exit(0);
process.stdout.write(JSON.stringify({
  decision: 'block',
  reason: `The GrowXQ video tracker sheet is behind for: ${pending.join('; ')}. Update each row with the Google Sheets connector `
    + `(run "node scripts/track.mjs <slug> <status>" again in tools/growxq-remotion to see the exact cells), then run `
    + `"node scripts/track.mjs <slug> --synced". If the Sheets connector is not available, tell the owner the row to change and stop.`,
}));
