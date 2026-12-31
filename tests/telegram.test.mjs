// Exercise the standalone Apps Script relay with a fake Sheet and Telegram API.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { approvalKind, grantTeamReply } from '../tools/growxq-remotion/scripts/telegram-approval.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const script = fs.readFileSync(path.join(root, 'integrations/telegram/Code.gs'), 'utf8');
const props = new Map([['BOT_TOKEN', 'test'], ['GROUP_CHAT_ID', '-1001'], ['TOKEN', 'secret'], ['SHEET_ID', 'sheet']]);
const sheets = new Map(), sent = [], updates = [], members = new Set([11, 12]);
let nextMessage = 100;
function sheet(name) {
  if (!sheets.has(name)) sheets.set(name, {
    data: [], getLastRow() { return this.data.length; }, getLastColumn() { return this.data[0]?.length || 0; },
    appendRow(row) { this.data.push([...row]); }, setFrozenRows() {},
    getDataRange() { return { getValues: () => this.data.map((r) => [...r]) }; },
    getRange(row, col, count = 1, width = 1) {
      return {
        getValues: () => this.data.slice(row - 1, row - 1 + count).map((r) => r.slice(col - 1, col - 1 + width)),
        setValue: (value) => { if (!this.data[row - 1]) this.data[row - 1] = []; this.data[row - 1][col - 1] = value; },
        setValues: (rows) => rows.forEach((r, i) => r.forEach((v, j) => { this.data[row - 1 + i][col - 1 + j] = v; })),
      };
    },
  });
  return sheets.get(name);
}
const ctx = vm.createContext({
  console,
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props.get(k), setProperty: (k, v) => props.set(k, v) }) },
  SpreadsheetApp: { openById: () => ({ getSheetByName: (n) => sheets.get(n), insertSheet: sheet }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, tryLock: () => true, releaseLock() {} }) },
  Utilities: { getUuid: () => 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', formatDate: () => '2026-12-28' },
  Session: { getScriptTimeZone: () => 'Asia/Kolkata' },
  UrlFetchApp: { fetch: (url, args) => {
    const method = url.split('/').at(-1), body = JSON.parse(args.payload);
    let result;
    if (method === 'getUpdates') result = updates.splice(0).filter((u) => u.update_id >= body.offset);
    if (method === 'getChatMember') result = { status: members.has(body.user_id) ? 'member' : 'left' };
    if (method === 'sendMessage') { result = { message_id: nextMessage++ }; sent.push({ ...body, message_id: result.message_id }); }
    if (method === 'deleteWebhook') result = true;
    if (method === 'getMe') result = { username: 'GrowXQTestBot' };
    return { getContentText: () => JSON.stringify({ ok: true, result }), getResponseCode: () => 200 };
  } },
});
vm.runInContext(script, ctx);
sheet('Videos').appendRow(['ID', 'Topic', 'Priority', 'Status', 'Slug', 'Video name', 'Next action / notes', 'Waiting on', 'Length', 'Drive folder', 'Final video', 'Chosen title', 'Started', 'Last updated', 'Delivered', 'Owner notes']);
const post = (body) => JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(body) } }).text);
assert.equal(post({ action: 'request', token: 'wrong' }).ok, false);
assert.equal(post({ action: 'ping', token: 'secret' }).bot, 'GrowXQTestBot');
assert.equal(post({ action: 'track', token: 'secret', slug: 'demo', video: 'Demo', status: 'Research' }).row, 2);
assert.equal(sheet('Videos').data[1][3], 'Research');
updates.push({ update_id: 1, message: { chat: { type: 'private', id: 11 }, from: { id: 11, first_name: 'A' }, text: '/start' } });
ctx.pollTelegram();
const id = 'aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa';
assert.equal(post({ action: 'request', token: 'secret', id, client: 'c', session: 's', slug: 'demo', stage: 'pre-go', question: 'Approve?', link: 'https://drive.example/review' }).ok, true);
const groupRequest = sent.find((m) => String(m.chat_id) === '-1001' && m.text.includes(id));
const privateRequest = sent.find((m) => String(m.chat_id) === '11' && m.text.includes(id));
assert.ok(groupRequest && privateRequest);
updates.push({ update_id: 2, message: { chat: { type: 'supergroup', id: -1001 }, from: { id: 99, first_name: 'Outsider' }, text: 'GO', reply_to_message: { message_id: groupRequest.message_id }, message_id: 202 } });
updates.push({ update_id: 3, message: { chat: { type: 'private', id: 11 }, from: { id: 11, first_name: 'A' }, text: 'GO', reply_to_message: { message_id: privateRequest.message_id }, message_id: 203 } });
ctx.pollTelegram();
const reply = post({ action: 'next', token: 'secret', id, client: 'c', session: 's' });
assert.equal(reply.answer, 'GO');
assert.match(reply.responder, /A \(11\)/);
assert.ok(Number.isFinite(Date.parse(reply.answeredAt)));
updates.push({ update_id: 4, message: { chat: { type: 'supergroup', id: -1001 }, from: { id: 12, first_name: 'B' }, text: 'Change it', reply_to_message: { message_id: groupRequest.message_id }, message_id: 204 } });
ctx.pollTelegram();
assert.equal(post({ action: 'next', token: 'secret', id, client: 'c', session: 's' }).answer, 'GO');
assert.equal(post({ action: 'ack', token: 'secret', id, client: 'c', session: 's' }).ok, true);
assert.equal(post({ action: 'next', token: 'secret', id, client: 'c', session: 's' }).answer, '');
assert.equal(approvalKind('pre-go', 'go ahead and explain'), '');
assert.equal(approvalKind('parts', 'GO, with a darker theme'), 'go');
assert.equal(approvalKind('stills', 'Approved'), 'stills');
assert.equal(approvalKind('question', 'GO'), '');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'growxq-telegram-'));
try {
  assert.equal(grantTeamReply({ id, slug: 'demo', stage: 'pre-go', answer: 'GO', responder: 'A (11)' }, temp, 123), true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(temp, 'go', 'demo.json'))).at, 123);
  assert.equal(grantTeamReply({ id, slug: 'other', stage: 'pre-go', answer: 'Please revise', responder: 'A (11)' }, temp), false);
  assert.equal(fs.existsSync(path.join(temp, 'go', 'other.json')), false);
} finally { fs.rmSync(temp, { recursive: true, force: true }); }
console.log('PASS  Telegram relay routing, membership, first reply and ack');
