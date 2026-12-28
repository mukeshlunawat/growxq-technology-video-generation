import fs from 'node:fs';
import { launch, BASE } from '/home/user/p3/rec/common.mjs';
const [WF, PROJ, INV, OUT] = process.argv.slice(2);
fs.mkdirSync(`${OUT}/frames`, { recursive: true });
const { browser, ctx, page } = await launch();
const cdp = await ctx.newCDPSession(page);
const frames = []; let fi = 0; let t0 = Date.now();
cdp.on('Page.screencastFrame', async (f) => { const n = String(fi++).padStart(6, '0'); fs.writeFileSync(`${OUT}/frames/${n}.jpg`, Buffer.from(f.data, 'base64')); frames.push({ n, t: f.metadata.timestamp - t0 / 1000 }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await page.addInitScript(() => {
  localStorage.setItem('N8N_THEME', 'dark');
  // blur every email address on screen (text and input values)
  const scan = () => {
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (/[\w.-]+@[\w-]+\.\w+/.test(n.textContent)) { const e = n.parentElement; if (e && e.getBoundingClientRect().height < 44 && e.style.filter !== 'blur(7px)') e.style.filter = 'blur(7px)'; } }
    document.querySelectorAll('input,textarea').forEach((e) => { if (/@[\w-]+\.\w+/.test(e.value || '') && e.style.filter !== 'blur(7px)') e.style.filter = 'blur(7px)'; });
  };
  setInterval(() => { try { scan(); } catch (e) {} }, 60);
});
const ev = []; const marks = [];
let cx = 960, cy = 540;
const now = () => (Date.now() - t0) / 1000;
const log = (e) => ev.push({ t: Number(now().toFixed(3)), x: Math.round(cx), y: Math.round(cy), e });
const mark = (name) => { marks.push({ name, t: Number(now().toFixed(3)) }); console.log('mark', name, now().toFixed(1)); };
const wait = (s) => page.waitForTimeout(s * 1000);
async function move(x, y, dur = 1.0) {
  const n = Math.max(2, Math.round(dur * 30)); const sx = cx, sy = cy;
  for (let i = 1; i <= n; i++) { const k = i / n, e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; cx = sx + (x - sx) * e; cy = sy + (y - sy) * e; await page.mouse.move(cx, cy); log('move'); await page.waitForTimeout(1000 / 30); }
}
async function click(x, y, dur) { await move(x, y, dur); log('down'); await page.mouse.down(); await page.waitForTimeout(90); await page.mouse.up(); log('up'); }
async function dbl(x, y, dur) { await move(x, y, dur); log('down'); await page.mouse.dblclick(x, y); log('up'); }
async function nodeXY(name) { return page.$eval(`[data-test-id="canvas-node"][data-node-name="${name}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); }
async function boxOf(sel, idx = 0) { const b = await page.locator(sel).nth(idx).boundingBox().catch(() => null); return b; }
async function hoverText(text, dx = 0, hold = 2.2, dur = 1.0) {
  const b = await page.locator('[data-test-id="ndv"]').getByText(text, { exact: false }).first().boundingBox().catch(() => null);
  if (b) { await move(b.x + Math.min(b.width / 2, 140) + dx, b.y + b.height / 2, dur); } else console.log('miss', text);
  await wait(hold);
}
async function hoverLabelInput(label, hold = 2.4) { // move onto the field under a parameter label
  const b = await page.locator('[data-test-id="ndv"]').getByText(label, { exact: true }).first().boundingBox().catch(() => null);
  if (b) await move(b.x + 120, b.y + b.height + 24, 1.0); else console.log('miss', label);
  await wait(hold);
}
async function openNode(name, m, holdAfter = 1.5) {
  const [x, y] = await nodeXY(name); await move(x, y, 1.1); await wait(1.0);
  await dbl(x, y, 0.2); await wait(1.8); mark(m); await wait(holdAfter);
}
async function closeNode() { await page.keyboard.press('Escape'); await wait(1.4); }
async function openTable(id) {
  await page.goto(`${BASE}/projects/${PROJ}/datatables/${id}`); await wait(3);
  const cols = await page.$$eval('.ag-header-cell', (els) => els.map((e) => [e.getAttribute('col-id'), e.innerText.trim()]));
  for (const [col, txt] of cols) {
    if (!col || col === 'id' || col.startsWith('ag-Grid')) continue;
    const cur = await page.$eval(`.ag-header-cell[col-id="${col}"]`, (e) => { const r = e.getBoundingClientRect(); return [r.x, r.width]; });
    if (cur[1] < 60) continue;
    const target = /email/.test(txt) ? 250 : /client/.test(txt) ? 190 : 140;
    await page.mouse.move(cur[0] + cur[1] - 2, 83); await page.mouse.down(); await page.mouse.move(cur[0] + target, 83, { steps: 4 }); await page.mouse.up();
  }
  await page.mouse.move(cx, cy); await wait(0.8);
}
async function canvas() { await page.goto(`${BASE}/workflow/${WF}`); await wait(4); }
async function inbox() { await page.goto('http://localhost:8025/'); await wait(3); }

await canvas(); await wait(40); await page.reload(); await wait(5);
t0 = Date.now();
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
const condsR = () => page.$$eval('[data-test-id="filter-condition"]', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width - 120, r.y + 18]; })).catch(() => []);
await wait(1.0);
await openNode('Reminder 1: 3 days before?', 'if1-open', 1.0);
{ const c = await condsR(); for (const [qx, qy] of c) { await move(qx, qy, 1.0); await wait(3.0); } }
await wait(1.5); await closeNode();
mark('r23'); { const [x, y] = await nodeXY('Reminder 2: due today?'); await move(x, y, 1.0); await wait(1.0); }
await openNode('Reminder 2: due today?', 'if2-open', 0.8);
{ const c = await condsR(); if (c[1]) { await move(c[1][0], c[1][1], 1.0); await wait(3.0); } }
await closeNode();
{ const [x, y] = await nodeXY('Email reminder 2'); await move(x, y, 1.0); await wait(1.2); }
await openNode('Reminder 3: 7 days late?', 'if3-open', 0.8);
{ const c = await condsR(); if (c[1]) { await move(c[1][0], c[1][1], 1.0); await wait(3.0); } }
await closeNode();
{ const [x, y] = await nodeXY('Email reminder 3'); await move(x, y, 1.0); await wait(1.5); }
mark('end');
await cdp.send('Page.stopScreencast'); await wait(0.5);
fs.writeFileSync(`${OUT}/take.cursor.json`, JSON.stringify({ events: ev }));
fs.writeFileSync(`${OUT}/take.marks.json`, JSON.stringify(marks, null, 1));
fs.writeFileSync(`${OUT}/frames.json`, JSON.stringify(frames));
await ctx.close(); await browser.close();
console.log('done', now().toFixed(1));
