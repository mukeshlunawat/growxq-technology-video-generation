// node scripts/stills.mjs <scene>:<second> ... -> scratch/still-<scene>-<second>.png
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tools = path.join(root, '..', '..');
const req = (await import('node:module')).createRequire(path.join(tools, 'package.json'));
const { bundle } = req('@remotion/bundler');
const { renderStill, selectComposition } = req('@remotion/renderer');
const TOOLS = path.join(tools, 'node_modules');
const serveUrl = await bundle({ entryPoint: path.join(root, 'src', 'index.tsx'), publicDir: path.join(root, 'public'), webpackOverride: (c) => ({ ...c, resolve: { ...c.resolve, modules: [TOOLS, 'node_modules'] }, resolveLoader: { ...c.resolveLoader, modules: [TOOLS, 'node_modules'] } }) });
for (const a of process.argv.slice(2)) {
  const [sc, sec] = a.split(':').map(Number);
  const composition = await selectComposition({ serveUrl, id: `Part${sc}` });
  const frame = Math.min(composition.durationInFrames - 1, Math.round(sec * 30));
  await renderStill({ serveUrl, composition, frame, output: path.join(root, 'scratch', `still-${sc}-${sec}.png`) });
  console.log('still', sc, sec, 'of', (composition.durationInFrames / 30).toFixed(1));
}
