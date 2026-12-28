// Shared helpers for the GrowXQ hooks. State lives in .claude/state/ (git-ignored, per machine).
// Only the UserPromptSubmit hook writes approvals there; the guard stops Claude from writing them itself.
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
export const STATE = path.join(ROOT, '.claude', 'state');
export const GO_DIR = path.join(STATE, 'go');
export const KIT = path.join(ROOT, 'tools', 'growxq-remotion');

export async function readInput() {
  let raw = '';
  for await (const chunk of process.stdin) raw += chunk;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

export function readJson(p) { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; } }
export function writeJson(p, v) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1)); }

/** Deny a tool call (PreToolUse). Claude sees the reason. */
export function deny(reason) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }));
  process.exit(0);
}
