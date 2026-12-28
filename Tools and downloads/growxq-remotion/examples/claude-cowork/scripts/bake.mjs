// Cuts the two takes into one clip per screen scene (speed baked in), blurs private areas, maps the cursor path.
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
const load = (name) => {
  const file = `Raw footage/${name}.mkv`;
  const r = spawnSync('ffmpeg', ['-v', 'error', '-t', '4', '-i', file, '-vf', 'fps=30,crop=32:32:0:0,scale=1:1,format=gray', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 24 });
  const flash = [...r.stdout].findIndex((v) => v > 235) / 30;
  const rows = fs.readFileSync(`Raw footage/${name}.cursor.csv`, 'utf8').trim().split(/\r?\n/).slice(1).map((l) => { const [t, x, y, ...e] = l.split(','); return { t: +t, x: +x, y: +y, e: e.join(',') }; });
  const f0 = rows.find((x) => x.e === 'flash').t;
  return { file, ev: rows.map((x) => ({ ...x, t: (x.t - f0) / 1000 + flash })) };
};
const takes = [load('take1'), load('take2')];
// [take, fromSec, toSec, [x, y, w, h]] in take time
const MASKS = [
  [0, 16.4, 32.9, [696, 380, 342, 206]],
  [0, 32.5, 53.6, [12, 142, 194, 342]],
  [0, 32.5, 40.6, [218, 142, 572, 340]],
  [0, 32.5, 40.6, [182, 48, 268, 44]],
  [0, 156, 700, [1545, 136, 190, 30]],
  [1, 0, 46.5, [1545, 136, 190, 30]],
  [1, 46.5, 80, [1690, 12, 40, 40]],
];
// per scene: [take, from, to, seconds in scene]
const SCENES = {
  s5: [[0, 15.6, 17.8, 1.3], [0, 31.5, 33.4, 0.9], [0, 34.8, 40.4, 2.0], [0, 52.2, 54.0, 1.2], [0, 68.0, 70.8, 2.2], [0, 71.0, 73.4, 2.3]],
  s6: [[0, 80.6, 81.5, 3.2], [0, 125.0, 137.6, 11.2], [0, 137.6, 138.8, 1.2]],
  s7: [[0, 140.0, 141.0, 1.0], [0, 141.0, 143.8, 2.4], [0, 143.8, 145.2, 1.4], [0, 145.2, 147.2, 2.4], [0, 155.8, 158.0, 2.0], [0, 190.0, 194.0, 4.0], [0, 194.0, 195.4, 1.3]],
  s8: [[0, 196.0, 200.0, 1.5], [0, 330.0, 334.0, 1.8], [0, 400.0, 405.0, 1.6], [1, 4.0, 14.0, 7.4]],
  s9: [[1, 48.5, 56.0, 5.9], [1, 61.6, 69.6, 6.0]],
};
const out = {};
for (const [id, segs] of Object.entries(SCENES)) {
  const cur = [], clicks = [], parts = [];
  let at = 0;
  segs.forEach(([k, from, to, dur], i) => {
    const tk = takes[k], rate = (to - from) / dur;
    const before = [...tk.ev].reverse().find((e) => e.t <= from) ?? tk.ev[0];
    cur.push([+at.toFixed(3), before.x, before.y]);
    for (const e of tk.ev) {
      if (e.t < from || e.t >= to) continue;
      const t = +(at + (e.t - from) / rate).toFixed(3);
      cur.push([t, e.x, e.y]);
      if (e.e === 'down') clicks.push(t);
    }
    let chain = `[${k}:v]trim=start=${from}:end=${to},setpts=PTS-STARTPTS`;
    let n = 0;
    for (const [mk, a, b, [x, y, w, h]] of MASKS) {
      if (mk !== k || a >= to || b <= from) continue;
      const l = `${id}_${i}_${n++}`;
      chain += `,split[m${l}][c${l}];[c${l}]crop=${w}:${h}:${x}:${y},boxblur=lr=9:lp=3:cr=4:cp=3[b${l}];[m${l}][b${l}]overlay=${x}:${y}:enable='between(t,${Math.max(0, a - from)},${b - from})'`;
    }
    parts.push(`${chain},setpts=PTS*${(dur / (to - from)).toFixed(6)},fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS[v${i}]`);
    at += dur;
  });
  const fc = parts.join(';') + ';' + parts.map((_, i) => `[v${i}]`).join('') + `concat=n=${parts.length}:v=1:a=0,tpad=stop_mode=clone:stop_duration=2[out]`;
  fs.writeFileSync('scratch/fc.txt', fc);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', takes[0].file, '-i', takes[1].file, '-/filter_complex', 'scratch/fc.txt', '-map', '[out]', '-c:v', 'libx264', '-crf', '15', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30', '-g', '30', `public/footage/${id}.mp4`], { stdio: 'inherit' });
  out[id] = { cursor: cur, clicks, hide: [] };
  console.log(id, at.toFixed(1), 'clicks', clicks.join(' '));
}
fs.writeFileSync('src/footage.json', JSON.stringify(out));
