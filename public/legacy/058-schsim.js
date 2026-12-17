/* 058: Scholarships directory + Future Path Simulator (A/B compare) */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=m=>{try{toast(m)}catch(e){}};
const D=()=>(window.__TV&&window.__TV.SCHS)||(typeof SCHS!=='undefined'?SCHS:[]);
/* 058 previously defined VIEWS.schs (warm card design). That view was superseded by the design-system version in 020-script.js, which loads earlier but was clobbered here because this file loads last. Removed so 020's real-photo + sidebar view renders. 058 now ships only the Future Simulator + compare. */

/* ---- Simulator ---- */
const FLD=[['se','Software Engineering',[600,1500,3000],.08],['med','Medicine',[500,1800,4000],.03],['biz','Business',[450,1000,2200],.05],['ds','Data Science',[600,1400,2800],.07],['edu','Education',[350,650,1200],.06],['law','Law',[450,1200,2600],.04]];
const UNI=[['rupp','RUPP',4],['npic','NPIC',2],['itc','ITC',5],['aupp','AUPP',5],['num','NUM',3]];
const SCH=[['none','None',0],['part','Partial',4],['full','Full',8]];
const st=()=>(DB.sim2=DB.sim2||{cmp:false,cur:'A',A:{f:'se',u:'rupp',e:3,s:'none'},B:{f:'biz',u:'num',e:4,s:'part'},res:{}});
function calc(o){const f=FLD.find(x=>x[0]===o.f)||FLD[0],u=UNI.find(x=>x[0]===o.u)||UNI[0],s=SCH.find(x=>x[0]===o.s)||SCH[0],e=+o.e;
 const b=48+e*7+u[2]+s[2];const c=v=>Math.max(20,Math.min(97,Math.round(v)));const m=1+(e-3)*.08+(u[2]-3)*.03;
 const sal=f[2].map(x=>Math.round(x*m/10)*10);
 return{p:[c(b+12),c(b+2),c(b-6),c(b-10)],sal,f:f[1],u:u[1]}}
window.tvSimSet=(k,v)=>{const s=st();s[s.cur][k]=v;save();if(k==='e'){const o=document.getElementById('tvsime');if(o)o.textContent=v+'/5'}};
window.tvSimRun=()=>{const s=st();s.res[s.cur]=calc(s[s.cur]);save();T('Ran simulation '+s.cur);render()};
window.tvSimCmp=()=>{const s=st();s.cmp=!s.cmp;if(!s.cmp)s.cur='A';save();render()};
window.tvSimCur=x=>{st().cur=x;save();render()};
window.tvSimAI=x=>{const s=st(),r=s.res[x];DB.simSaved=(DB.simSaved||[]).concat([{at:Date.now(),k:x,o:s[x],r}]);save();T('Saved ✓');
 const q=`I tried ${r.f} at ${r.u}. Success chance ${r.p[3]}%, salary ~$${r.sal[0]}-$${r.sal[2]}/mo. How should I prepare?`;
 try{if(typeof openAI==='function')return openAI(q);if(VIEWS.ai){go('ai',{q});return}}catch(e){}try{navigator.clipboard.writeText(q)}catch(e){}};
const MS=['Year 1','Graduation','First Job','Year 10'];
function result(x){const r=st().res[x];if(!r){const metrics=[['Estimated Tuition & Living Cost'],['Scholarship Coverage'],['5-Year ROI'],['Career Trajectory']];return `<div class="cvx-card scx-res"><h3>Projected Result ${x}</h3><p class="scx-pr">Click "Run Simulation" to generate your 4-metric projection.</p><div class="scx-ms">${metrics.map(([label])=>`<div class="scx-m"><small>${label}</small><div style="height:20px;width:58%;background:#E2E8F0;border-radius:6px;margin:8px 0"></div><div class="rmx-bar"><i style="width:0%"></i></div><span style="color:#64748B;font-weight:500">Pending simulation</span></div>`).join('')}</div></div>`}
 const sal=['—','—',`$${r.sal[0]}/mo`,`$${r.sal[2]}/mo`];
 return `<div class="cvx-card scx-res"><h3>Projected Result ${x}</h3><p class="scx-pr">${E(r.f)} · ${E(r.u)}</p><div class="scx-ms">${MS.map((m,i)=>`<div class="scx-m"><small>${m}</small><b>${r.p[i]}% Success</b><div class="rmx-bar"><i style="width:${r.p[i]}%"></i></div><span>${sal[i]}</span></div>`).join('')}</div>
 <h4 class="scx-h4">Salary Progression</h4><div class="scx-sal">${[['First Job',0],['Year 5',1],['Year 10',2]].map(([t,i])=>`<div><span>${t}</span><div class="scx-sb"><i style="width:${Math.round(r.sal[i]/r.sal[2]*100)}%"></i></div><b>$${r.sal[i].toLocaleString()}/mo · $${(r.sal[i]*12).toLocaleString()}/yr</b></div>`).join('')}</div>
 <button class="btn-p wide" onclick="tvSimAI('${x}')">Save &amp; Discuss with AI</button></div>`}
VIEWS.sim=()=>{const s=st();if(P&&P.major){const f=FLD.find(x=>x[1].toLowerCase().includes(String(P.major).toLowerCase()));if(f)s.A.f=f[0];P.major=null}
 const o=s[s.cur],sel=(k,L,lab)=>`<label class="cvx-f"><span>${lab}</span><select class="scx-sel" onchange="tvSimSet('${k}',this.value)">${L.map(x=>`<option value="${x[0]}"${o[k]===x[0]?' selected':''}>${x[1]}</option>`).join('')}</select></label>`;
 return head("FUTURE SIMULATOR","Future Path Simulator","See how your major, university, and scholarship choices shape your career.")+`<div class="cvx"><div class="scx-sim"><section class="cvx-card"><h3>Your Choices${s.cmp?' '+s.cur:''}</h3>
 ${s.cmp?`<div class="cvx-pills">${['A','B'].map(x=>`<button class="${s.cur===x?'on':''}" onclick="tvSimCur('${x}')">Choice ${x}</button>`).join('')}</div>`:''}
 ${sel('f',FLD,'Major')}${sel('u',UNI,'University')}<label class="cvx-f"><span>Effort Level <b id="tvsime">${o.e}/5</b></span><input type="range" min="1" max="5" value="${o.e}" class="scx-rg" oninput="tvSimSet('e',this.value)"></label>${sel('s',SCH,'Scholarship')}
 <button class="btn-p wide" onclick="tvSimRun()">Run Simulation</button><label class="scx-tg"><input type="checkbox" ${s.cmp?'checked':''} onchange="tvSimCmp()"> Compare (A / B)</label></section>
 <section class="scx-out${s.cmp?' two':''}">${result('A')}${s.cmp?result('B'):''}</section></div></div>`};
VIEWS.simcmp=()=>{const s=st();s.cmp=true;save();return VIEWS.sim()};
})();
