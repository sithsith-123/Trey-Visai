import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/Users/chhounrabrasith/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', args:['--no-sandbox'] });
const pg = await (await b.newContext()).newPage();
const errs = [];
pg.on('console', m => { if (m.type()==='error') errs.push('CONSOLE '+m.text().slice(0,250)); });
pg.on('pageerror', e => errs.push('PAGEERR '+String(e).slice(0,250)));
await pg.goto('http://127.0.0.1:5173/', { waitUntil:'networkidle' });
await pg.waitForTimeout(2500);
const state = await pg.evaluate(() => ({
  appLen: document.getElementById('app')?.innerHTML.length ?? 0,
  bodyLen: document.body.textContent.length,
  tv: !!window.__TV, rm: !!window.__RMHTML, sb: typeof window.supabase,
  db: (typeof DB !== 'undefined' ? 'DB:'+Object.keys(DB).length : 'noDB'),
  views: (typeof VIEWS !== 'undefined' ? 'VIEWS:'+Object.keys(VIEWS).length : 'noVIEWS'),
}));
console.log(JSON.stringify(state, null, 2));
console.log('errors:', errs.length);
errs.slice(0,25).forEach(e => console.log('  '+e));
await b.close();
