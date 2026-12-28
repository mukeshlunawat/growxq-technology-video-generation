import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
for (const name of ['take1', 'take2']) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-t', '4', '-i', `Raw footage/${name}.mkv`, '-vf', 'fps=30,crop=32:32:0:0,scale=1:1,format=gray', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 24 });
  const flash = [...r.stdout].findIndex((v) => v > 235) / 30;
  const rows = fs.readFileSync(`Raw footage/${name}.cursor.csv`, 'utf8').trim().split(/\r?\n/).slice(1).map((l) => { const [t, x, y, ...e] = l.split(','); return { t: +t, x: +x, y: +y, e: e.join(',') }; });
  const f0 = rows.find((x) => x.e === 'flash').t;
  console.log(name, 'flash at', flash.toFixed(2));
  for (const x of rows) if (x.e !== 'm') console.log(' ', ((x.t - f0) / 1000 + flash).toFixed(1), x.e, x.x, x.y);
}
