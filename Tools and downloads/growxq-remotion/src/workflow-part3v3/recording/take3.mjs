// Part 3 v3: build the invoice reminder workflow from an empty canvas, one step at a time, testing each step.
// Usage: node take3.mjs <OUT> [rehearse]   (rehearse = no screencast, screenshots at each mark)
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { launch, BASE } from '/home/user/p3/rec/common.mjs';
const OUT = process.argv[2]; const REH = process.argv[3] === 'rehearse';
const INV = fs.readFileSync('/home/user/p3/invid.txt', 'utf8').trim();
const PROJ = 'RCDSBL6MB9tF37CS';
fs.mkdirSync(`${OUT}/frames`, { recursive: true }); fs.mkdirSync(`${OUT}/shots`, { recursive: true });
const { browser, ctx, page } = await launch();
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
const cdp = await ctx.newCDPSession(page);
const frames = []; let fi = 0; let t0 = Date.now();
cdp.on('Page.screencastFrame', async (f) => { const n = String(fi++).padStart(6, '0'); fs.writeFileSync(`${OUT}/frames/${n}.jpg`, Buffer.from(f.data, 'base64')); frames.push({ n, t: f.metadata.timestamp - t0 / 1000 }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await page.addInitScript(() => {
  localStorage.setItem('N8N_THEME', 'dark');
  const css = `.schema-item:has([data-node-type="n8n-nodes-base.scheduleTrigger"]) [data-test-id="run-data-schema-item-value"]{filter:blur(7px)}
    body.blur-out [data-test-id="output-panel"] td{filter:blur(8px)}`;
  const addCss = () => { if (document.head && !document.getElementById('gx-css')) { const s = document.createElement('style'); s.id = 'gx-css'; s.textContent = css; document.head.appendChild(s); } };
  const EM = /[\w.-]+@[\w-]+\.\w+/; const TM = /\b\d{1,2}:\d{2}(:\d{2})?\b/;
  const scan = () => {
    addCss();
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const s = n.textContent; if (EM.test(s) || TM.test(s)) { const e = n.parentElement; if (e && e.getBoundingClientRect().height < 44 && e.style.filter !== 'blur(7px)') e.style.filter = 'blur(7px)'; } }
    document.querySelectorAll('input,textarea').forEach((e) => { if (/@[\w-]+\.\w+/.test(e.value || '') && e.style.filter !== 'blur(7px)') e.style.filter = 'blur(7px)'; });
  };
  setInterval(() => { try { scan(); } catch (e) {} }, 60);
});
const ev = []; const marks = [];
let cx = 960, cy = 540;
const now = () => (Date.now() - t0) / 1000;
const log = (e) => ev.push({ t: Number(now().toFixed(3)), x: Math.round(cx), y: Math.round(cy), e });
let shotN = 0;
const mark = async (name) => { marks.push({ name, t: Number(now().toFixed(3)) }); console.log('mark', name, now().toFixed(1)); if (REH) await page.screenshot({ path: `${OUT}/shots/${String(shotN++).padStart(3, '0')}-${name}.png` }); };
const wait = (s) => page.waitForTimeout(s * 1000);
async function move(x, y, dur = 0.9) {
  const n = Math.max(2, Math.round(dur * 30)); const sx = cx, sy = cy;
  for (let i = 1; i <= n; i++) { const k = i / n, e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; cx = sx + (x - sx) * e; cy = sy + (y - sy) * e; await page.mouse.move(cx, cy); log('move'); await page.waitForTimeout(1000 / 30); }
}
async function click(x, y, dur = 0.9) { await move(x, y, dur); await wait(0.25); log('down'); await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up(); log('up'); }
async function dbl(x, y, dur = 0.9) { await move(x, y, dur); await wait(0.2); log('down'); await page.mouse.dblclick(x, y); log('up'); }
async function box(loc) { await loc.first().waitFor({ state: 'visible', timeout: 15000 }); return loc.first().boundingBox(); }
async function clickLoc(loc, fx = 0.5, fy = 0.5, dur = 0.9) { const b = await box(loc); await click(b.x + b.width * fx, b.y + b.height * fy, dur); return b; }
async function hoverLoc(loc, hold = 1.2, fx = 0.5, fy = 0.5, dur = 0.9) { const b = await box(loc).catch(() => null); if (b) await move(b.x + Math.min(b.width * fx, 300), b.y + b.height * fy, dur); else console.log('miss hover'); await wait(hold); }
async function type(text, delay = 70) { for (const ch of text) { await page.keyboard.type(ch); await page.waitForTimeout(delay); } }
async function key(k) { await page.keyboard.press(k); await wait(0.15); }
async function dragLoc(src, dst, fx = 0.5, fy = 0.5) {
  const a = await box(src); const b = await box(dst);
  await move(a.x + 24, a.y + a.height / 2, 0.9); await wait(0.35); log('down'); await page.mouse.down();
  await move(a.x + 70, a.y + a.height / 2 + 10, 0.3);
  await move(b.x + b.width * fx, b.y + Math.min(b.height * fy, b.height - 6), 1.1); await wait(0.45);
  log('up'); await page.mouse.up(); await wait(0.9);
}
const ndv = () => page.locator('[data-test-id="ndv"]');
const pill = (name, valueHas) => ndv().locator(`[data-test-id="run-data-schema-node-name"][data-name="${name}"]${valueHas ? `[data-value*="${valueHas}"]` : ''}`);
const P = (id) => page.locator(`[data-test-id="parameter-input-${id}"]`);
const node = (name) => page.locator(`[data-test-id="canvas-node"][data-node-name="${name}"]`);
async function blank() { await click(1720, 960, 0.5); await wait(0.4); }
async function execStep() { await clickLoc(page.locator('[data-test-id="node-execute-button"]')); await wait(2.8); }
async function closeNdv() { await clickLoc(page.locator('[data-test-id="ndv-close-button"]'), 0.5, 0.5, 0.7); await wait(1.2); }
async function fit() { await clickLoc(page.locator('[data-test-id="zoom-to-fit"]'), 0.5, 0.5, 0.7); await wait(1.0); }
async function rename(name) {
  await clickLoc(ndv().locator('[data-test-id="node-title-container"] [data-test-id="inline-edit-preview"]'), 0.3);
  await wait(0.3); await key('ControlOrMeta+a'); await type(name, 55); await key('Enter'); await wait(0.8);
}
async function pick(text) { // node creator item by exact name
  await clickLoc(page.locator('[data-test-id="node-creator"]').getByText(text, { exact: true }), 0.3); await wait(1.3);
}
async function search(text) { await wait(0.6); await type(text, 85); await wait(1.2); }
async function option(re) { await clickLoc(page.locator('.el-select-dropdown__item, [role="option"]').filter({ hasText: re }).first(), 0.3, 0.5, 0.7); await wait(0.7); }
async function menu(name) { await clickLoc(page.getByRole('menuitem', { name, exact: true }).last(), 0.3, 0.5, 0.7); await wait(0.6); }
async function plusAfter(name, idx = 0) { // the + on a node's output (idx 0 = first/true output)
  const wrap = page.locator(`.vue-flow__node:has([data-node-name="${name}"])`);
  const id = await wrap.first().getAttribute('data-id');
  const plus = page.locator(`[data-test-id="canvas-handle-plus-wrapper"]`);
  const all = await plus.evaluateAll((els, nid) => els.map((e, i) => ({ i, nid: e.closest('.vue-flow__handle')?.getAttribute('data-nodeid') || e.closest('[data-nodeid]')?.getAttribute('data-nodeid'), r: e.getBoundingClientRect() })), id);
  const mine = all.filter((h) => h.nid === id).sort((a, b) => a.r.y - b.r.y);
  const h = mine[idx] || null;
  if (!h) { console.log('no plus for', name, JSON.stringify(all.map((x) => x.nid)), id); }
  const p = page.locator('[data-test-id="canvas-handle-plus"]').nth(h ? h.i : 0);
  await clickLoc(p, 0.5, 0.5, 1.0); await wait(1.2);
}
async function openNode(name) { const b = await box(node(name)); await move(b.x + b.width / 2, b.y + b.height / 2, 1.0); await wait(0.5); await dbl(b.x + b.width / 2, b.y + b.height / 2, 0.2); await wait(1.8); }
async function dismissModal() { const m = page.locator('#app-modals'); const t = await m.innerText().catch(() => ''); if (/AI tool/.test(t)) { await m.getByText('Skip', { exact: true }).click().catch(() => {}); await wait(0.6); } }
async function goto(url, w = 3) { await page.goto(url); await wait(w); }
async function openTable() {
  await goto(`${BASE}/projects/${PROJ}/datatables/${INV}`, 3);
  const cols = await page.$$eval('.ag-header-cell', (els) => els.map((e) => [e.getAttribute('col-id'), e.innerText.trim()]));
  for (const [col, txt] of cols) {
    if (!col || col === 'id' || col.startsWith('ag-Grid')) continue;
    const cur = await page.$eval(`.ag-header-cell[col-id="${col}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x, r.width]; }).catch(() => null);
    if (!cur || cur[1] < 60) continue;
    const target = /email/.test(txt) ? 250 : /client/.test(txt) ? 190 : 140;
    await page.mouse.move(cur[0] + cur[1] - 2, 83); await page.mouse.down(); await page.mouse.move(cur[0] + target, 83, { steps: 4 }); await page.mouse.up();
  }
  await page.mouse.move(cx, cy); await wait(0.8);
}
async function nodeNames() { return page.$$eval('[data-test-id="canvas-node"]', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [e.getAttribute('data-node-name'), r.x]; })); }
async function pasteNew(before) { const after = await nodeNames(); const b = new Set(before.map((x) => x[0])); const nw = after.filter((x) => !b.has(x[0])).sort((p, q) => p[1] - q[1]).map((x) => x[0]); console.log('pasted', nw); return nw; }
const cond = (i) => page.locator('[data-test-id="filter-condition"]').nth(i);
const reset = () => execSync('python3 /home/user/p3/v3/reset3.py keepexec', { stdio: 'inherit' });

// ------------------------------------------------------------------
reset();
await goto(`${BASE}/home/workflows`, 3);
t0 = Date.now();
if (!REH) await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });

// S3 the tracker
await openTable(); await mark('s3.1'); await move(700, 300, 1.0); await wait(1.5);
await mark('s3.2'); for (const x of [190, 340, 520, 700, 860]) { await move(x, 150, 0.8); await wait(0.9); }
await mark('s3.3'); for (const x of [1000, 1150, 1300]) { await move(x, 150, 0.8); await wait(1.0); } await move(1150, 330, 0.8); await wait(1.5);

// S4 create the workflow
await goto(`${BASE}/home/workflows`, 2.5); await mark('s4.4');
await clickLoc(page.getByRole('button', { name: 'Create workflow' }), 0.4); await wait(3.0); await move(980, 400, 1.0); await wait(1.0);
await mark('s4.5');
await clickLoc(page.locator('[data-test-id="workflow-name-input"] [data-test-id="inline-edit-preview"], [data-test-id="canvas-breadcrumbs"] [data-test-id="inline-edit-preview"]'), 0.4);
await wait(0.4); await key('ControlOrMeta+a'); await type('Invoice reminders', 70); await key('Enter'); await wait(1.2);

// S5 trigger
await mark('s5.1'); await hoverLoc(page.locator('[data-test-id="canvas-plus-button"]'), 2.0);
await mark('s5.2'); await clickLoc(page.locator('[data-test-id="canvas-plus-button"]')); await search('schedule');
await hoverLoc(page.locator('[data-test-id="node-creator"]').getByText('Schedule Trigger', { exact: true }), 0.8, 0.3); await pick('Schedule Trigger');
await mark('s5.3'); await hoverLoc(P('field'), 0.1); await hoverLoc(page.locator('[data-test-id="ndv"]').getByText('Trigger Interval', { exact: true }), 1.2, 0.5, 2.2); await hoverLoc(page.locator('[data-test-id="ndv"]').getByText('Days Between Triggers', { exact: true }), 1.6, 0.5, 2.2);
await mark('s5.4'); await clickLoc(P('triggerAtHour'), 0.4); await wait(0.6); await option(/^9am$/); await wait(1.0);

// S6 test the trigger
await mark('s6.1'); await page.evaluate(() => document.body.classList.add('blur-out')); await execStep();
await mark('s6.2'); await move(1100, 190, 1.0); await wait(2.5); await move(600, 420, 1.0); await wait(1.5);

// S7 read the invoices
await mark('s7.1'); await wait(1.0);
await mark('s7.2'); await closeNdv(); await page.evaluate(() => document.body.classList.remove('blur-out'));
await plusAfter('Schedule Trigger'); await search('data table'); await pick('Data table');
await hoverLoc(page.locator('[data-test-id="node-creator"]').getByText('Get row(s)', { exact: true }), 0.8, 0.3); await pick('Get row(s)');
await mark('s7.3'); await clickLoc(page.locator('[data-test-id="rlc-input"]'), 0.4); await wait(1.0); await clickLoc(page.locator('[data-test-id="rlc-item"]').filter({ hasText: 'Invoice tracker' }), 0.3); await wait(1.0);
await clickLoc(P('returnAll'), 0.1); await wait(1.0);
await mark('s7.4'); await rename('Read invoices');

// S8 test the read
await mark('s8.1'); await execStep();
await mark('s8.2'); for (const y of [187, 232, 277, 322, 367]) { await move(1300, y, 0.6); await wait(0.6); }

// S9 days to due: add the node
await mark('s9.1'); await closeNdv(); await hoverLoc(node('Read invoices'), 1.5);
await mark('s9.2'); await plusAfter('Read invoices'); await search('date'); await pick('Date & Time');
await hoverLoc(page.locator('[data-test-id="node-creator"]').getByText('Get Time Between Dates', { exact: true }), 0.8, 0.3); await pick('Get Time Between Dates');

// S10 set it up
await mark('s10.1'); await hoverLoc(pill('invoice'), 0.6, 0.4); await hoverLoc(pill('due_date'), 0.6, 0.4); await hoverLoc(pill('status'), 1.0, 0.4);
await mark('s10.2'); await dragLoc(pill('due_date'), P('endDate'), 0.3); await blank();
await mark('s10.3'); await clickLoc(ndv().getByText('Variables and context', { exact: true }), 0.3); await wait(1.0);
await dragLoc(pill('$today'), P('startDate'), 0.3); await blank();
await mark('s10.4'); await hoverLoc(P('units'), 1.0, 0.3); await clickLoc(P('outputFieldName').locator('input'), 0.5); await key('ControlOrMeta+a'); await type('days_to_due', 70); await blank();
await mark('s10.5'); await clickLoc(page.locator('[data-test-id="collection-parameter-add"]'), 0.5); await wait(0.6); await option(/^Include Input Fields/); await wait(0.6); await clickLoc(P('includeInputFields'), 0.1); await wait(0.8);
await mark('s10.6'); await rename('Days to due');

// S11 test it
await mark('s11.1'); await execStep();
await mark('s11.2'); { const b = await box(page.locator('[data-test-id="output-panel"] table')); await move(b.x + 300, b.y + 120, 0.8); for (let i = 0; i < 12; i++) { await page.mouse.wheel(150, 0); await wait(0.08); } await wait(0.8); }
await mark('s11.3'); { const cells = page.locator('[data-test-id="output-panel"] tbody tr'); const n = await cells.count(); for (let i = 0; i < n; i++) { const b = await cells.nth(i).boundingBox(); await move(1700, b.y + b.height / 2, 0.6); await wait(0.9); } }

// S12 reminder 1 rules
await mark('s12.1'); await closeNdv(); await hoverLoc(node('Days to due'), 1.2);
await mark('s12.2'); await plusAfter('Days to due'); await search('if'); await clickLoc(page.locator('[data-test-id="node-creator"] [data-test-id="node-creator-item-name"]').filter({ hasText: /^If$/ }), 0.3); await wait(2.0);
await mark('s12.3'); await dragLoc(pill('status'), cond(0).locator('[data-test-id="filter-condition-left"]'), 0.4); await blank();
await clickLoc(cond(0).locator('[data-test-id="filter-condition-right"] input'), 0.3); await type('unpaid'); await blank();
await mark('s12.4'); await clickLoc(page.locator('[data-test-id="filter-add-condition"]'), 0.5); await wait(0.7);
await dragLoc(pill('days'), cond(1).locator('[data-test-id="filter-condition-left"]'), 0.4); await blank();
await clickLoc(cond(1).locator('[data-test-id="filter-condition-right"] input'), 0.3); await key('ControlOrMeta+a'); await type('3'); await blank();
await mark('s12.5'); await clickLoc(page.locator('[data-test-id="filter-add-condition"]'), 0.5); await wait(0.7);
await dragLoc(pill('reminder_1'), cond(2).locator('[data-test-id="filter-condition-left"]'), 0.4); await blank();
await clickLoc(cond(2).locator('[data-test-id="filter-operator-select"]'), 0.5); await wait(0.7);
{ const b = await box(page.getByRole('menuitem', { name: 'String' })); await move(b.x + 40, b.y + b.height / 2, 0.6); await wait(0.8); } await menu('is empty');
await mark('s12.6'); for (let i = 0; i < 3; i++) { await hoverLoc(cond(i), 1.1, 0.15); }
await mark('s12.7'); await rename('Reminder 1: 3 days before?');

// S13 test it
await mark('s13.1'); await execStep();
await mark('s13.2'); await move(1500, 200, 0.8); await wait(2.0);
await mark('s13.3'); await clickLoc(page.locator('[data-test-id="output-panel"]').getByText(/^False Branch/), 0.4); await wait(1.0);
for (const y of [200, 245, 290, 335]) { await move(1500, y, 0.6); await wait(0.6); }

// S14 mark reminder 1
await mark('s14.1'); await closeNdv(); await fit(); await hoverLoc(node('Reminder 1: 3 days before?'), 1.0);
await mark('s14.2'); await plusAfter('Reminder 1: 3 days before?', 0); await search('data table'); await pick('Data table'); await pick('Update row(s)');
await mark('s14.3'); await clickLoc(page.locator('[data-test-id="rlc-input"]'), 0.4); await wait(1.0); await clickLoc(page.locator('[data-test-id="rlc-item"]').filter({ hasText: 'Invoice tracker' }), 0.3); await wait(1.5);
await clickLoc(ndv().getByText('Add Condition', { exact: true }), 0.5); await wait(1.0);
await clickLoc(P('keyName'), 0.4); await wait(0.6); await option(/^invoice/);
await mark('s14.4'); await dragLoc(pill('invoice'), P('keyValue'), 0.4); await blank();
await mark('s14.5'); { const b = await box(ndv().getByText('Values to update', { exact: true })); await click(1141, b.y + b.height / 2, 0.8); await wait(0.7); } await menu('Remove All Columns'); await wait(0.6);
await clickLoc(ndv().getByText('Add column to send'), 0.5); await wait(0.7); await menu('reminder_1'); await wait(0.6);
await clickLoc(P('reminder_1').locator('input, textarea'), 0.4); await type('sent'); await blank();
await mark('s14.6'); await rename('Mark reminder 1'); await execStep();
await mark('s14.7'); { const b = await box(page.locator('[data-test-id="output-panel"]').getByText('sent', { exact: true })); await move(b.x + 20, b.y + 8, 0.8); await wait(2.0); }

// S15 email reminder 1
await mark('s15.1'); await closeNdv(); await fit(); await plusAfter('Mark reminder 1'); await search('send email'); await pick('Send Email'); await pick('Send an Email'); await wait(0.5);
await mark('s15.2'); await hoverLoc(page.locator('[data-test-id="node-credentials-select"]'), 1.8, 0.4);
await mark('s15.3'); await clickLoc(P('fromEmail').locator('input'), 0.4); await type('accounts@growxq-demo.example', 45); await blank();
await dragLoc(pill('email'), P('toEmail'), 0.4); await blank();
await mark('s15.4'); await clickLoc(P('subject').locator('input'), 0.4); await type('Friendly reminder: invoice', 55);
await dragLoc(pill('invoice'), P('subject'), 0.97); await key('ControlOrMeta+End'); await type(' is due in 3 days', 55); await blank();
await mark('s15.5'); await clickLoc(P('emailFormat'), 0.4); await wait(0.6); await option(/^Text/); await wait(0.6);
{ const T = P('text'); await clickLoc(T.locator('textarea, input, .cm-content').first(), 0.3); await type('Hello', 55);
  await dragLoc(pill('client'), T, 0.95, 0.85); await key('ControlOrMeta+End'); await type(' team,', 55); await key('Enter'); await key('Enter');
  await type('This is a reminder that invoice ', 45); await dragLoc(pill('invoice'), T, 0.95, 0.85); await key('ControlOrMeta+End');
  await type(' for Rs ', 55); await dragLoc(pill('amount'), T, 0.95, 0.85); await key('ControlOrMeta+End');
  await type(' is due on ', 55); await dragLoc(pill('due_date'), T, 0.95, 0.85); await key('ControlOrMeta+End');
  await type('.', 55); await key('Enter'); await key('Enter'); await type('Thank you,', 50); await key('Enter'); await type('Accounts team', 50); await blank(); }
await mark('s15.6'); await clickLoc(page.locator('[data-test-id="collection-parameter-add"]'), 0.5); await wait(0.6); await option(/^Append n8n Attribution/); await wait(0.6);
await clickLoc(P('appendAttribution'), 0.1); await wait(0.6); await rename('Email reminder 1');

// S16 test the email
await mark('s16.1'); await execStep(); await move(1500, 300, 0.8); await wait(1.2);
const WFURL = `${BASE}/workflow/` + page.url().match(/workflow\/([^/?]+)/)[1];
await mark('s16.2'); await goto('http://localhost:8025/', 2.5); await move(560, 140, 0.9); await wait(1.0);
{ const m = page.locator('.message').first(); const b = await m.boundingBox().catch(() => null); if (b) { await click(b.x + 300, b.y + b.height / 2, 0.9); await wait(1.5); await move(900, 420, 1.0); await wait(3.0); } }

// S17 copy for reminder 2
await goto(WFURL, 4); await fit(); await mark('s17.1'); for (const n of ['Reminder 1: 3 days before?', 'Mark reminder 1', 'Email reminder 1']) await hoverLoc(node(n), 0.7);
await mark('s17.2');
await clickLoc(node('Reminder 1: 3 days before?')); await wait(0.4);
for (const n of ['Mark reminder 1', 'Email reminder 1']) { const b = await box(node(n)); await move(b.x + b.width / 2, b.y + b.height / 2, 0.8); await page.keyboard.down('Control'); log('down'); await page.mouse.down(); await page.mouse.up(); log('up'); await page.keyboard.up('Control'); await wait(0.4); }
await key('ControlOrMeta+c'); await wait(0.8); await dismissModal();
const before2 = await nodeNames(); await move(1100, 860, 0.9); await key('ControlOrMeta+v'); await wait(1.5); const [IF2, MK2, EM2] = await pasteNew(before2);
await mark('s17.3');
{ const out = page.locator('.vue-flow__node:has([data-node-name="Days to due"]) [data-test-id="canvas-node-output-handle"]').first();
  const inn = page.locator(`.vue-flow__node:has([data-node-name="${IF2}"]) [data-test-id="canvas-node-input-handle"]`).first();
  const a = await box(out), b = await box(inn);
  await move(a.x + a.width / 2, a.y + a.height / 2, 0.9); await wait(0.3); log('down'); await page.mouse.down(); await move(a.x + 60, a.y + 40, 0.3); await move(b.x + b.width / 2, b.y + b.height / 2, 1.2); await wait(0.4); log('up'); await page.mouse.up(); await wait(1.0); }

// S18 edit reminder 2 and test
await mark('s18.1'); await openNode(IF2);
await clickLoc(cond(1).locator('[data-test-id="filter-condition-right"] input'), 0.3); await key('ControlOrMeta+a'); await type('0'); await blank();
await clickLoc(cond(2).locator('[data-test-id="filter-condition-left"] .cm-content'), 0.6); await key('ControlOrMeta+a'); await key('Backspace'); await blank();
await dragLoc(pill('reminder_2'), cond(2).locator('[data-test-id="filter-condition-left"]'), 0.4); await blank();
await rename('Reminder 2: due today?'); await execStep(); await closeNdv();
await mark('s18.2'); await openNode(MK2);
{ const r = page.locator('[data-test-id="input-label"]').filter({ hasText: /^reminder_1/ }); await hoverLoc(r, 0.5, 0.2); await clickLoc(page.locator('[data-test-id="remove-field-button-reminder_1"]'), 0.5, 0.5, 0.5); await wait(0.6); }
await clickLoc(ndv().getByText('Add column to send'), 0.5); await wait(0.7); await menu('reminder_2'); await wait(0.6);
await clickLoc(P('reminder_2').locator('input, textarea'), 0.4); await type('sent'); await blank();
await rename('Mark reminder 2'); await execStep(); await closeNdv();
await mark('s18.3'); await openNode(EM2);
await clickLoc(P('subject').locator('.cm-content'), 0.5); await key('ControlOrMeta+a'); await key('Backspace'); await type('Payment due today: invoice ', 55); await blank();
await dragLoc(pill('invoice'), P('subject'), 0.97); await blank();
await mark('s18.4'); await rename('Email reminder 2');
await mark('s18.5'); await execStep(); await move(1500, 300, 0.8); await wait(1.2); await closeNdv();

// S19 reminder 3 (same edits, quicker)
await fit(); await mark('s19.1');
await clickLoc(node('Reminder 2: due today?')); await wait(0.3);
for (const n of ['Mark reminder 2', 'Email reminder 2']) { const b = await box(node(n)); await move(b.x + b.width / 2, b.y + b.height / 2, 0.6); await page.keyboard.down('Control'); log('down'); await page.mouse.down(); await page.mouse.up(); log('up'); await page.keyboard.up('Control'); await wait(0.3); }
await key('ControlOrMeta+c'); await wait(0.6); await dismissModal(); const before3 = await nodeNames(); await move(1100, 980, 0.7); await key('ControlOrMeta+v'); await wait(1.5); const [IF3, MK3, EM3] = await pasteNew(before3); await fit();
{ const out = page.locator('.vue-flow__node:has([data-node-name="Days to due"]) [data-test-id="canvas-node-output-handle"]').first();
  const inn = page.locator(`.vue-flow__node:has([data-node-name="${IF3}"]) [data-test-id="canvas-node-input-handle"]`).first();
  const a = await box(out), b = await box(inn);
  await move(a.x + a.width / 2, a.y + a.height / 2, 0.7); log('down'); await page.mouse.down(); await move(a.x + 60, a.y + 40, 0.3); await move(b.x + b.width / 2, b.y + b.height / 2, 1.0); await wait(0.3); log('up'); await page.mouse.up(); await wait(0.8); }
await openNode(IF3);
await clickLoc(cond(1).locator('[data-test-id="filter-condition-right"] input'), 0.3); await key('ControlOrMeta+a'); await type('-7'); await blank();
await clickLoc(cond(2).locator('[data-test-id="filter-condition-left"] .cm-content'), 0.6); await key('ControlOrMeta+a'); await key('Backspace'); await blank();
await dragLoc(pill('reminder_3'), cond(2).locator('[data-test-id="filter-condition-left"]'), 0.4); await blank();
await rename('Reminder 3: 7 days late?'); await execStep(); await closeNdv();
await openNode(MK3);
{ const r = page.locator('[data-test-id="input-label"]').filter({ hasText: /^reminder_2/ }); await hoverLoc(r, 0.4, 0.2); await clickLoc(page.locator('[data-test-id="remove-field-button-reminder_2"]'), 0.5, 0.5, 0.5); await wait(0.5); }
await clickLoc(ndv().getByText('Add column to send'), 0.5); await wait(0.6); await menu('reminder_3'); await wait(0.5);
await clickLoc(P('reminder_3').locator('input, textarea'), 0.4); await type('sent'); await blank();
await rename('Mark reminder 3'); await execStep(); await closeNdv();
await openNode(EM3);
await clickLoc(P('subject').locator('.cm-content'), 0.5); await key('ControlOrMeta+a'); await key('Backspace'); await type('Payment overdue: invoice ', 50); await blank();
await dragLoc(pill('invoice'), P('subject'), 0.97); await blank();
await rename('Email reminder 3');
await mark('s19.2'); await execStep(); await move(1500, 300, 0.8); await wait(1.2); await closeNdv();

// S20 tidy up and run the whole workflow
await mark('s20.1'); await clickLoc(page.locator('[data-test-id="tidy-up-button"]'), 0.5); await wait(1.2); await fit(); await move(960, 900, 0.9); await wait(1.5);
reset(); await page.reload(); await wait(4); await fit();
await mark('s20.2'); await move(700, 700, 1.0); await wait(2.0);
await mark('s20.3'); await clickLoc(page.getByRole('button', { name: /Execute workflow/i })); await wait(5.0);
for (const n of ['Email reminder 1', 'Email reminder 2', 'Email reminder 3']) await hoverLoc(node(n), 0.9);
await mark('s20.4'); await goto('http://localhost:8025/', 2.5); await move(560, 200, 0.9); await wait(2.5);
await mark('s20.5'); await openTable(); for (const x of [1000, 1150, 1300]) { await move(x, 200, 0.8); await wait(1.0); }

// S21 run again
await goto(WFURL, 4); await fit(); await mark('s21.1');
await clickLoc(page.getByRole('button', { name: /Execute workflow/i })); await wait(5.0);
for (const n of ['Reminder 1: 3 days before?', 'Reminder 2: due today?', 'Reminder 3: 7 days late?']) await hoverLoc(node(n), 0.9);

// S22 publish
await mark('s22.1'); await clickLoc(page.locator('[data-test-id="workflow-open-publish-modal-button"]'), 0.5); await wait(1.5);
await clickLoc(page.locator('#app-modals').getByRole('button', { name: 'Publish', exact: true }), 0.5); await wait(2.5); await move(1400, 300, 0.9); await wait(2.0);
await mark('end');
if (!REH) { await cdp.send('Page.stopScreencast'); await wait(0.5); }
fs.writeFileSync(`${OUT}/take.cursor.json`, JSON.stringify({ events: ev }));
fs.writeFileSync(`${OUT}/take.marks.json`, JSON.stringify(marks, null, 1));
fs.writeFileSync(`${OUT}/frames.json`, JSON.stringify(frames));
fs.writeFileSync(`${OUT}/wfurl.txt`, WFURL);
await ctx.close(); await browser.close();
console.log('done', now().toFixed(1));
