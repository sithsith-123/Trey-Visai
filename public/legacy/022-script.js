const PFD = __TV.PFD;;
if(!PFD.c.some(c=>c.titleEnglish==="Lawyer"))PFD.c.push({title:"មេធាវី",titleEnglish:"Lawyer",description:"ផ្តល់ដំបូន្មានផ្នែកច្បាប់ និងតំណាងឱ្យអតិថិជន។",responsibilities:["ស្រាវជ្រាវច្បាប់","រៀបចំឯកសារផ្លូវច្បាប់","តំណាងឱ្យអតិថិជន"],skills:["ការស្រាវជ្រាវ","ការគិតវិភាគ","ការប្រាស្រ័យទាក់ទង"],relatedMajors:["នីតិសាស្ត្រ"],reason:"សមនឹងអ្នកដែលចូលចិត្តអាន វិភាគ និងការពារសិទ្ធិរបស់អ្នកដទៃ។",tags:["law","research","advocacy","communication"],dimensions:{R:0,I:2,A:0,S:1,E:2,C:2},alignment:"សមស្រប"});

const PFDIM=["R","I","A","S","E","C"],PFLAB={R:["ការងារជាក់ស្តែង","Practical work"],I:["ការស្រាវជ្រាវ","Research"],A:["ការច្នៃប្រឌិត","Creativity"],S:["ការជួយអ្នកដទៃ","Helping others"],E:["ភាពជាអ្នកដឹកនាំ","Leadership"],C:["ការរៀបចំប្រព័ន្ធ","Organising systems"]};
const PFCOL={R:"#0F294A",I:"#1D4ED8",A:"#2563EB",S:"#1E40AF",E:"#3B6FC4",C:"#6C8FB8"};
// ponytail: majors and careers are now aligned 1:1 (top major picks first fit),
// replacing the old two independent top-10 lists that looked "not aligned / slop".
function pfCalc(ans){const Q=PFD.q,z=()=>({R:0,I:0,A:0,S:0,E:0,C:0}),raw=z(),max=z(),tr=new Set();
 Q.forEach(q=>{q.options.forEach(o=>PFDIM.forEach(k=>max[k]+=o.scores[k]||0));(ans[q.id]||[]).forEach(id=>{const o=q.options.find(x=>x.id==id);if(!o)return;
  PFDIM.forEach(k=>raw[k]+=o.scores[k]||0);Object.values(o.tags||{}).forEach(a=>(a||[]).forEach(t=>tr.add(t.toLowerCase())))})});
 const n={};PFDIM.forEach(k=>n[k]=Math.min(100,Math.round(raw[k]/Math.max(1,(max[k]*0.55))*100)));const top=[...PFDIM].sort((a,b)=>n[b]-n[a]);
 const sc=it=>PFDIM.reduce((s,k)=>s+(it.dimensions[k]||0)*n[k]/100,0)*.68+it.tags.reduce((s,t)=>s+(tr.has(t.toLowerCase())?1:0),0)*7+top.reduce((s,k)=>s+(it.dimensions[k]||0),0)*2.8;
 const csc=new Map(PFD.c.map(c=>[c.titleEnglish,sc(c)]));
 const rank=a=>a.map(x=>({...x,_s:sc(x)})).sort((a,b)=>b._s-a._s).slice(0,10);
 const maj=rank(PFD.m),careerRank=PFD.c.map(x=>({...x,_s:sc(x)}));
 const related=(m,c)=>(c.relatedMajors||[]).some(name=>[m.name,m.nameEnglish].some(ref=>ref&&ref.trim().toLowerCase()===name.trim().toLowerCase()));
 const tagsFit=(m,c)=>{const tags=new Set((m.tags||[]).map(t=>t.toLowerCase()));return (c.tags||[]).reduce((s,t)=>s+(tags.has(t.toLowerCase())?2:0),0)};
 const used=new Set(),carAlign=Array(maj.length);
 const byFewestMatches=maj.map((m,i)=>({i,count:careerRank.filter(c=>related(m,c)).length})).sort((a,b)=>a.count-b.count);
 byFewestMatches.forEach(({i})=>{
  const m=maj[i],candidates=careerRank.filter(c=>related(m,c)&&!used.has(c.titleEnglish)).sort((a,b)=>tagsFit(m,b)-tagsFit(m,a)||b._s-a._s);
  if(candidates.length){carAlign[i]=candidates[0];used.add(candidates[0].titleEnglish)}
 });
 maj.forEach((m,i)=>{
  if(carAlign[i])return;
  const candidate=careerRank.filter(c=>!used.has(c.titleEnglish)).sort((a,b)=>tagsFit(m,b)-tagsFit(m,a)||b._s-a._s)[0];
  if(candidate){carAlign[i]=candidate;used.add(candidate.titleEnglish)}
 });
 return{n,top,maj,car:carAlign}}

VIEWS.pf=()=>{
 const K=tvKM();
 // Animated loader (replaces the old static orb): spinning ring + live step check-off
 if(window.PFLOAD){
  const st=window.PFLOAD.step||0;
  const steps=K
   ?["វិភាគវិមាត្របុគ្គលិកលក្ខណៈ RIASEC ទាំង ៦...","វាយតម្លៃចំណាប់អារម្មណ៍ពហុជម្រើសរបស់អ្នក...","ផ្គូផ្គងជំនាញសាកលវិទ្យាល័យទាំង ១០...","រៀបចំផ្លូវអាជីពទាំង ១០ ឱ្យសមស្រប..."]
   :["Analyzing your 6 RIASEC personality dimensions...","Evaluating your multi-select interests & strengths...","Matching top 10 Cambodian university majors...","Aligning top 10 recommended career paths..."];
  const pct=Math.min(100,Math.round(((st+1)/steps.length)*100));
  return `<div class="pf-load-wrap"><div class="box pf-load-card">
   <div class="pf-orb"><div class="pf-orb-spin"></div><div class="pf-orb-core">✦</div></div>
   <h2>${K?"កំពុងវិភាគផ្លូវអនាគតរបស់អ្នក":"Building your personalized path"}</h2>
   <p class="sub">${K?"សូមរង់ចាំបន្តិច ខណៈពេលដែលយើងផ្គូផ្គងជំនាញ និងអាជីពសម្រាប់អ្នក":"Analyzing your responses to match aligned majors and careers."}</p>
   <div class="pf-load-pct">${pct}%</div>
   <div class="pf-load-bar"><i style="width:${pct}%"></i></div>
   <div class="pf-load-steps">${steps.map((t,i)=>`<div class="pf-lstep ${i<st?'done':i===st?'act':''}"><span>${i<st?'✓':i===st?'<i class="spin">◌</i>':'·'}</span><b>${t}</b></div>`).join("")}</div>
  </div></div>`;
 }
 const s=window.PFS;
 // Landing (Welcome Page)
 if(!s)return `<div class="pfw-wrap">
  <div class="pfw-hero">
   <div class="pfw-left">
    <span class="pfw-badge">${K?"ការវាយតម្លៃអាជីពសាកលវិទ្យាល័យ":"University & Career Assessment"}</span>
    <h1 class="pfw-h1">${K?"ស្គាល់ចំណាប់អារម្មណ៍<br><span>ស្វែងយល់ពីអនាគត</span>":"Know your interests.<br><span>Discover your future.</span>"}</h1>
    <p class="pfw-sub">${K?"ឆ្លើយសំណួរអំពីចំណាប់អារម្មណ៍ ចំណុចខ្លាំង និងគោលដៅរបស់អ្នក ដើម្បីស្វែងរកជំនាញសាកលវិទ្យាល័យ និងផ្លូវអាជីពជាក់ស្តែងដែលសមស្របបំផុត។":"Answer questions about your interests, strengths, and goals to find the university majors and real career paths that fit you best."}</p>
    <div class="pfw-meta">
     <span class="pfw-mchip"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${K?"២០ សំណួរ (៤–៦ នាទី)":"20 questions (4–6 min)"}</span>
     <span class="pfw-mchip"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>${K?"គ្មានចម្លើយត្រូវ ឬខុស":"No right or wrong"}</span>
    </div>
    <div class="pfw-cta">
     <button class="btn" onclick="window.PFS={i:0,a:{},_slide:1};render();try{history.pushState({v:'pf',pfi:0},'','#pf')}catch(e){}">${K?"ចាប់ផ្តើមការវាយតម្លៃ →":"Start assessment →"}</button>
     ${DB.pfr?`<button class="btn2" onclick="go('pfres',{r:DB.pfr,anim:1})">${K?"មើលលទ្ធផលចុងក្រោយ":"See my last result"}</button>`:""}
    </div>
    <p class="pfw-note">${K?"ឥតគិតថ្លៃ ១០០% · មិនចាំបាច់ចុះឈ្មោះ":"100% free · No sign-up required"}</p>
   </div>
   <div class="pfw-right">
    <div class="pfstage" aria-hidden="true">
     <div class="pfbk" id="pfbk">
      <!-- Front cover -->
      <div class="pfcov pfcov-front">
       <div class="pfcov-inner">
        <div class="pfcov-top"><span>PATHFINDER</span><span>CAMBODIA</span></div>
        <div class="pfcov-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
        <div class="pfcov-title">PATHFINDER</div>
        <div class="pfcov-sub">${K?"ស្វែងយល់ពីអនាគតរបស់អ្នក":"Discover your future"}</div>
        <p class="pfcov-desc">${K?"ការវាយតម្លៃចំណាប់អារម្មណ៍ ជំនាញសិក្សា និងអាជីព":"Interest, major, and career alignment guide"}</p>
        <div class="pfcov-foot"><span>RIASEC METHOD</span><span>20 QUESTIONS</span></div>
       </div>
      </div>
      <!-- Pages block (right edge) -->
      <div class="pfpages"></div>
      <!-- Spine -->
      <div class="pfspine">
       <svg width="18" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"><path d="M12 3v18"/></svg>
       <span>PATHFINDER</span>
      </div>
      <!-- Back cover -->
      <div class="pfcov pfcov-back">
       <div class="pfcov-inner" style="justify-content:center; padding:24px; text-align:center;">
        <div style="font-size:11px; letter-spacing:.15em; color:rgba(255,255,255,.5); margin-bottom:8px;">PATHFINDER CAMBODIA</div>
        <div style="font-size:18px; font-weight:700; letter-spacing:.04em;">Your Future Awaits</div>
        <div style="font-size:12px; color:rgba(255,255,255,.6); margin-top:6px; line-height:1.5;">RIASEC-based guidance for Cambodian students</div>
       </div>
      </div>
     </div>
     <!-- Dynamic shadow -->
     <div class="pfshad" id="pfshad"></div>
    </div>
   </div>
  </div>
  <div class="pfw-feats">
   <div class="pfw-feat"><div class="pfw-ficon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></div><div><h4>${K?"វិធីសាស្ត្រ RIASEC":"RIASEC Method"}</h4><p>${K?"ផ្អែកលើ ៦ វិមាត្របុគ្គលិកលក្ខណៈ ដើម្បីផ្គូផ្គងជំនាញត្រូវនឹងខ្លួន។":"Based on 6 personality dimensions to match majors that suit you."}</p></div></div>
   <div class="pfw-feat"><div class="pfw-ficon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div><div><h4>${K?"ទិន្នន័យជាក់ស្តែង":"Real Data"}</h4><p>${K?"ភ្ជាប់ជាមួយសាកលវិទ្យាល័យ តម្លៃសិក្សា និងតម្រូវការចូលរៀននៅកម្ពុជា។":"Linked to Cambodian universities, tuition, and entry requirements."}</p></div></div>
   <div class="pfw-feat"><div class="pfw-ficon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><div><h4>${K?"លទ្ធផលភ្លាមៗ":"Instant Results"}</h4><p>${K?"ទទួលបានរបាយការណ៍ជំនាញ ១០ និងអាជីព ១០ បន្ទាប់ពីឆ្លើយរួច។":"Get 10 matched majors and 10 aligned career paths immediately."}</p></div></div>
  </div>
 </div>`;
 // Initialize 3D book interaction
 setTimeout(()=>{
  const bk=document.getElementById('pfbk');
  const sh=document.getElementById('pfshad');
  if(!bk||!sh)return;
  let rx=0, ry=0, tx=0, ty=0;
  const stage=bk.closest('.pfstage');
  const animate=()=>{ rx+= (tx-rx)*.08; ry+=(ty-ry)*.08; bk.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`; sh.style.transform=`translate(-50%,0) scaleX(${1+Math.abs(ry)/45}) scaleY(${1+Math.abs(rx)/45})`; requestAnimationFrame(animate); };
  animate();
  stage.addEventListener('mousemove',e=>{ const r=stage.getBoundingClientRect(); tx=((e.clientY-r.top)/r.height-.5)*-20; ty=((e.clientX-r.left)/r.width-.5)*20; });
  stage.addEventListener('mouseleave',()=>{ tx=0; ty=0; });
  bk.addEventListener('mouseenter',()=>{ bk.style.animationPlayState='paused'; sh.style.animationPlayState='paused'; });
  bk.addEventListener('mouseleave',()=>{ bk.style.animationPlayState='running'; sh.style.animationPlayState='running'; });
 },0);
 // Quiz (Questions Stage)
 const Q=PFD.q,q=Q[s.i],sel=s.a[q.id]||[],qPct=Math.round(((s.i+1)/Q.length)*100);
 return `<div class="pfq-wrap">
  <div class="pfq-topbar">
   <span class="pfq-brand">PATHFINDER</span>
   <div class="pfq-top-right"><span>${s.i+1} / ${Q.length}</span><button type="button" class="pfq-exit" title="${K?"ចាកចេញ":"Exit"}" onclick="window.PFS=null;render()">✕</button></div>
  </div>
  <div class="pfq-prog"><i style="width:${qPct}%"></i></div>
  <div class="pfq-inner">
   <div class="pfq-cat">${E(q.category)}</div>
   <div class="box pf-q-box${s._slide?' pf-in':''}">
    <h2 class="pfq-prompt">${E(q.prompt)}</h2>
    <p class="pfq-hint">${K?"សូមជ្រើសរើសចម្លើយដែលសមស្របបំផុតនឹងចំណូលចិត្តរបស់អ្នក។":"Please select the options that best match your interests."}</p>
    <div class="pf-opts">${q.options.map(o=>{
     const on=sel.includes(o.id);
     return `<div class="chk pf-opt ${on?'on':''}" onclick="pfPick('${o.id}')"><span class="cb ${on?'on':''}">${on?"✓":""}</span><span>${E(o.label)}</span></div>`;
    }).join("")}</div>
   </div>
   <div class="pfq-nav">
    <button class="btn2" onclick="pfBack()">${s.i?(K?"← ត្រឡប់ក្រោយ":"← Back"):(K?"← ចាកចេញ":"← Exit")}</button>
    <button class="btn" onclick="pfNext()">${s.i+1<Q.length?(K?"បន្ទាប់ →":"Next →"):(K?"វិភាគ និងមើលលទ្ធផល →":"Analyze & see results →")}</button>
   </div>
  </div>
 </div>`;
};

function pfPick(id){
 const s=window.PFS,q=PFD.q[s.i],cur=s.a[q.id]||[];
 s.a[q.id]=cur.includes(id)?cur.filter(x=>x!=id):[...cur,id];
 s._slide=0;render();
}
function pfBack(){
 const s=window.PFS;
 if(!s.i){
  if(Object.keys(s.a).length&&!confirm(tvKM()?"ចាកចេញ? ចម្លើយនឹងបាត់។":"Exit? Your answers will be lost."))return;
  window.PFS=null;render();return;
 }
 clearTimeout(window.PFT);s.i--;s._slide=1;render();
}
function pfNext(){
 clearTimeout(window.PFT);
 const s=window.PFS,Q=PFD.q;
 if(!(s.a[Q[s.i].id]||[]).length){toast(tvKM()?"សូមជ្រើសរើសចម្លើយយ៉ាងហោចណាស់មួយ។":"Please select at least one option.");return}
 if(s.i+1<Q.length){s.i++;s._slide=1;render();return}
 const r=pfCalc(s.a);
 DB.pfr={n:r.n,top:r.top,maj:r.maj.map(x=>x.nameEnglish),car:r.car.map(x=>x.titleEnglish),at:Date.now()};
 save();
 window.PFS=null;
 window.PFLOAD={step:0};
 render();
 [1,2,3].forEach((step,idx)=>{
  setTimeout(()=>{if(window.PFLOAD){window.PFLOAD.step=step;render()}}, (idx+1)*550);
 });
 setTimeout(()=>{window.PFLOAD=null;go("pfres",{r:DB.pfr,anim:1})}, 2350);
}

const PFDESC={
 R:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការអនុវត្ត ការបង្កើត និងលទ្ធផលជាក់ស្តែង។","Reflects interest in hands-on work, building, and practical problem solving."],
 I:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការស្រាវជ្រាវ ការវិភាគ និងការស្វែងរកចម្លើយ។","Reflects interest in research, analysis, and understanding how things work."],
 A:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការច្នៃប្រឌិត ការរចនា និងការបញ្ចេញគំនិតថ្មី។","Reflects interest in creative expression, design, and original ideas."],
 S:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការបង្រៀន ការគាំទ្រ និងការធ្វើការជាមួយមនុស្ស។","Reflects interest in helping, teaching, and collaborating with people."],
 E:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការដឹកនាំ ការបញ្ចុះបញ្ចូល និងការជំរុញគម្រោង។","Reflects interest in leadership, initiative, and driving projects forward."],
 C:["ពិន្ទុនេះបង្ហាញពីចំណាប់អារម្មណ៍លើការរៀបចំ ភាពត្រឹមត្រូវ និងនីតិវិធីច្បាស់លាស់។","Reflects interest in organization, accuracy, and structured systems."]
};
function pfRadarSvg(n){
 const cx=120,cy=120,r=82,angs=PFDIM.map((_,i)=>(-Math.PI/2)+(i*Math.PI*2/6));
 const pt=(rad,i)=>[cx+rad*Math.cos(angs[i]),cy+rad*Math.sin(angs[i])];
 const rings=[0.25,0.5,0.75,1].map(f=>`<polygon points="${angs.map((_,i)=>pt(r*f,i).join(',')).join(' ')}" fill="none" stroke="#E2E8F0" stroke-width="1"/>`).join("");
 const axes=angs.map((_,i)=>{const [x,y]=pt(r,i);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#E2E8F0" stroke-width="1"/>`;}).join("");
 const labels=PFDIM.map((k,i)=>{const [x,y]=pt(r+18,i);return `<text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F294A">${k}</text>`;}).join("");
 const poly=PFDIM.map((k,i)=>pt(r*Math.max(0.08,(n[k]||0)/100),i).join(',')).join(' ');
 return `<svg viewBox="0 0 240 240" class="pfr-radar">${rings}${axes}<polygon points="${poly}" fill="rgba(29,78,216,0.16)" stroke="#1D4ED8" stroke-width="2"/>${labels}</svg>`;
}
VIEWS.pfres=()=>{
 const K=tvKM(),R=P.r||DB.pfr;if(!R)return VIEWS.pf();
 const maj=R.maj.map(e=>PFD.m.find(x=>x.nameEnglish==e)).filter(Boolean);
 const car=R.car.map(e=>PFD.c.find(x=>x.titleEnglish==e)).filter(Boolean);
 const t=R.top,L=k=>PFLAB[k][K?0:1];
 const majCards=maj.map((x,i)=>{
  const title=K?x.name:x.nameEnglish,sub=K?x.nameEnglish:x.name;
  const tags=(K?x.subjects:x.tags)||[],interestTerms=x.tags||[];
  const desc=K?x.description:`Study areas include ${interestTerms.slice(0,3).join(", ")}.`;
  const why=K?x.reason:`Your answers show strong alignment with ${interestTerms.slice(0,3).join(", ")}.`;
  const badge=i===0?(K?"សមស្របបំផុត":"Top Match"):(i<3?(K?"សមស្របខ្លាំង":"Strong Fit"):(K?"គួរស្វែងយល់":"Explore"));
  return `<div class="box pfr-mcard">
   <div class="pfr-mhead"><div><h3>${E(title)}</h3><span class="pfr-msub">${E(sub)}</span></div><span class="tag ${i<3?'tg':''}">${badge}</span></div>
   <p class="pfr-desc">${E(desc)}</p>
   <p class="pfr-why"><b>${K?"មូលហេតុ៖ ":"Why it fits: "}</b>${E(why)}</p>
   <div class="pfr-meta"><div><b>${K?"មុខវិជ្ជា៖ ":"Subjects: "}</b>${E(tags.slice(0,3).join(" · "))}</div><div><b>${K?"ជំនាញ៖ ":"Skills: "}</b>${E(interestTerms.slice(0,3).join(" · "))}</div></div>
   <button type="button" class="pfr-mbtn" onclick="go('unis',{q:'${E(x.nameEnglish).replace(/'/g,"")}'})"><span>${K?"មើលសាកលវិទ្យាល័យ និងតម្លៃសិក្សា":"View universities & tuition"}</span><span>→</span></button>
  </div>`;
 }).join("");
 const carCards=car.map((x,i)=>{
  const title=K?x.title:x.titleEnglish,sub=K?x.titleEnglish:x.title;
  const tags=(K?x.responsibilities:x.tags)||[],skills=K?x.skills:x.tags||[];
  const desc=K?x.description:`This career draws on ${(x.tags||[]).slice(0,3).join(", ")}.`;
  return `<div class="box pfr-mcard">
   <div class="pfr-mhead"><div><h3>${E(title)}</h3><span class="pfr-msub">${E(sub)}</span></div><span class="tag">#${i+1} ${K?"អាជីព":"Career"}</span></div>
   <p class="pfr-desc">${E(desc)}</p>
   <div class="pfr-meta"><div><b>${K?"ទំនួលខុសត្រូវ៖ ":"Focus: "}</b>${E(tags.slice(0,3).join(" · "))}</div><div><b>${K?"ជំនាញ៖ ":"Skills: "}</b>${E(skills.slice(0,3).join(" · "))}</div></div>
   <button type="button" class="pfr-mbtn" onclick="go('rm')"><span>${K?"មើលផែនទីសិក្សា":"View learning roadmap"}</span><span>→</span></button>
  </div>`;
 }).join("");
 return `<div class="pfr-wrap">
  <div class="box pfr-summary">
   <div>
    <span class="kick" style="color:#1D4ED8">${K?"លទ្ធផលរបស់អ្នករួចរាល់ហើយ":"YOUR RESULTS ARE READY"}</span>
    <h1>${K?"ការណែនាំ PATHFINDER":"Path Finder Recommendations"}</h1>
    <p class="sub">${K?`លទ្ធផលនេះផ្អែកលើចម្លើយរបស់អ្នក៖ ${L(t[0])}, ${L(t[1])} និង ${L(t[2])}។ វាជាព័ត៌មានណែនាំ មិនមែនជាការសម្រេចចិត្តជំនួសអ្នកទេ។`:`Based on your responses, your strongest interests are ${L(t[0])}, ${L(t[1])}, and ${L(t[2])}. Use these recommendations as a guide to explore further.`}</p>
   </div>
   <button class="btn2 sm" onclick="window.PFS={i:0,a:{},_slide:1};go('pf')">↻ ${K?"ធ្វើម្តងទៀត":"Retake"}</button>
  </div>
  <div class="pfr-profile-grid">
   <div class="box pfr-box">
    <h3>${K?"ទម្រង់ចំណាប់អារម្មណ៍":"Interest Profile"}</h3>
    <p class="sub" style="margin-bottom:14px">${K?"ចម្លើយរបស់អ្នកបង្ហាញពីទំនោរលើ ៦ វិមាត្រខាងក្រោម។":"Your interest distribution across the 6 RIASEC dimensions."}</p>
    <div class="pfr-radar-row">
     ${pfRadarSvg(R.n)}
     <div class="pfr-bars">${PFDIM.map(k=>`<div class="pfr-bar-card"><div class="row" style="justify-content:space-between"><span>${L(k)}</span><b>${R.n[k]}%</b></div><div class="pf-dim-bar"><i style="width:${R.n[k]}%;background:#1D4ED8"></i></div></div>`).join("")}</div>
    </div>
   </div>
   <div class="box pfr-box">
    <h3>${K?"ចំណុចដែលមានពិន្ទុខ្ពស់":"Highest Scoring Areas"}</h3>
    <div class="pfr-ranked">${t.map((k,i)=>`<div class="pfr-rank-item"><div class="pfr-rank-title"><b>#${i+1}</b><span>${L(k)}</span><em style="margin-left:auto;font-style:normal;color:#64748B;font-size:12px">${R.n[k]}%</em></div><p>${PFDESC[k][K?0:1]}</p></div>`).join("")}</div>
   </div>
  </div>
  <div class="pfr-sec-head"><h2>${K?"ជំនាញសិក្សាដែលណែនាំ":"Recommended Majors"}</h2><p class="sub">${K?"ជ្រើសរើសជំនាញមួយ ដើម្បីមើលសាកលវិទ្យាល័យ និងតម្លៃសិក្សា។":"Select a major to explore Cambodian universities and tuition."}</p></div>
  <div class="pfr-grid-2">${majCards}</div>
  <div class="pfr-sec-head"><h2>${K?"ផ្លូវអាជីពដែលសមស្រប":"Aligned Career Paths"}</h2><p class="sub">${K?"អាជីពទាំង ១០ ដែលភ្ជាប់ជាមួយជំនាញខាងលើ។":"10 career paths matched to your recommended majors."}</p></div>
  <div class="pfr-grid-2">${carCards}</div>
 </div>`;
};
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#tvLang"))setTimeout(()=>{if(typeof V!=="undefined"&&(V==="pf"||V==="pfres"))render()},90)});
