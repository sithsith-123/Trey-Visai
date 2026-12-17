import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: '/Users/chhounrabrasith/Library/Caches/ms-playwright/chromium-1248/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing', args:['--no-sandbox'] });
const ctx = await b.newContext({ viewport:{width:1280,height:900} });
const pg = await ctx.newPage();
await pg.goto('http://127.0.0.1:5173/', { waitUntil:'networkidle' });
await pg.waitForTimeout(2500);
await pg.screenshot({ path:'scripts/shot-home.png', fullPage:false });
const info = await pg.evaluate(() => ({
  hash: location.hash,
  appHTML: (document.getElementById('app')?.innerHTML||'').slice(0,400),
  title: document.title,
}));
console.log(JSON.stringify(info,null,2));
await b.close();
