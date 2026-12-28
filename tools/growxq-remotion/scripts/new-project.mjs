// node scripts/new-project.mjs <slug> ["Video title"]   -> tools/growxq-remotion/src/<slug>, tools/growxq-remotion/public-<slug> (logos, sfx, footage/, vo/)
// The title is the video's plain name ("Claude in Chrome"). It sets config.json "title" (GrowXQ - <title>, the mp4/srt name)
// and "folder" (the deliverables folder: output/<title>/).
import fs from 'node:fs';
import path from 'node:path';
import { KIT, LOGOS } from './env.mjs';

const [slug, title] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) { console.log('usage: node scripts/new-project.mjs <slug-with-dashes> ["Video title"]'); process.exit(2); }
const dest = path.join(KIT, 'src', slug), pub = path.join(KIT, `public-${slug}`);
if (fs.existsSync(dest) || fs.existsSync(pub)) throw new Error(`${slug} already exists`);
if (title && /[\\/:*?"<>|]/.test(title)) throw new Error(`the title is also a folder name: remove any of \\ / : * ? " < > |`);
// check every input before writing anything, so a failure never leaves a half-made project behind
const logos = ['growxq-logo-on-dark.svg', 'growxq-logo-on-light.svg', 'growxq-icon-on-dark.svg'];
for (const f of logos) if (!fs.existsSync(path.join(LOGOS, f))) throw new Error(`missing logo ${path.join(LOGOS, f)}`);
const sfx = path.join(KIT, 'assets', 'sfx');
if (!fs.existsSync(sfx)) throw new Error(`missing ${sfx}`);

fs.cpSync(path.join(KIT, 'src', '_template'), dest, { recursive: true });
for (const f of fs.readdirSync(dest)) {
  const p = path.join(dest, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('__SLUG__', slug));
}
const c = JSON.parse(fs.readFileSync(path.join(dest, 'config.json'), 'utf8'));
c.folder = title || slug;
if (title) c.title = `GrowXQ - ${title}`;
fs.writeFileSync(path.join(dest, 'config.json'), JSON.stringify(c, null, 2));
fs.mkdirSync(path.join(pub, 'footage'), { recursive: true });
fs.mkdirSync(path.join(pub, 'vo'), { recursive: true });
fs.writeFileSync(path.join(pub, 'footage', '.gitkeep'), '');
fs.cpSync(sfx, path.join(pub, 'sfx'), { recursive: true });
for (const f of logos) fs.copyFileSync(path.join(LOGOS, f), path.join(pub, f));
console.log(`Created tools/growxq-remotion/src/${slug} and tools/growxq-remotion/public-${slug}.
Deliverables will go to output/${c.folder}/.
Next: write script.json, run  node scripts/make-vo.mjs ${slug} --dry  to check timing (no spend), then show the pre-go package and WAIT for GO.`);
