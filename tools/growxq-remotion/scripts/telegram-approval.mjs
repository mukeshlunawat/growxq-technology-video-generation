// Turn an authenticated relay reply into only its matching video-stage approval.
import fs from 'node:fs';
import path from 'node:path';

export function approvalKind(stage, answer) {
  const text = String(answer || '').trim();
  const go = /^GO(?![A-Za-z])/.test(text) || /^go[.!\s]*$/i.test(text);
  if ((stage === 'pre-go' || stage === 'parts') && go) return 'go';
  if (stage === 'stills' && (/^(yes|approve|approved)[.!\s,]/i.test(text) || /^(yes|approve|approved)$/i.test(text) || go)) return 'stills';
  return '';
}

export function grantTeamReply(reply, stateDir, now = Date.now()) {
  if (!/^[a-z0-9-]+$/.test(reply.slug) || !/^[a-f0-9-]{36}$/i.test(reply.id)) throw new Error('Invalid Telegram reply identity.');
  if (!Number.isFinite(now)) throw new Error('Telegram reply time is missing.');
  const kind = approvalKind(reply.stage, reply.answer);
  if (!kind) return false;
  const dir = kind === 'go' ? path.join(stateDir, 'go') : path.join(stateDir, 'telegram-approvals');
  const file = kind === 'go' ? `${reply.slug}.json` : `${reply.slug}-stills.json`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, file), JSON.stringify({
    at: now, slug: reply.slug, source: 'telegram', request: reply.id,
    responder: reply.responder, stage: reply.stage, endToEnd: false,
  }), { mode: 0o600 });
  return true;
}
