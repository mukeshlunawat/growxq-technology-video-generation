// Screen speed check: no recorded action plays faster than 1.5x real speed. Usage: node scripts/qa/screen-speed.mjs <slug>
// Reads src/<slug>/shots.json. A shot of pure waiting (loading, an AI working) may be faster when it carries "wait": 1 and its label says "wait shortened".
import fs from 'node:fs';
import { projectPaths } from '../env.mjs';
const MAX = 1.5, f = `${projectPaths(process.argv[2]).src}/shots.json`;
if (!fs.existsSync(f)) { console.log('No shots.json: nothing to check.'); process.exit(0); }
let bad = 0, n = 0;
for (const [scene, list] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')))) for (const s of Array.isArray(list) ? list : []) {
  if (![s.from, s.to, s.dur].every(Number.isFinite)) continue;
  n++; const v = (s.to - s.from) / s.dur;
  if (v > MAX + 0.005 && !s.wait) { bad++; console.log(`TOO FAST ${scene} at ${s.at}s: ${v.toFixed(2)}x (limit ${MAX}x)`); }
}
console.log(bad ? `FAIL: ${bad} of ${n} shots too fast. Split the sentence or lengthen the pause after it; never speed up the voice or the screen.` : `PASS: ${n} shots, none faster than ${MAX}x (waiting excepted).`);
process.exit(bad ? 1 : 0);
