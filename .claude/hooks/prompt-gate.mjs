// UserPromptSubmit: records the owner's own approvals, so the guard can check them later.
// Only a message the owner typed counts. Messages that the harness injects on behalf of agents,
// other sessions or background tasks also arrive here, so they are recognised and ignored.
//
// - GO: the message is just "GO" / "go" (with optional punctuation), or it STARTS with "GO"
//   as its own word ("GO", "GO.", "GO, and use a darker theme"), or it is "produce (it) end to end".
//   A GO in the middle of a sentence ("fix the GO check") is not an approval.
//     -> .claude/state/go/_pending.json; the next spend/render command claims it for that video (guard.mjs).
// - "cancel GO" / "revoke GO" / "no GO" (the whole message): removes a pending GO that was not used yet.
// - "commit" / "push" in the owner's message (not negated)  -> .claude/state/git-<session>.json
// A GO sent to the owner's own Telegram bot is checked in guard.mjs (telegramApprovals in lib.mjs), not here.
// Claude cannot write .claude/state itself (guard.mjs denies it).
import fs from 'node:fs';
import path from 'node:path';
import { GO_DIR, STATE, TG_MARK, goKind, readInput, readJson, writeJson } from './lib.mjs';

const input = await readInput();
const prompt = String(input.prompt ?? '');
const now = Date.now();
const notes = [];

// Text the harness injects for agents, other sessions and background tasks: never the owner's own words.
const INJECTED = /<agent-message\b|<cross-session-message\b|<task-notification\b|<telegram-reply\b|<channel\s|\[Subagent hand-back\]|Another Claude session sent a message|SYSTEM NOTIFICATION - NOT USER INPUT|<teammate-message\b/i;
if (INJECTED.test(prompt)) process.exit(0);

// The owner's typed text only: drop pasted blocks and quoted lines, which may carry other people's words.
const own = prompt
  .replace(/<pasted_content\b[\s\S]*?<\/pasted_content>/gi, '')
  .split(/\r?\n/).filter((l) => !/^\s*>/.test(l)).join('\n')
  .trim();

const pendingFile = path.join(GO_DIR, '_pending.json');
const kind = goKind(own);
if (kind === 'cancel') {
  writeJson(TG_MARK, { ...readJson(TG_MARK), cancelledAt: now }); // also withdraws an unused Telegram GO
  if (fs.existsSync(pendingFile)) { fs.rmSync(pendingFile); notes.push('Pending GO cancelled by the owner. Voice and renders are locked again until the owner says GO.'); }
  else notes.push('There was no pending GO to cancel.');
} else {
  const endToEnd = kind === 'end-to-end';
  if (kind) {
    writeJson(pendingFile, { at: now, endToEnd, excerpt: own.slice(0, 200) });
    notes.push(`Owner GO recorded${endToEnd ? ' (end to end: assembly also allowed)' : ''}. Voice generation and renders for the current video are now unlocked.`);
  }
}

const negated = (w) => new RegExp(`(don'?t|do not|never|no|without)\\s+(\\w+\\s+){0,2}${w}`, 'i').test(own);
const wants = (w) => new RegExp(`\\b${w}(ted|ting|s)?\\b`, 'i').test(own) && !negated(w);
if (input.session_id && (wants('commit') || wants('push'))) {
  const f = path.join(STATE, `git-${input.session_id}.json`);
  const prev = readJson(f) ?? {};
  writeJson(f, { commit: prev.commit || wants('commit') || wants('push'), push: prev.push || wants('push'), at: now });
  notes.push(`Owner allowed git ${wants('push') ? 'commit and push' : 'commit'} in this session.`);
}

if (notes.length) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: notes.join(' ') } }));
