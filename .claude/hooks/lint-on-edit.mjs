// PostToolUse on Write|Edit: after any change to a video's script.json, run the free script lint.
// Errors block (Claude must fix them before going on); warnings are passed back as context.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { KIT, readInput } from './lib.mjs';

const input = await readInput();
const p = String(input.tool_input?.file_path ?? input.tool_response?.filePath ?? '');
const m = p.replace(/\\/g, '/').match(/growxq-remotion\/src\/([a-z0-9-]+)\/script\.json$/);
if (!m || m[1] === '_template') process.exit(0);

let cfg;
try { cfg = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) {
  process.stderr.write(`script.json for ${m[1]} is not valid JSON: ${e.message}`);
  process.exit(2);
}
const { lintScript } = await import(pathToFileURL(path.join(KIT, 'scripts', 'lint-script.mjs')).href);
const r = lintScript(cfg);
const summary = `lint-script ${m[1]}: ${r.words} words, about ${r.estSeconds}s spoken before pauses (simple topic target 2.5-3 min after pacing).`;
if (r.errors.length) {
  process.stderr.write([summary, ...r.errors.map((e) => `ERROR ${e}`), ...r.warns.map((w) => `warn ${w}`), 'Fix the errors before any voice step.'].join('\n'));
  process.exit(2);
}
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: [summary, ...r.warns.map((w) => `warn ${w}`)].join('\n') } }));
