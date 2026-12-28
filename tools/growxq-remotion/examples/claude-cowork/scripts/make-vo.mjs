// Narration: Smallest.ai "reva", one generation per scene. node make-vo.mjs [scene numbers]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const tts = path.join(root, '..', '..', '..', 'voice', 'smallest.mjs');
const scenes = JSON.parse(fs.readFileSync(path.join(here, 'script.json'), 'utf8'));
const dir = path.join(root, 'public', 'vo');
const only = process.argv.slice(2).map(Number);
const dur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const trim = 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse';
scenes.forEach((text, i) => {
  const n = i + 1;
  if (only.length && !only.includes(n)) return;
  const raw = path.join(dir, `s${n}.raw.wav`);
  const out = path.join(dir, `s${n}.wav`);
  execFileSync('node', [tts, 'say', 'reva', raw, text, '0.9'], { stdio: 'inherit' });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-af', `aresample=44100,${trim},atempo=${({2:0.86,6:0.9,12:0.89})[n] ?? 0.95},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100`, '-ac', '1', out]);
  const d = dur(out);
  console.log(`s${n} ${d.toFixed(1)}s ${Math.round((text.split(/\s+/).length / d) * 60)} wpm`);
});
