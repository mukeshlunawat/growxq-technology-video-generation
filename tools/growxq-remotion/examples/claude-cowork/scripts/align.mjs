// Word timings for each scene's narration (whisper.cpp), matched onto the script words -> public/vo/vo-timing.json
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const vo = path.join(here, '..', 'public', 'vo');
const W = path.join(here, '..', '..', '..', 'bin', 'whisper.cpp');
const tmp = path.join(here, '..', 'scratch');
const script = JSON.parse(fs.readFileSync(path.join(here, 'script.json'), 'utf8'));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const out = {};
script.forEach((text, i) => {
  const n = i + 1;
  const wav = path.join(vo, `s${n}.wav`);
  const w16 = path.join(tmp, `s${n}-16k.wav`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', wav, '-ar', '16000', '-ac', '1', w16]);
  execFileSync(path.join(W, 'main.exe'), ['-m', path.join(W, 'ggml-base.en.bin'), '-f', w16, '-ml', '1', '-sow', '-oj', '-of', path.join(tmp, `s${n}`)], { stdio: 'ignore' });
  const heard = JSON.parse(fs.readFileSync(path.join(tmp, `s${n}.json`), 'utf8')).transcription
    .map((t) => ({ w: norm(t.text), a: t.offsets.from / 1000, b: t.offsets.to / 1000 })).filter((t) => t.w);
  const total = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString());
  const words = text.replace('Grow X Q dot com', 'growxq.com').split(' ');
  // longest common subsequence between script words and heard words; unmatched words are filled in between
  const a = words.map(norm), b = heard.map((h) => h.w);
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let x = a.length - 1; x >= 0; x--) for (let y = b.length - 1; y >= 0; y--) L[x][y] = a[x] === b[y] ? L[x + 1][y + 1] + 1 : Math.max(L[x + 1][y], L[x][y + 1]);
  const t = new Array(words.length).fill(null);
  for (let x = 0, y = 0; x < a.length && y < b.length;) { if (a[x] === b[y]) { t[x] = [heard[y].a, heard[y].b]; x++; y++; } else if (L[x + 1][y] >= L[x][y + 1]) x++; else y++; }
  for (let x = 0; x < words.length; x++) {
    if (t[x]) continue;
    let e = x; while (e < words.length && !t[e]) e++;
    const from = x ? t[x - 1][1] : 0, to = e < words.length ? t[e][0] : total;
    for (let k = x; k < e; k++) t[k] = [from + ((to - from) * (k - x)) / (e - x), from + ((to - from) * (k - x + 1)) / (e - x)];
  }
  const sentences = []; let start = 0;
  words.forEach((w, k) => { if (/[.?!]$/.test(w) || k === words.length - 1) { sentences.push({ a: t[start][0], b: t[k][1], i: start, j: k }); start = k + 1; } });
  out[`s${n}`] = { total, words: words.map((w, k) => [w, Number(t[k][0].toFixed(2)), Number(t[k][1].toFixed(2))]), sentences };
  const matched = a.filter((_, k) => t[k]).length;
  console.log(`s${n} ${total.toFixed(1)}s sentences at`, sentences.map((s) => s.a.toFixed(1)).join(' '), `| heard ${b.length}/${matched}`, `| lcs ${L[0][0]}/${a.length}`);
});
fs.writeFileSync(path.join(vo, 'vo-timing.json'), JSON.stringify(out));
