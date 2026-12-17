import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.CHROME, args:['--no-sandbox'] });
const ctx = await b.newContext({ viewport:{width:1280,height:900} });
const pg = await ctx.newPage();
const errs=[];
pg.on('pageerror',e=>errs.push('PAGEERROR: '+e.message));
pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE: '+m.text())});
await pg.goto('http://127.0.0.1:5173/', { waitUntil:'networkidle' });
await pg.waitForTimeout(1200);
// Landing
await pg.evaluate(()=>go('pf')); await pg.waitForTimeout(2200);
await pg.screenshot({ path:'scripts/pf-landing.png' });
// Quiz
await pg.evaluate(()=>{window.PFS={i:0,a:{}};render()}); await pg.waitForTimeout(500);
await pg.screenshot({ path:'scripts/pf-quiz.png' });
// Results
await pg.evaluate(async()=>{
  const Q=__TV.PFD.q;
  const a={};Q.forEach(q=>(a[q.id]=q.options.slice(0,2).map(o=>o.id)));
  const r=pfCalc(a);
  DB.pfr={n:r.n,top:r.top,maj:r.maj.map(x=>x.nameEnglish),car:r.car.map(x=>x.titleEnglish),at:Date.now()};
  save(); go('pfres',{r:DB.pfr,anim:1});
}); await pg.waitForTimeout(1500);
await pg.screenshot({ path:'scripts/pf-results.png', fullPage:true });
console.log('DB.pfr set:', await pg.evaluate(()=>!!DB.pfr));
console.log(JSON.stringify({errs:errs.slice(0,20)},null,2));
await b.close();
