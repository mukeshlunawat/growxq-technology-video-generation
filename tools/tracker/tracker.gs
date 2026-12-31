/**
 * GrowXQ video tracker: web app that lets scripts/track.mjs update the "Videos" tab directly.
 * Bound to the GrowXQ video tracker Google Sheet (Extensions > Apps Script).
 *
 * One-time setup (the owner):
 *   1. Run makeToken() once (Run button). Approve the permissions. Copy the token from the execution log
 *      into the project's keys file as GROWXQ_TRACKER_TOKEN=...
 *   2. Deploy > New deployment > Web app: Execute as "Me", Who has access "Anyone".
 *      Copy the web app URL into the keys file as GROWXQ_TRACKER_URL=...
 * Re-run makeToken() to rotate the token (then update the keys file).
 *
 * Request (POST, JSON): { token, slug, video, status, next, waiting, updated, topic?, delivered?, driveFolder?, finalVideo?, title? }
 * Finds the row by Slug, then by Video name; appends a new row if none. Never touches "Owner notes".
 */
var TAB = 'Videos';
var STATUSES = ['To do', 'Research', 'Script', 'Script QA', 'Pre-go: waiting for GO', 'Voice', 'Recording',
  'Scenes and stills', 'Stills: waiting for approval', 'Parts and QA', 'Parts: waiting for review',
  'Assembly and final QA', 'Packaging', 'Delivered', 'On hold', 'Dropped'];

function makeToken() {
  var token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('TOKEN', token);
  Logger.log('GROWXQ_TRACKER_TOKEN=' + token);
}

function doPost(e) {
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || req.token !== token) return reply({ ok: false, error: 'bad token' });
    if (!req.slug && !req.video) return reply({ ok: false, error: 'slug or video required' });
    if (req.status && STATUSES.indexOf(req.status) < 0) return reply({ ok: false, error: 'unknown status' });
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try { return reply(update(req)); } finally { lock.releaseLock(); }
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function doGet() { return reply({ ok: true, service: 'GrowXQ video tracker' }); }

function update(req) {
  var sh = SpreadsheetApp.getActive().getSheetByName(TAB);
  var data = sh.getDataRange().getValues();
  var head = data[0].map(String);
  var col = function (name) { var i = head.indexOf(name); if (i < 0) throw new Error('missing column ' + name); return i; };
  var cSlug = col('Slug'), cVideo = col('Video name');
  var row = -1;
  for (var r = 1; r < data.length && row < 0; r++) if (req.slug && String(data[r][cSlug]) === req.slug) row = r;
  for (var r2 = 1; r2 < data.length && row < 0; r2++) if (req.video && String(data[r2][cVideo]) === req.video) row = r2;
  var today = req.updated || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var isNew = row < 0;
  if (isNew) {
    var last = 1, maxId = 0;
    for (var k = 1; k < data.length; k++) {
      if (data[k].join('') !== '' && String(data[k][col('ID')]) !== '') last = k + 1;
      maxId = Math.max(maxId, Number(data[k][col('ID')]) || 0);
    }
    row = data.length; // first completely empty row after the last video (keeps the note row)
    for (var e2 = last; e2 < data.length; e2++) if (data[e2].join('') === '') { row = e2; break; }
    sh.getRange(row + 1, col('ID') + 1).setValue(maxId + 1);
    sh.getRange(row + 1, col('Started') + 1).setValue(today);
    sh.getRange(row + 1, col('Topic') + 1).setValue(req.topic || req.video || req.slug);
  }
  var set = function (name, v) { if (v !== undefined && v !== null) sh.getRange(row + 1, col(name) + 1).setValue(v); };
  set('Slug', req.slug);
  set('Video name', req.video);
  set('Status', req.status);
  set('Next action / notes', req.next || '');
  set('Waiting on', req.waiting || '');
  set('Last updated', today);
  if (req.status === 'Delivered') set('Delivered', req.delivered || today);
  if (req.driveFolder) set('Drive folder', req.driveFolder);
  if (req.finalVideo) set('Final video', req.finalVideo);
  if (req.title) set('Chosen title', req.title);
  return { ok: true, row: row + 1, created: isNew };
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
