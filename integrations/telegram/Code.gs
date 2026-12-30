// Standalone Google Apps Script owned by the GrowXQ admin.
// Script properties: BOT_TOKEN, GROUP_CHAT_ID, TOKEN, SHEET_ID.
// Deploy as a web app (execute as owner, access anyone), then run install() once.
const REQUESTS = 'Telegram requests';
const MEMBERS = 'Telegram members';
const REQUEST_HEADERS = ['ID', 'Client', 'Session', 'Slug', 'Stage', 'Question', 'Link', 'Status', 'Answer', 'Responder', 'Created', 'Answered', 'Group message', 'DM messages'];
const TRACKER_STATUSES = ['To do', 'Research', 'Script', 'Script QA', 'Pre-go: waiting for GO', 'Voice', 'Recording',
  'Scenes and stills', 'Stills: waiting for approval', 'Parts and QA', 'Parts: waiting for review',
  'Assembly and final QA', 'Packaging', 'Delivered', 'On hold', 'Dropped'];

function makeToken() {
  const token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  props_().setProperty('TOKEN', token);
  console.log('GROWXQ_AUTOMATION_TOKEN=' + token);
}

function props_() { return PropertiesService.getScriptProperties(); }
function sheet_(name, headers) {
  const book = SpreadsheetApp.openById(props_().getProperty('SHEET_ID'));
  let sheet = book.getSheetByName(name);
  if (!sheet) { sheet = book.insertSheet(name); sheet.appendRow(headers); sheet.setFrozenRows(1); }
  return sheet;
}
function json_(value) { return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON); }
function telegram_(method, body) {
  const token = props_().getProperty('BOT_TOKEN');
  if (!token) throw new Error('BOT_TOKEN is missing in Script Properties.');
  const response = UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true,
  });
  const data = JSON.parse(response.getContentText());
  if (!data.ok) throw new Error(`Telegram ${method}: ${data.description || response.getResponseCode()}`);
  return data.result;
}
function send_(chat, text, replyTo) {
  const body = { chat_id: chat, text, disable_web_page_preview: true };
  if (replyTo) body.reply_parameters = { message_id: Number(replyTo), allow_sending_without_reply: true };
  return telegram_('sendMessage', body);
}
function rows_(sheet) { return sheet.getLastRow() < 2 ? [] : sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues(); }
function find_(sheet, id) {
  const rows = rows_(sheet);
  for (let i = 0; i < rows.length; i++) if (String(rows[i][0]) === String(id)) return { row: i + 2, values: rows[i] };
  return null;
}
function authorized_(user) {
  if (!user || user.is_bot) return false;
  const group = props_().getProperty('GROUP_CHAT_ID');
  try {
    const member = telegram_('getChatMember', { chat_id: group, user_id: user.id });
    return ['creator', 'administrator', 'member'].includes(member.status) || member.status === 'restricted' && member.is_member;
  } catch (_) { return false; }
}
function memberChats_() { return rows_(sheet_(MEMBERS, ['User ID', 'Private chat', 'Name'])); }
function request_(body) {
  if (!/^[a-f0-9-]{36}$/i.test(String(body.id || '')) || !/^[a-z0-9-]+$/.test(String(body.slug || '')) ||
      !['pre-go', 'stills', 'parts', 'question'].includes(body.stage) ||
      !body.client || !body.session || !body.question || String(body.question).length > 2500 ||
      body.stage !== 'question' && !body.link ||
      body.link && (!/^https:\/\//.test(String(body.link)) || String(body.link).length > 800)) throw new Error('Invalid request.');
  const sheet = sheet_(REQUESTS, REQUEST_HEADERS);
  if (find_(sheet, body.id)) return { ok: true, id: body.id, duplicate: true };
  const group = props_().getProperty('GROUP_CHAT_ID');
  if (!group) throw new Error('GROUP_CHAT_ID is missing in Script Properties.');
  const text = `GrowXQ video: ${body.slug}\nCheckpoint: ${body.stage}\n\n${body.question}` +
    (body.link ? `\n\nReview: ${body.link}` : '') +
    `\n\nReply to this message with GO, approval, changes, or the requested answer. First team reply wins.\nRequest: ${body.id}`;
  const groupMsg = send_(group, text);
  const dm = {};
  memberChats_().forEach((m) => {
    if (!authorized_({ id: Number(m[0]) })) return;
    try { dm[String(m[1])] = send_(m[1], text).message_id; } catch (_) { /* member has blocked the bot */ }
  });
  sheet.appendRow([body.id, body.client, body.session, body.slug, body.stage, body.question,
    body.link || '', 'waiting', '', '', new Date(), '', groupMsg.message_id, JSON.stringify(dm)]);
  return { ok: true, id: body.id };
}
function next_(body) {
  const found = find_(sheet_(REQUESTS, REQUEST_HEADERS), body.id);
  if (!found || found.values[1] !== body.client || found.values[2] !== body.session) throw new Error('Request not found for this session.');
  return { ok: true, id: body.id, answer: found.values[7] === 'answered' ? found.values[8] : '',
    responder: found.values[9] || '', answeredAt: found.values[7] === 'answered' ? found.values[11] : '' };
}
function ack_(body) {
  const sheet = sheet_(REQUESTS, REQUEST_HEADERS);
  const found = find_(sheet, body.id);
  if (!found || found.values[1] !== body.client || found.values[2] !== body.session) throw new Error('Request not found for this session.');
  if (found.values[7] === 'answered') sheet.getRange(found.row, 8).setValue('done');
  return { ok: true };
}
function track_(body) {
  if (!body.slug && !body.video) throw new Error('slug or video required');
  if (body.status && !TRACKER_STATUSES.includes(body.status)) throw new Error('unknown status');
  const sheet = SpreadsheetApp.openById(props_().getProperty('SHEET_ID')).getSheetByName('Videos');
  if (!sheet) throw new Error('Videos tab not found');
  const data = sheet.getDataRange().getValues();
  const head = data[0].map(String);
  const col = (name) => { const i = head.indexOf(name); if (i < 0) throw new Error(`missing column ${name}`); return i; };
  let row = -1;
  for (let i = 1; i < data.length && row < 0; i++) if (body.slug && String(data[i][col('Slug')]) === body.slug) row = i;
  for (let i = 1; i < data.length && row < 0; i++) if (body.video && String(data[i][col('Video name')]) === body.video) row = i;
  const today = body.updated || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const created = row < 0;
  if (created) {
    let last = 1, maxId = 0;
    for (let i = 1; i < data.length; i++) {
      if (data[i].join('') !== '' && String(data[i][col('ID')]) !== '') last = i + 1;
      maxId = Math.max(maxId, Number(data[i][col('ID')]) || 0);
    }
    row = data.length;
    for (let i = last; i < data.length; i++) if (data[i].join('') === '') { row = i; break; }
    sheet.getRange(row + 1, col('ID') + 1).setValue(maxId + 1);
    sheet.getRange(row + 1, col('Started') + 1).setValue(today);
    sheet.getRange(row + 1, col('Topic') + 1).setValue(body.topic || body.video || body.slug);
  }
  const set = (name, value) => { if (value !== undefined && value !== null) sheet.getRange(row + 1, col(name) + 1).setValue(value); };
  set('Slug', body.slug);
  set('Video name', body.video);
  set('Status', body.status);
  set('Next action / notes', body.next || '');
  set('Waiting on', body.waiting || '');
  set('Last updated', today);
  if (body.status === 'Delivered') set('Delivered', body.delivered || today);
  if (body.driveFolder) set('Drive folder', body.driveFolder);
  if (body.finalVideo) set('Final video', body.finalVideo);
  if (body.title) set('Chosen title', body.title);
  return { ok: true, row: row + 1, created };
}
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = props_().getProperty('TOKEN');
    if (!secret || body.token !== secret) return json_({ ok: false, error: 'Unauthorized.' });
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      if (body.action === 'ping') return json_({ ok: true, bot: telegram_('getMe', {}).username });
      if (body.action === 'request') return json_(request_(body));
      if (body.action === 'next') return json_(next_(body));
      if (body.action === 'ack') return json_(ack_(body));
      if (body.action === 'track') return json_(track_(body));
      return json_({ ok: false, error: 'Unknown action.' });
    } finally { lock.releaseLock(); }
  } catch (error) { return json_({ ok: false, error: String(error.message || error) }); }
}
function handleUpdate_(update) {
  const message = update.message;
  if (!message || !message.from || !message.text) return;
  const group = props_().getProperty('GROUP_CHAT_ID');
  if (message.chat.type === 'private' && /^\/start\b/.test(message.text)) {
    if (!authorized_(message.from)) { send_(message.chat.id, 'Join the GrowXQ team group before enabling private alerts.'); return; }
    const sheet = sheet_(MEMBERS, ['User ID', 'Private chat', 'Name']);
    const rows = rows_(sheet);
    const index = rows.findIndex((r) => String(r[0]) === String(message.from.id));
    const data = [message.from.id, message.chat.id, [message.from.first_name, message.from.last_name].filter(Boolean).join(' ')];
    if (index < 0) sheet.appendRow(data); else sheet.getRange(index + 2, 1, 1, 3).setValues([data]);
    send_(message.chat.id, 'Private alerts enabled. Reply to a pending request here or in the team group.');
    return;
  }
  if (!message.reply_to_message || !authorized_(message.from)) return;
  if (message.chat.type !== 'private' && String(message.chat.id) !== String(group)) return;
  const sheet = sheet_(REQUESTS, REQUEST_HEADERS);
  const rows = rows_(sheet);
  const matched = rows.findIndex((r) => {
    if (String(message.chat.id) === String(group)) return Number(r[12]) === message.reply_to_message.message_id;
    try { return JSON.parse(r[13] || '{}')[String(message.chat.id)] === message.reply_to_message.message_id; } catch (_) { return false; }
  });
  if (matched < 0) return;
  const row = rows[matched], number = matched + 2;
  if (row[7] !== 'waiting') { send_(message.chat.id, `Already answered by ${row[9]}.`, message.message_id); return; }
  const answer = message.text.trim();
  if (!answer || answer.length > 3000) { send_(message.chat.id, 'Please send a text reply of at most 3000 characters.', message.message_id); return; }
  const name = [message.from.first_name, message.from.last_name].filter(Boolean).join(' ') || String(message.from.id);
  sheet.getRange(number, 8, 1, 5).setValues([['answered', answer, `${name} (${message.from.id})`, row[10], new Date()]]);
  send_(group, `Answered by ${name}: ${row[3]} / ${row[4]}. The video session will continue when its machine is online.`);
  if (String(message.chat.id) !== String(group)) send_(message.chat.id, 'Answer received.');
}
function pollTelegram() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const p = props_();
    const offset = Number(p.getProperty('TELEGRAM_OFFSET') || 0);
    const updates = telegram_('getUpdates', { offset, timeout: 0, limit: 100, allowed_updates: ['message'] });
    for (const u of updates) {
      try { handleUpdate_(u); p.setProperty('TELEGRAM_OFFSET', String(u.update_id + 1)); }
      catch (error) { console.error(`Update ${u.update_id}: ${error.message || error}`); break; }
    }
  } finally { lock.releaseLock(); }
}
function install() {
  ['BOT_TOKEN', 'GROUP_CHAT_ID', 'TOKEN', 'SHEET_ID'].forEach((name) => { if (!props_().getProperty(name)) throw new Error(`Set ${name} in Script Properties first.`); });
  sheet_(REQUESTS, REQUEST_HEADERS);
  sheet_(MEMBERS, ['User ID', 'Private chat', 'Name']);
  telegram_('deleteWebhook', { drop_pending_updates: false });
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === 'pollTelegram').forEach(ScriptApp.deleteTrigger);
  ScriptApp.newTrigger('pollTelegram').timeBased().everyMinutes(1).create();
}
function discoverGroupId() {
  const updates = telegram_('getUpdates', { timeout: 0, limit: 100, allowed_updates: ['message'] });
  updates.filter((u) => u.message && u.message.chat.type !== 'private').forEach((u) => {
    console.log(`${u.message.chat.title}: ${u.message.chat.id}`);
  });
}
