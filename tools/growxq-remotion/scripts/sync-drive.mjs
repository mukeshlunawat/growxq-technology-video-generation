// Copy a video's deliverables from the local working folder to the shared Google Drive folder.
// Usage: node scripts/sync-drive.mjs <slug> [--dry]
// Local:  output/<video name>/            (FINAL, where every script writes)
// Drive:  Technology/Videos/<video name>/ (Google Drive for desktop; GROWXQ_DRIVE overrides)
// Copies new and changed files only, replacing the same file in place (Drive keeps old versions).
// Never deletes anything in Drive. Never uploads anywhere else.
import fs from 'node:fs';
import path from 'node:path';
import { projectPaths, driveVideos } from './env.mjs';

const [slug, flag] = process.argv.slice(2);
if (!slug) { console.error('Usage: node scripts/sync-drive.mjs <slug> [--dry]'); process.exit(1); }
const dry = flag === '--dry';
const { final } = projectPaths(slug);
if (!fs.existsSync(final)) { console.error(`Nothing to sync: ${final} does not exist.`); process.exit(1); }
const root = driveVideos();
if (!root) {
  console.error('Google Drive folder Technology/Videos was not found on this machine.\n'
    + 'Install Google Drive for desktop and, in Drive, add a shortcut to the shared "Technology" folder in My Drive,\n'
    + 'or set GROWXQ_DRIVE in the keys file to the synced Technology/Videos path.\n'
    + 'In a cloud session, upload with the Google Drive connector instead (docs/TEAM.md).');
  process.exit(2);
}
const dest = path.join(root, path.basename(final));
const SKIP = /(^|[\\/])(\.DS_Store|Thumbs\.db|scratch|\.tracker\.json|[^\\/]*\.tmp)$/;
let copied = 0, same = 0, bytes = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, e.name);
    const rel = path.relative(final, from);
    if (SKIP.test(rel)) continue;
    if (e.isDirectory()) { walk(from); continue; }
    const to = path.join(dest, rel);
    const a = fs.statSync(from);
    const b = fs.existsSync(to) ? fs.statSync(to) : null;
    if (b && b.size === a.size && b.mtimeMs >= a.mtimeMs) { same++; continue; }
    console.log(`${dry ? 'would copy' : 'copy'}  ${rel}  (${(a.size / 1e6).toFixed(1)} MB)`);
    if (!dry) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); }
    copied++; bytes += a.size;
  }
}
walk(final);
console.log(`${dry ? 'Dry run: ' : ''}${copied} file(s), ${(bytes / 1e6).toFixed(1)} MB ${dry ? 'to copy' : 'copied'}; ${same} unchanged -> ${dest}`);
