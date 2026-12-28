import { chromium } from '/home/user/p3/pw/node_modules/playwright/index.mjs';
export const CHROME = '/home/user/p3/vg/Tools and downloads/growxq-remotion/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/linux64/chrome-headless-shell-linux64/chrome-headless-shell';
export const BASE = 'http://localhost:5678';
export async function launch({ video } = {}) {
  const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--font-render-hinting=none'] });
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, timezoneId: 'Asia/Kolkata', locale: 'en-IN',
    storageState: '/home/user/p3/rec/state.json', ...(video ? { recordVideo: { dir: video, size: { width: 1920, height: 1080 } } } : {}) }).catch(async () =>
    browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, timezoneId: 'Asia/Kolkata', locale: 'en-IN', ...(video ? { recordVideo: { dir: video, size: { width: 1920, height: 1080 } } } : {}) }));
  const page = await ctx.newPage();
  return { browser, ctx, page };
}
