
/* ---------- DATA (sample demo content) ---------- */
const CAREERS = __TV.CAREERS;;
const QUIZ = __TV.QUIZ;;
const UNIS = __TV.UNIS;;
const SCHS = __TV.SCHS;;
const JOBS = __TV.JOBS;;
const NGOS = __TV.NGOS;;
const IVQ = __TV.IVQ;;
const T=(n,o)=>({n,opt:!!o});
const R={
fe:{name:"Frontend Developer",cat:"Development",stages:[
 {n:"Internet Basics",w:"1 week",t:[T("How the Internet works"),T("HTTP & HTTPS"),T("Domains & DNS"),T("Browsers",1)]},
 {n:"HTML",w:"1-2 weeks",t:[T("HTML basics"),T("Forms & validation"),T("Semantic HTML"),T("Accessibility",1)]},
 {n:"CSS",w:"2-3 weeks",t:[T("Selectors & box model"),T("Flexbox"),T("Grid"),T("Responsive design"),T("Animations",1)]},
 {n:"JavaScript",w:"3-4 weeks",t:[T("Variables & data types"),T("Functions & scope"),T("DOM manipulation"),T("Events"),T("Fetch API & async"),T("ES6+ features",1)]},
 {n:"Git & GitHub",w:"1 week",t:[T("Git basics"),T("Branching & merging"),T("Pull requests")]},
 {n:"React",w:"4 weeks",t:[T("Components & JSX"),T("Props & state"),T("Hooks"),T("Routing")]},
 {n:"Testing & Deploy",w:"2 weeks",t:[T("Unit testing"),T("E2E testing",1),T("Deploy to Vercel")]}]},
be:{name:"Backend Developer",cat:"Development",stages:[
 {n:"Pick a Language",w:"3 weeks",t:[T("Python or Node.js"),T("Syntax basics"),T("Packages")]},
 {n:"Databases",w:"3 weeks",t:[T("SQL basics"),T("Relations & joins"),T("NoSQL",1)]},
 {n:"APIs",w:"2 weeks",t:[T("REST"),T("Authentication"),T("GraphQL",1)]},
 {n:"Deployment",w:"2 weeks",t:[T("Linux basics"),T("Docker"),T("CI/CD",1)]}]},
ds:{name:"Data Scientist",cat:"Data & AI",stages:[
 {n:"Math",w:"4 weeks",t:[T("Statistics"),T("Linear algebra"),T("Probability")]},
 {n:"Python for Data",w:"3 weeks",t:[T("NumPy"),T("Pandas"),T("Matplotlib")]},
 {n:"Machine Learning",w:"5 weeks",t:[T("Regression"),T("Classification"),T("Model evaluation"),T("Deep learning",1)]}]},
ux:{name:"UI/UX Designer",cat:"Design",stages:[
 {n:"Design Basics",w:"2 weeks",t:[T("Color & typography"),T("Layout & spacing"),T("Visual hierarchy")]},
 {n:"UX Research",w:"2 weeks",t:[T("User interviews"),T("Personas"),T("Journey maps",1)]},
 {n:"Figma",w:"3 weeks",t:[T("Frames & auto layout"),T("Components"),T("Prototyping")]}]},
cr:{name:"Getting Your First Job",cat:"Career",stages:[
 {n:"Portfolio",w:"2 weeks",t:[T("3 solid projects"),T("Personal website")]},
 {n:"Applying",w:"ongoing",t:[T("Resume / CV"),T("LinkedIn"),T("Interview practice")]}]}};

/* ---------- STATE ---------- */
const DEF={user:null,sp:"hs",savedU:[],savedS:[],quiz:[],res:null,sims:0,simA:null,cv:{},cvStep:0,iv:0,goal:null,apps:[],ngo:[],hrs:0,prog:{},set:{dl:1,tips:0},plan:[],uchk:{}};
let DB=Object.assign({},DEF,JSON.parse(localStorage.tv||"{}"));
function save(){localStorage.tv=JSON.stringify(DB)}
let V="",P={};
const E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dd=d=>!d?999:Math.ceil((new Date(d)-new Date())/864e5);
const fd=d=>!d?"Check website":new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
const money=n=>"$"+n.toLocaleString();
function toast(m){const e=document.getElementById("toast");e.textContent=m;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),2000)}
let ANIM=0;function go(v,p={}){V=v;P=p;closeP();render();scrollTo({top:0,behavior:'instant'})}
const tog=(arr,id)=>{const i=DB[arr].indexOf(id);i<0?DB[arr].push(id):DB[arr].splice(i,1);save()};
const NAV = __TV.NAV;;
const HOME = __TV.HOME;;
const SPN = __TV.SPN;;
const head=(k,t,s)=>`<div class="hd"><div class="kick">${k.replace(/\s*·\s*(Feature \d+|Step \d+)/g,"")}</div><h1>${t}</h1><div class="sub">${s}</div></div>`;

/* ---------- IN-PAGE CUSTOM DROPDOWN (never opens outside site) ---------- */
window.tvCloseSel=function(){document.querySelectorAll('.tvsel.open').forEach(e=>e.classList.remove('open'))};
window.tvToggleSel=function(id){
  const el=document.getElementById('tvsel-'+id);
  if(!el)return;
  const was=el.classList.contains('open');
  window.tvCloseSel();
  if(!was)el.classList.add('open');
};
document.addEventListener('click',()=>window.tvCloseSel());
window.tvSelect=function(id,opts,val,onPick,cls=""){
  const cur=opts.find(o=>String(o[0])===String(val))||opts[0]||["","Select"];
  return `<div class="tvsel ${cls}" id="tvsel-${id}" onclick="event.stopPropagation()">
    <button type="button" class="tvsel-btn" onclick="tvToggleSel('${id}')">
      <span class="tvsel-val">${E(cur[1])}</span>
      <svg class="tvsel-chev" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="tvsel-menu">
      ${opts.map(o=>{
        const act=String(o[0])===String(val);
        return `<button type="button" class="tvsel-opt ${act?"on":""}" onclick="tvCloseSel();${onPick(String(o[0]).replace(/'/g,"\\'"))}"><span>${E(o[1])}</span>${act?'<i class="tvsel-chk">✓</i>':''}</button>`;
      }).join("")}
    </div>
  </div>`;
};

/* ---------- ROADMAP helpers ---------- */
const done=(id,s,i)=>!!DB.prog[`${id}:${s}-${i}`];
const tot=id=>R[id].stages.reduce((a,s)=>a+s.t.length,0);
const cnt=id=>R[id].stages.reduce((a,s,si)=>a+s.t.filter((_,i)=>done(id,si,i)).length,0);
const pct=id=>Math.round(cnt(id)/tot(id)*100);
const stDone=(id,si)=>R[id].stages[si].t.every((_,i)=>done(id,si,i));
const stPct=(id,si)=>Math.round(R[id].stages[si].t.filter((_,i)=>done(id,si,i)).length/R[id].stages[si].t.length*100);
const firstOpen=id=>{const k=R[id].stages.findIndex((_,si)=>!stDone(id,si));return k<0?R[id].stages.length-1:k};
const nextTopics=(id,n=2)=>{const o=[];R[id].stages.forEach((s,si)=>s.t.forEach((t,i)=>{if(!done(id,si,i)&&o.length<n)o.push(t.n)}));return o};
const myRm=()=>DB.goal?CAREERS[DB.goal].rm:DB.res?CAREERS[DB.res[0][0]].rm:null;

/* ---------- PATH FINDER ---------- */
function scores(){const s={};Object.keys(CAREERS).forEach(k=>s[k]=0);DB.quiz.forEach((a,qi)=>{if(a!=null)Object.entries(QUIZ[qi].o[a][1]).forEach(([k,v])=>s[k]+=v)});
 const top=Math.max(1,...Object.values(s));return Object.entries(s).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,Math.round(35+55*v/top)]).slice(0,5)}
const VIEWS={};
VIEWS.pf=()=>{const i=P.i||0,q=QUIZ[i],a=DB.quiz[i],sc=scores();
 return head("High School · Feature 1","Path Finder","Answer a few questions to discover careers that fit you.")+`<div class="c2"><div class="box">
 <div class="sub">Question ${i+1} of ${QUIZ.length}</div><div class="bar"><i style="width:${(i+1)/QUIZ.length*100}%"></i></div>
 <h2 style="margin:18px 0">${q.q}</h2>${q.o.map((o,oi)=>`<button class="opt ${a===oi?"on":""}" onclick="DB.quiz[${i}]=${oi};save();render()">${o[0]}</button>`).join("")}
 <div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn2" ${i?"":"disabled style='opacity:.4'"} onclick="go('pf',{i:${i-1}})">Back</button>
 <button class="btn" onclick="${a==null?"toast('Pick an answer first')":i<QUIZ.length-1?`go('pf',{i:${i+1}})`:"finishQuiz()"}">${i<QUIZ.length-1?"Next":"See results"}</button></div></div>
 <div class="box"><h3>Your top matches so far</h3>${DB.quiz.some(x=>x!=null)?sc.slice(0,5).map(([k,v])=>`<div style="margin-top:16px"><div class="row" style="justify-content:space-between"><b>${CAREERS[k].n}</b><span class="sub">${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`).join(""):`<p class="sub" style="margin-top:12px">Answer a question to see matches.</p>`}
 ${DB.res?`<button class="btn2" style="width:100%;margin-top:18px" onclick="go('pfres')">See full results</button>`:""}</div></div>`};
function finishQuiz(){DB.res=scores().slice(0,3);save();go("pfres");toast("Results ready")}
VIEWS.pfres=()=>{if(!DB.res)return VIEWS.pf();const [b,...o]=DB.res,c=CAREERS[b[0]];
 return head("High School · Feature 1 · Step 2","Your Path Finder results","Careers that match your answers.")+`<div class="box" style="border:2px solid var(--p)">
 <div class="row" style="justify-content:space-between"><span class="tag">Best match</span><span class="tag tg">Match ${b[1]}%</span></div>
 <h2 style="margin:14px 0 6px;font-size:26px">${c.n}</h2><p class="sub">${c.why}</p><div style="margin:14px 0">${c.skills.map(s=>`<span class="tag" style="margin-right:6px">${s}</span>`).join("")}</div>
 <div class="row" style="gap:10px"><button class="btn" onclick="DB.goal='${b[0]}';save();go('rm',{id:'${c.rm}'})">Start learning roadmap</button>
 <button class="btn2" onclick="go('sim',{major:'${c.major}'})">Simulate this path</button><button class="btn2" onclick="go('unis',{subj:'${c.major}'})">See universities</button></div></div>
 <div style="margin-top:18px">${o.slice(0,5).map(([k,v])=>`<div class="item"><div><h4>${CAREERS[k].n}</h4><div class="sub">${CAREERS[k].why}</div></div><div class="row" style="gap:10px;align-items:center"><span class="tag">Match ${v}%</span><button class="btn2 sm" onclick="go('rm',{id:'${CAREERS[k].rm}'})">Roadmap</button></div></div>`).join("")}</div>
 <button class="btn2" onclick="DB.quiz=[];DB.res=null;save();go('pf')">Retake quiz</button>`};

/* ---------- UNIVERSITIES ---------- */
VIEWS.unis=()=>{const f=P;const subs=[...new Set(UNIS.flatMap(u=>u.progs.map(p=>p[0])))],cs=[...new Set(UNIS.map(u=>u.country))];
 const L=UNIS.filter(u=>(!f.subj||u.progs.some(p=>p[0]==f.subj))&&(!f.c||u.country==f.c)&&(!f.max||u.tu<=+f.max)&&(!f.ty||u.type==f.ty));
 const sel=(k,lab,opts)=>`<label>${lab}</label><select class="in" onchange="P.${k}=this.value;render()"><option value="">Any</option>${opts.map(o=>`<option value="${o[0]}" ${f[k]==o[0]?"selected":""}>${o[1]}</option>`).join("")}</select>`;
 return head("High School · Feature 2","Information for Universities","Compare programs, tuition and deadlines.")+`<div class="row"><div class="box" style="flex:0 0 260px;height:fit-content"><h3>Filters</h3>
 ${sel("subj","Subject",subs.map(s=>[s,s]))}${sel("c","Country",cs.map(s=>[s,s]))}${sel("max","Tuition (per year)",[[2000,"Under $2,000"],[10000,"Under $10,000"],[30000,"Under $30,000"]])}${sel("ty","Campus type",[["Public","Public"],["Private","Private"]])}
 <button class="btn2" style="width:100%;margin-top:18px" onclick="go('unis')">Clear filters</button></div><div class="col">
 <div class="sub" style="margin-bottom:12px">${L.length} universities found</div>
 ${L.map(u=>`<div class="item"><div><h4>${u.n}</h4><div class="sub">${u.city} · ${u.progs.map(p=>p[0]).join(", ")}</div>
 <div style="margin-top:10px"><span class="tag ${u.ad=="Open"?"tg":"ta"}">Admissions: ${u.ad}</span> <span class="tag">Tuition ${money(u.tu)}/yr</span> <span class="tag ${dd(u.dl)<45?"tr":""}">Deadline ${fd(u.dl)}</span></div></div>
 <div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn2 sm" onclick="tog('savedU','${u.id}');render()">${DB.savedU.includes(u.id)?"Saved ✓":"Save"}</button><button class="btn sm" onclick="go('unidet',{id:'${u.id}'})">View details</button></div></div>`).join("")||`<div class="empty">No universities match. Try clearing filters.</div>`}</div></div>`};
VIEWS.unidet=()=>{const u=UNIS.find(x=>x.id==P.id),ck=DB.uchk[u.id]||[];
 return `<button class="btn2 sm" onclick="go('unis')">← All universities</button>`+head("High School · Feature 2 · Step 2",u.n,"Programs, costs and how to apply.")+`
 <div class="unihero"><img src="${u.img}" alt="" onerror="this.parentElement.remove()"></div>
 <div class="row" style="margin-bottom:18px"><span class="tag">${u.city}</span><span class="tag ${dd(u.dl)<45?"tr":"ta"}">Deadline ${fd(u.dl)} (${dd(u.dl)} days)</span></div>
 <div class="g4" style="margin-bottom:20px"><div class="stat">Tuition<b>${money(u.tu)}</b></div><div class="stat">Duration<b>${u.dur}</b></div><div class="stat">Intake<b>${u.intake}</b></div></div>
 <div class="row"><div class="box col"><h3>Programs</h3>${u.progs.map(p=>`<div class="chk" style="cursor:default;justify-content:space-between"><span>${p[0]}</span><span class="tag">${p[1]}</span></div>`).join("")}</div>
 <div class="box col"><h3>Admission checklist</h3>${u.req.map((r,i)=>`<div class="chk" onclick="DB.uchk['${u.id}']=DB.uchk['${u.id}']||[];DB.uchk['${u.id}'][${i}]=!DB.uchk['${u.id}'][${i}];save();render()"><span class="cb ${ck[i]?"on":""}">${ck[i]?"✓":""}</span>${r}</div>`).join("")}
 <div class="bar gr"><i style="width:${ck.filter(Boolean).length/u.req.length*100}%"></i></div></div></div>
 <div class="row" style="margin-top:20px;gap:10px"><button class="btn2" onclick="tog('savedU','${u.id}');render()">${DB.savedU.includes(u.id)?"Saved ✓":"Save university"}</button><button class="btn" onclick="DB.apps.includes('${u.id}')||DB.apps.push('${u.id}');save();toast('Demo: application started')">Apply now</button></div>`};

/* ---------- SCHOLARSHIPS ---------- */
VIEWS.schs=()=>{const q=(P.q||"").toLowerCase(),lv=P.lv||"";const L=SCHS.filter(s=>(s.n+s.pr).toLowerCase().includes(q)&&(!lv||s.lvl==lv));
 const soon=SCHS.filter(s=>DB.savedS.includes(s.id)&&dd(s.due)<=31);
 return head("High School · Feature 3","Scholarship Finder","Find funding you qualify for and track deadlines.")+`<div class="c2"><div>
 <div class="row" style="gap:10px;margin-bottom:16px"><input class="in col" id="sq" placeholder="Search by name or provider" value="${E(P.q||"")}" oninput="P.q=this.value;render();const s=document.getElementById('sq');s.focus();s.setSelectionRange(99,99)">
 <select class="in" style="width:170px" onchange="P.lv=this.value;render()"><option value="">All levels</option>${["High school","University"].map(l=>`<option ${lv==l?"selected":""}>${l}</option>`).join("")}</select></div>
 ${L.map(s=>`<div class="item"><div><h4>${s.n}</h4><div class="sub">${s.pr} · ${s.amt}</div><div style="margin-top:10px"><span class="tag ${dd(s.due)<=31?"tr":""}">Due ${fd(s.due)}</span> <span class="tag">${s.lvl}</span> <span class="tag tg">Match ${s.match}%</span></div></div>
 <div class="row" style="gap:8px;flex-wrap:nowrap"><button class="btn2 sm" onclick="tog('savedS','${s.id}');render()">${DB.savedS.includes(s.id)?"Saved ✓":"Save"}</button><button class="btn sm" onclick="go('schdet',{id:'${s.id}'})">Apply</button></div></div>`).join("")||`<div class="empty">No scholarships found.</div>`}</div>
 <div class="box" style="height:fit-content"><h3>Saved scholarships</h3><p class="sub" style="margin:6px 0 14px">Track deadlines and requirements in one place.</p>
 ${DB.savedS.length?SCHS.filter(s=>DB.savedS.includes(s.id)).map(s=>`<div class="chk" onclick="go('schdet',{id:'${s.id}'})" style="justify-content:space-between"><span>${s.n}</span><span class="sub">${dd(s.due)}d</span></div>`).join(""):`<p class="sub">Nothing saved yet.</p>`}
 ${soon.length?`<p style="margin-top:12px"><span class="tag tr">${soon.length} closing soon</span></p>`:""}</div></div>`};
VIEWS.schdet=()=>{const s=SCHS.find(x=>x.id==P.id);
 return `<button class="btn2 sm" onclick="go('schs')">← All scholarships</button>`+head("High School · Feature 3 · Step 2",s.n,"Check eligibility, then apply.")+`
 <div class="row" style="margin-bottom:16px"><span class="tag ${dd(s.due)<=31?"tr":""}">Due ${fd(s.due)}</span><span class="tag tg">${s.amt}</span></div>
 <div class="c2"><div class="box"><p>${s.desc}</p><h3 style="margin-top:22px">Eligibility</h3>${s.el.map(e=>`<div class="chk" style="cursor:default;justify-content:space-between"><span>${e[0]}</span><span class="tag ${e[1]?"tg":"ta"}">${e[1]?"Met":"Check"}</span></div>`).join("")}
 <h3 style="margin-top:22px">How to apply</h3><p class="sub" style="margin-top:8px">1. Prepare documents &nbsp; 2. Fill the form &nbsp; 3. Submit before ${fd(s.due)}</p></div>
 <div class="box" style="height:fit-content"><h3>Your match</h3><div class="score" style="margin-top:10px">${s.match}%</div><div class="bar gr"><i style="width:${s.match}%"></i></div>
 <button class="btn2" style="width:100%;margin-top:14px" onclick="tog('savedS','${s.id}');render()">${DB.savedS.includes(s.id)?"Saved ✓":"Save scholarship"}</button>
 <button class="btn" style="width:100%;margin-top:10px" onclick="DB.apps.includes('${s.id}')||DB.apps.push('${s.id}');save();toast('Demo: application started')">Start application</button></div></div>`};

/* ---------- FUTURE SIMULATOR ---------- */
const MAJ = __TV.MAJ;;
function simulate(c){
  const [ck,base]=MAJ[c.major]||MAJ["Computer Science"];
  const u=UNIS.find(x=>x.id==c.uni)||UNIS[0];
  const K=tvKM(),e=+c.eff||2,sch=SCHS.find(x=>x.id==c.sch),career=CAREERS[ck];
  const careerName=K?(__TV.KM[career.n]||career.n):career.n,schName=sch?(K?(sch.kmName||sch.n):sch.n):"";
  const tu=u.tu||500,dur=u.dur||"4 years";
  const prestige=tu>5000?1.25:1,debt=sch?0:tu*4*(tu>10000?.6:1);
  const y=[Math.min(95,15+e*8),Math.min(95,35+e*10+(prestige>1?5:0)),Math.min(95,40+e*9+(prestige>1?8:0)+(sch?5:0)),Math.min(98,55+e*10+(prestige>1?8:0))];
  const sal=Math.round(base*prestige*(0.85+e*0.1)/10)*10;
  const majorName=K?(__TV.KM[c.major]||c.major):c.major;
  return {c,y,lab:`${majorName} · ${u.n}`,out:K?[
    `ចាប់ផ្តើមសិក្សានៅ ${u.n}។ តម្លៃ៖ ${sch?"គ្របដណ្តប់ដោយ "+schName:money(tu)+" ក្នុងមួយឆ្នាំ"}`,
    `បញ្ចប់ការសិក្សាក្នុងរយៈពេល ${dur}${e==3?" ជាមួយកិត្តិយស (អាចទៅរួច)":""}${debt?"។ ចំណាយសរុបប៉ាន់ស្មាន "+money(Math.round(debt)):""}`,
    `ការងារដំបូង៖ ${careerName} · ប្រាក់ខែប្រហែល ${money(sal)} ក្នុងមួយខែ`,
    `ការរីកចម្រើន៖ ${careerName} · ប្រាក់ខែប្រហែល ${money(Math.round(sal*(1.8+e*.3)/10)*10)} ក្នុងមួយខែ`
  ]:[
    `Start at ${u.n}. Cost: ${sch?"covered by "+schName:money(tu)+"/yr"}`,
    `Graduate in ${dur}${e==3?" with honors (likely)":""}${debt?". Est. cost "+money(Math.round(debt)):""}`,
    `First job: Junior ${careerName}, about ${money(sal)}/month`,
    `Senior ${careerName}, about ${money(Math.round(sal*(1.8+e*.3)/10)*10)}/month`
  ]};
}
VIEWS.sim=()=>{
  const K=tvKM(),defUni=(UNIS[0]&&UNIS[0].id)||"UNI001";
  const c=P.c||{major:P.major||"Computer Science",uni:defUni,eff:2,sch:""};
  if(!UNIS.some(x=>x.id==c.uni))c.uni=defUni;
  P.c=c;const r=P.r;
  const effNames=K?["","សម្រាក / ស្រាល","តុល្យភាព","ខិតខំប្រឹងប្រែងខ្លាំង"]:["","Relaxed","Balanced","Very hard"];
  const pctEff=((c.eff-1)/2)*100;
  const s=(k,lab,opts)=>`<label>${lab}</label>${tvSelect("sim-"+k,opts,c[k],v=>`P.c.${k}='${v}';P.r=null;render()`)}`;
  return head(K?"ការក្លែងធ្វើអនាគត":"FUTURE SIMULATOR",K?"ការក្លែងធ្វើអនាគត":"Future Path Simulator",K?"មើលថាជម្រើសថ្ងៃនេះកំណត់អនាគត ១០ ឆ្នាំខាងមុខរបស់អ្នកយ៉ាងដូចម្តេច។":"See how today's choices shape your next ten years.")
  +`<div class="row sim-layout"><div class="box sim-side"><h3>${K?"ជម្រើសរបស់អ្នក":"Your choices"}</h3>
  ${s("major",K?"ជំនាញសិក្សា":"Field of study",Object.keys(MAJ).map(m=>[m,K&&__TV.KM[m]?__TV.KM[m]:m]))}
  ${s("uni",K?"សាកលវិទ្យាល័យ":"University",UNIS.map(u=>[u.id,u.n]))}
  <label>${K?"កម្រិតការប្រឹងប្រែងសិក្សា":"Study effort"}: <span class="sim-eff-badge">${effNames[c.eff]}</span></label>
  <div class="tv-range-wrap">
    <input class="tv-range" type="range" min="1" max="3" step="1" value="${c.eff}" style="--val:${pctEff}%" oninput="P.c.eff=+this.value;P.r=null;this.style.setProperty('--val',((this.value-1)/2*100)+'%');document.querySelector('.sim-eff-badge').textContent=(tvKM()?['','សម្រាក / ស្រាល','តុល្យភាព','ខិតខំប្រឹងប្រែងខ្លាំង']:['','Relaxed','Balanced','Very hard'])[this.value]" onchange="render()">
    <div class="tv-range-ticks"><span>${effNames[1]}</span><span>${effNames[2]}</span><span>${effNames[3]}</span></div>
  </div>
  ${s("sch",K?"អាហារូបករណ៍":"Scholarship",[["",K?"គ្មាន":"None"],...SCHS.map(x=>[x.id,K?(x.kmName||x.n):x.n])])}
  <button class="btn sim-run-btn" style="width:100%;margin-top:20px" onclick="P.r=simulate(P.c);DB.sims++;save();render()">${K?"ដំណើរការការក្លែងធ្វើ →":"Run simulation →"}</button></div>
  <div class="col box sim-main"><div class="row" style="justify-content:space-between;align-items:center"><h3>${K?"អនាគតដែលបានក្លែងធ្វើ":"Your simulated future"}</h3>${DB.simA?`<span class="tag ta">${K?"កំពុងប្រៀបធៀប៖ កំណត់ផ្លូវ B រួចចុចដំណើរការ":"Comparing: set Option B, then run"}</span>`:""}</div>
  ${r?`<div class="tl" style="margin-top:16px">${[K?"ឆ្នាំទី ១":"Year 1",K?"ឆ្នាំទី ៤":"Year 4",K?"ឆ្នាំទី ៥":"Year 5",K?"ឆ្នាំទី ១០":"Year 10"].map((y,i)=>`<div class="sim-step" style="animation-delay:${i*70}ms"><div class="kick">${y}</div><h4 style="margin:6px 0">${[K?"ចាប់ផ្តើមសាកលវិទ្យាល័យ":"Start university",K?"បញ្ចប់ការសិក្សា":"Graduate",K?"ការងារដំបូង":"First job",K?"ការរីកចម្រើនអាជីព":"Career growth"][i]}</h4><p class="sub">${r.out[i]}</p><div class="bar"><i style="width:${r.y[i]}%"></i></div><span class="sub">${r.y[i]}% ${K?"តាមផែនការ":"on track"}</span></div>`).join("")}</div>
  <div class="sim-cmp-bar"><p class="sub" style="margin:0">${K?"ប្រៀបធៀបជាមួយផ្លូវផ្សេងទៀត ដើម្បីមើលភាពខុសគ្នា។":"Compare with another path to see how outcomes change."}</p>
  ${DB.simA?`<button class="btn" onclick="P.b=P.r;go('simcmp',{a:DB.simA,b:P.r})">${K?"មើលការប្រៀបធៀប A vs B →":"Compare Option A vs B →"}</button>`:`<button class="btn2" onclick="DB.simA=P.r;save();render();toast(tvKM()?'បានរក្សាទុកផ្លូវ A! កែជម្រើសសម្រាប់ផ្លូវ B':'Option A saved! Adjust choices for Option B.')">${K?"ប្រៀបធៀបផ្លូវទី ២ (Option B)":"Compare second path (Option B)"}</button>`}</div>`
  :`<div class="empty">${K?"ជ្រើសរើសជម្រើសរបស់អ្នក រួចចុច <b>ដំណើរការការក្លែងធ្វើ</b>។":"Pick your choices and press <b>Run simulation</b>."}</div>`}</div></div>`
};
VIEWS.simcmp=()=>{
  const K=tvKM(),{a,b}=P;
  if(!a||!b)return VIEWS.sim();
  const ta=a.y.reduce((x,y)=>x+y,0),tb=b.y.reduce((x,y)=>x+y,0),w=ta>=tb?"A":"B",W=w=="A"?a:b;
  const col=(p,n)=>{
    const win=(n=="A"&&ta>=tb)||(n=="B"&&tb>ta);
    const other=n=="A"?b:a;
    return `<div class="box col sim-cmp-card ${win?"win":""}">
      <div class="row" style="justify-content:space-between;align-items:center">
        <span class="tag ${win?"tg":""}">${K?"ជម្រើស "+n:"Option "+n}</span>
        ${win?`<span class="tag tg">★ ${K?"ពិន្ទុខ្ពស់ជាង":"Higher score"}</span>`:""}
      </div>
      <h3 style="margin:12px 0 14px">${p.lab}</h3>
      ${[K?"ឆ្នាំទី ១":"Year 1",K?"បញ្ចប់ការសិក្សា":"Graduation",K?"ការងារដំបូង":"First job",K?"ឆ្នាំទី ១០":"Year 10"].map((l,i)=>`<div class="sim-cmp-row"><div class="row" style="justify-content:space-between"><span>${l}</span><b>${p.y[i]}% ${p.y[i]>other.y[i]?'↑':''}</b></div><div class="bar ${win?"gr":""}"><i style="width:${p.y[i]}%"></i></div><div class="sub" style="font-size:12px;margin-top:4px">${p.out[i]}</div></div>`).join("")}
      <button class="${win?"btn":"btn2"}" style="width:100%;margin-top:16px" onclick="DB.goal=MAJ['${E(p.c.major)}'][0];DB.simA=null;save();toast('${K?"បានជ្រើសរើសជម្រើស ":"Selected Option "}${n}');go('rm',{id:CAREERS[DB.goal].rm})">${K?"ជ្រើសរើសជម្រើស "+n:"Choose Option "+n}</button>
    </div>`;
  };
  return head(K?"វិទ្យាល័យ · ការប្រៀបធៀប":"High School · Comparison",K?"ប្រៀបធៀបជម្រើស A និង B":"Compare Option A & Option B",K?"ជ្រើសរើសផ្លូវដែលសមនឹងគោលដៅរបស់អ្នកបំផុត។":"Review both paths side-by-side and pick the one that fits your goals.")
  +`<div class="sim-cmp-grid">${col(a,"A")}${col(b,"B")}</div>
  <div class="box sim-rec" style="margin-top:18px"><div class="row" style="justify-content:space-between;align-items:center;gap:14px">
    <div><h3 style="margin:0 0 6px">${K?"ការណែនាំ":"Recommendation"}</h3><p class="sub" style="margin:0">${K?`ជម្រើស ${w} (${W.lab}) មានពិន្ទុសរុបខ្ពស់ជាង (${Math.round((w=="A"?ta:tb)/4)}%)។`:`Option ${w} (${W.lab}) scores higher overall (${Math.round((w=="A"?ta:tb)/4)}% avg).`}</p></div>
    <button class="btn2" onclick="DB.simA=null;save();go('sim')">${K?"ផ្លាស់ប្តូរជម្រើស":"Change choices"}</button>
  </div></div>`;
};

/* ---------- DASHBOARDS ---------- */
const nm=()=>E((DB.user&&DB.user.name)||"Student").split(" ")[0];
const rmCard=()=>{const K=tvKM(),id=myRm();if(!id)return `<div class="box"><h3>${K?"ផែនទីសិក្សារបស់អ្នក":"Your learning roadmap"}</h3><p class="sub" style="margin:8px 0 14px">${K?"ធ្វើតេស្តស្វែងរកផ្លូវ ដើម្បីឱ្យយើងណែនាំផែនទីសិក្សា។":"Take the Path Finder quiz and we'll pick a roadmap for you."}</p><button class="btn2" onclick="go('${DB.sp=="hs"?"pf":"rm"}')">${K?(DB.sp=="hs"?"ចាប់ផ្តើមស្វែងរកផ្លូវ":"រុករកផែនទីសិក្សា"):(DB.sp=="hs"?"Start Path Finder":"Browse roadmaps")}</button></div>`;
 const p=pct(id),roadmapName=K?(__TV.KM[R[id].name]||R[id].name):R[id].name,goalName=DB.goal?(K?(__TV.KM[CAREERS[DB.goal].n]||CAREERS[DB.goal].n):CAREERS[DB.goal].n):"";return `<div class="box"><div class="row" style="justify-content:space-between"><h3>${K?"ផែនទីសិក្សារបស់អ្នក":"Your learning roadmap"}</h3><span class="tag">${p}%</span></div>
 <p class="sub" style="margin-top:6px">${roadmapName}${DB.goal?(K?" · ភ្ជាប់នឹងគោលដៅរបស់អ្នក៖ ":" · linked to your goal: ")+goalName:""}</p><div class="bar gr"><i style="width:${p}%"></i></div>
 <p class="sub">${K?"បន្ទាប់៖ ":"Up next: "}${nextTopics(id).map(t=>K?(__TV.KM[t]||t):t).join(", ")||(K?"រួចរាល់ទាំងអស់!":"All done!")}</p><button class="btn" style="margin-top:14px" onclick="go('rm',{id:'${id}'})">${K?"បន្តសិក្សា":"Continue learning"}</button></div>`};
const steps=L=>{const K=tvKM(),labels={"Finish your CV":"បញ្ចប់ CV របស់អ្នក","Practice one interview question":"ហាត់សំណួរសម្ភាសន៍មួយ"};return `<div class="box"><h3>${K?"ជំហានបន្ទាប់របស់អ្នក":"Your next steps"}</h3>${L.map(([t,ok,v])=>`<div class="chk" onclick="go('${v}')"><span class="cb ${ok?"on":""}">${ok?"✓":""}</span><span style="${ok?"text-decoration:line-through;color:var(--m)":""}">${K?(labels[t]||__TV.KM[t]||t):t}</span></div>`).join("")}</div>`};
VIEWS.hsdash=()=>{const soon=[...SCHS.filter(s=>DB.savedS.includes(s.id)).map(s=>[s.n,s.due,"schdet",s.id]),...UNIS.filter(u=>DB.savedU.includes(u.id)).map(u=>[u.n,u.dl,"unidet",u.id])].sort((a,b)=>new Date(a[1])-new Date(b[1])).slice(0,4);
 return head("High School · Feature 5",`Welcome back, ${nm()}`,"Your pathway progress at a glance.")+`<div class="g4" style="margin-bottom:20px">
 <div class="stat">Career matches<b>${DB.res?DB.res.length:0}</b></div><div class="stat">Universities saved<b>${DB.savedU.length}</b></div><div class="stat">Scholarships saved<b>${DB.savedS.length}</b></div><div class="stat">Simulations run<b>${DB.sims}</b></div></div>
 <div class="c2"><div style="display:grid;gap:20px">${rmCard()}${steps([["Finish the Path Finder quiz",!!DB.res,"pf"],["Save two universities to compare",DB.savedU.length>=2,"unis"],["Save a scholarship",DB.savedS.length>0,"schs"],["Run a future simulation",DB.sims>0,"sim"]])}</div>
 <div class="box" style="height:fit-content"><h3>Closing soon</h3>${soon.length?soon.map(s=>`<div class="chk" onclick="go('${s[2]}',{id:'${s[3]}'})" style="justify-content:space-between"><span>${s[0]}</span><span class="tag ${dd(s[1])<=31?"tr":""}">${fd(s[1])}</span></div>`).join(""):`<p class="sub" style="margin-top:8px">Save universities or scholarships to track deadlines here.</p>`}</div></div>`};
VIEWS.udash=()=>{const K=tvKM(),cvp=Math.round(["name","email","edu","exp","skills"].filter(k=>DB.cv[k]).length/5*100);
 return head(K?"សាកលវិទ្យាល័យ · ផ្ទាំងគ្រប់គ្រង":"University · Dashboard",`${K?"សូមស្វាគមន៍មកវិញ":"Welcome back"}, ${nm()}`,K?"វឌ្ឍនភាព និងជំហានបន្ទាប់របស់អ្នកក្នុងមួយភ្លែត។":"Your progress and next steps at a glance.")+`<div class="g4" style="margin-bottom:20px">
 <div class="stat">${K?"វឌ្ឍនភាព CV":"CV progress"}<b>${cvp}%</b></div><div class="stat">${K?"បានហាត់សម្ភាសន៍":"Interviews practiced"}<b>${DB.iv}</b></div><div class="stat">${K?"គោលដៅអាជីព":"Career goal"}<b style="font-size:18px">${DB.goal?(K?(__TV.KM[CAREERS[DB.goal].n]||CAREERS[DB.goal].n):CAREERS[DB.goal].n):(K?"មិនទាន់កំណត់":"Not set")}</b></div><div class="stat">${K?"ពាក្យស្នើសុំ":"Applications"}<b>${DB.apps.length}</b></div></div>
 <div class="c2"><div style="display:grid;gap:20px">${rmCard()}${steps([["Finish your CV",cvp==100,"cv"],["Practice one interview question",DB.iv>0,"iv"]])}</div>
 <div class="box" style="height:fit-content"><h3>${K?"ឱកាសថ្មីៗ":"New opportunities"}</h3><div class="chk" onclick="go('jobdet',{id:'j1'})"><span class="tag">${K?"កម្មសិក្សា":"Internship"}</span>${JOBS[0].n}</div><div class="chk" onclick="go('ngo')"><span class="tag tg">${K?"អង្គការ":"Organizations"}</span>${NGOS[0].n}</div>
 <button class="btn2" style="width:100%;margin-top:12px" onclick="DB.sp='opp';go('ov')">${K?"មើលទាំងអស់":"View all"}</button></div></div>`};

/* ---------- CV BUILDER ---------- */
const CVS = __TV.CVS;;
const cvPrev=()=>{const c=DB.cv;return `<div class="cvp" id="cvp"><h2>${E(c.name)||"[Your name]"}</h2><div class="sub">${E(c.email)||"[Email]"} · ${E(c.phone)||"[Phone]"}</div>${c.sum?`<p style="margin-top:10px">${E(c.sum)}</p>`:""}
 <h6>EDUCATION</h6><b>${E(c.edu)||"[Degree, University]"}</b><div class="sub">${E(c.eduy)}</div><h6>EXPERIENCE</h6><b>${E(c.exp)||"[Role, Company]"}</b><p>${E(c.expd)}</p>
 <h6>SKILLS</h6>${E(c.skills)?c.skills.split(",").map(s=>E(s.trim())).join(" · "):"[Skill] · [Skill] · [Skill]"}</div>`};
VIEWS.cv=()=>{const s=DB.cvStep,[t,f]=CVS[s];
 return head("CV BUILDER","How to Create a CV","Build a clear one-page CV step by step.")+`<div class="row"><div class="box col"><div class="steps">${CVS.map((x,i)=>`<span class="${i==s?"on":i<s?"ok":""}" style="cursor:pointer" onclick="DB.cvStep=${i};save();render()">${i<s?"✓":i+1} ${x[0]}</span>`).join("")}</div>
 <h3>${t}</h3><p class="sub" style="margin-top:4px">Tip: keep it to one page and use clear headings.</p>
 ${f.map(([k,l,ta])=>`<label>${l}</label>${ta?`<textarea class="in" rows="3" oninput="DB.cv.${k}=this.value;save();document.getElementById('cvp').outerHTML=cvPrev()">${E(DB.cv[k])}</textarea>`:`<input class="in" value="${E(DB.cv[k])}" oninput="DB.cv.${k}=this.value;save();document.getElementById('cvp').outerHTML=cvPrev()">`}`).join("")}
 <div class="row" style="justify-content:space-between;margin-top:20px">${s?`<button class="btn2" onclick="DB.cvStep--;save();render()">Back</button>`:"<span></span>"}<button class="btn" onclick="${s<3?"DB.cvStep++;save();render()":"go('cvdone')"}">${s<3?"Continue":"Finish CV"}</button></div></div>
 <div class="col"><div class="sub" style="margin-bottom:8px">Live preview</div>${cvPrev()}</div></div>`};
VIEWS.cvdone=()=>{const k=[["Contact details","name"],["Education","edu"],["Experience","exp"],["Skills","skills"]];
 return head("CV BUILDER","Your CV is ready","Review, download and share it.")+`<div class="c2"><div>${cvPrev()}</div><div class="box noprint" style="height:fit-content"><h3>Checklist</h3>
 ${k.map(([l,f])=>`<div class="chk" style="justify-content:space-between" onclick="DB.cvStep=${k.findIndex(x=>x[1]==f)};save();go('cv')"><span>${l}</span><span class="tag ${DB.cv[f]?"tg":"ta"}">${DB.cv[f]?"Done":"Missing"}</span></div>`).join("")}
 <button class="btn" style="width:100%;margin-top:16px" onclick="print()">Download PDF</button><button class="btn2" style="width:100%;margin-top:10px" onclick="toast('Demo: share link copied')">Share link</button></div></div>`};

/* ---------- INTERVIEW PREP ---------- */
function grade(a){const w=a.trim().split(/\s+/).filter(Boolean).length,star=["situation","task","action","result","when","i ","because"].filter(k=>a.toLowerCase().includes(k)).length,fill=(a.match(/\b(um|uh|like|maybe|i think)\b/gi)||[]).length;
 const cl=Math.max(2,Math.min(10,Math.round(w/12)+3-fill)),st=Math.max(2,Math.min(10,3+star*2)),co=Math.max(2,Math.min(10,9-fill*2-(w<20?3:0)));
 const good=[],imp=[];w>=40?good.push("Good length and detail"):imp.push("Add more detail: aim for 60-120 words");star>=2?good.push("Clear structure with actions and results"):imp.push("Use the STAR method: Situation, Task, Action, Result");
 fill?imp.push(`Remove filler words (${fill} found)`):good.push("Confident wording, no filler words");/\d/.test(a)?good.push("You used numbers to show impact"):imp.push("Add a number or result (e.g. 'raised grades by 20%')");return {cl,st,co,good,imp}}
/* ---------- INTERVIEW SIMULATOR (Khmer + English) ---------- */
const tvKM=()=>false;
const IVSETS = __TV.IVSETS;;
function tvGradeIV(a){const km=/[\u1780-\u17FF]/.test(a);const len=km?a.replace(/\s/g,"").length/4:a.trim().split(/\s+/).length;
 const has=(arr)=>arr.some(w=>a.toLowerCase().includes(w));
 const ex=has(["ឧទាហរណ៍","ពេលដែល","ធ្លាប់","for example","when i","once"]),res=has(["លទ្ធផល","ជោគជ័យ","បានរៀន","result","learned","achieved"]),
 st=has(["ទីមួយ","ទីពីរ","បន្ទាប់មក","ជាចុងក្រោយ","first","then","finally"]),fil=(a.match(/អឺ|អ៊ឹម|um+\b|uh+\b|like,/gi)||[]).length;
 const cl=Math.max(3,Math.min(10,Math.round(4+len/12)-fil)),sr=Math.min(10,4+(st?3:0)+(ex?2:0)+(res?1:0)),co=Math.max(3,Math.min(10,6+(len>40?2:0)+(res?1:0)-fil));
 const K=tvKM(),g=[],m=[];
 if(len>=40)g.push(K?"ចម្លើយមានព័ត៌មានគ្រប់គ្រាន់":"Your answer had enough detail");else m.push(K?"និយាយឱ្យវែងជាងនេះបន្តិច (យ៉ាងហោចណាស់ ៣០-៦០ វិនាទី)":"Say a bit more (aim for 30-60 seconds)");
 if(ex)g.push(K?"អ្នកបានលើកឧទាហរណ៍ជាក់ស្តែង":"You gave a real example");else m.push(K?"បន្ថែមឧទាហរណ៍ជាក់ស្តែងពីបទពិសោធន៍របស់អ្នក":"Add a real example from your experience");
 if(st)g.push(K?"ចម្លើយមានរចនាសម្ព័ន្ធច្បាស់":"Clear structure");else m.push(K?"ប្រើវិធី STAR: ស្ថានភាព → ភារកិច្ច → សកម្មភាព → លទ្ធផល":"Use STAR: Situation, Task, Action, Result");
 if(res)g.push(K?"អ្នកបានបង្ហាញលទ្ធផល":"You showed a result");else m.push(K?"បញ្ចប់ដោយលទ្ធផល ឬអ្វីដែលអ្នកបានរៀន":"End with the result or what you learned");
 if(fil)m.push(K?"កាត់បន្ថយពាក្យ 'អឺ' 'អ៊ឹម'":"Use fewer filler words (um, uh)");
 return{cl,st:sr,co,good:g,imp:m,avg:Math.round((cl+sr+co)/3*10)/10}}
function tvIvStart(t){P.ivs={t,i:0,ans:[],t0:Date.now()};go("iv",{ivs:P.ivs})}
const TVFX = __TV.TVFX;;
const tvFx=()=>TVFX[localStorage.getItem("tvvoice")]||TVFX.normal;
function tvSetFx(k){localStorage.setItem("tvvoice",k);tvIvSpeak()}
const TVAI = __TV.TVAI;;
const tvAi=()=>{const v=localStorage.getItem("tvai");return TVAI[v]?v:"rachel"};
function tvSetAi(v){localStorage.setItem("tvai",v);tvIvSpeak()}
const _tvAiMem={};let _tvAiWarned=0;
async function tvAiSpeak(txt){const v=tvAi();if(v==="off"||TV_DEMO||!TV_URL)return false;const k=v+"|"+txt;
 try{let url=_tvAiMem[k];
  if(!url){let blob=null,cache=null;try{cache=await caches.open("tv-tts");const m=await cache.match("/tts/"+encodeURIComponent(k));if(m)blob=await m.blob()}catch(e){}
   if(!blob){let tok=TV_KEY;try{const{data}=await sb.auth.getSession();if(data.session)tok=data.session.access_token}catch(e){}
    const r=await fetch(TV_URL+"/functions/v1/tts",{method:"POST",headers:{"Content-Type":"application/json",apikey:TV_KEY,Authorization:"Bearer "+tok},body:JSON.stringify({text:txt,voice:v})});
    if(!r.ok)throw new Error(r.status+" "+(await r.text()).slice(0,160));blob=await r.blob();
    try{if(cache)await cache.put("/tts/"+encodeURIComponent(k),new Response(blob,{headers:{"Content-Type":"audio/mpeg"}}))}catch(e){}}
   url=_tvAiMem[k]=URL.createObjectURL(blob)}
  const a=new Audio(url),fx=tvFx();a.playbackRate=Math.max(.5,Math.min(2,fx.r));window._tvAud=a;await a.play();return true}
 catch(e){console.error("[TreyVisai] ElevenLabs:",e);if(!_tvAiWarned++)toast("AI voice unavailable, using standard voice ("+String(e.message||e).slice(0,60)+")");return false}}
async function tvIvSpeak(){const s=P.ivs;if(!s)return;const q=IVSETS[s.t].q[s.i],K=tvKM(),txt=K?q[0]:q[1],fx=tvFx();
 try{if(window._tvAud){_tvAud.pause()}if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 if(!K&&await tvAiSpeak(txt))return;
 const vs=window.speechSynthesis?speechSynthesis.getVoices():[],v=vs.find(x=>(x.lang||"").toLowerCase().startsWith(K?"km":"en"));
 if(v){const u=new SpeechSynthesisUtterance(txt);u.voice=v;u.lang=v.lang;u.rate=fx.r;u.pitch=Math.min(2,fx.p);speechSynthesis.speak(u);return}
 if(!navigator.onLine)return toast(K?"គ្មានអ៊ីនធឺណិត៖ សូមអានសំណួរនៅលើអេក្រង់":"Offline: please read the question on screen");
 const a=new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl="+(K?"km":"en")+"&q="+encodeURIComponent(txt));window._tvAud=a;
 /* rate+pitch: turning off preservesPitch makes slower = deeper, faster = higher */
 const pr=fx.p!==1?fx.r*fx.p:fx.r;a.preservesPitch=fx.p===1;a.mozPreservesPitch=a.preservesPitch;a.webkitPreservesPitch=a.preservesPitch;a.playbackRate=Math.max(.5,Math.min(2,pr));
 if(fx.robot){try{const C=window._tvAC||(window._tvAC=new (window.AudioContext||window.webkitAudioContext)());a.crossOrigin="anonymous";
  const src=C.createMediaElementSource(a),o=C.createOscillator(),g=C.createGain();o.frequency.value=40;g.gain.value=0;o.connect(g.gain);o.start();src.connect(g);g.connect(C.destination);C.resume()}catch(e){}}
 a.play().catch(()=>{if(fx.robot){localStorage.setItem("tvvoice","deep");toast(K?"សំឡេងរ៉ូបូតមិនដំណើរការលើកុំព្យូទ័រនេះ ប្តូរទៅសំឡេងធ្ងន់":"Robot voice not available here, using Deep");return tvIvSpeak()}
  toast(K?"ចុច 🔊 ស្តាប់សំណួរ ដើម្បីឱ្យអ្នកសម្ភាសន៍និយាយ":"Press 🔊 to hear the question")})}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{};
let _tvMR=null,_tvChunks=[],_tvT0=0,_tvTick=null;
async function rec(){const K=tvKM(),btn=document.getElementById("tvRecBtn");
 if(_tvMR&&_tvMR.state==="recording"){_tvMR.stop();if(window._tvRec)try{_tvRec.stop()}catch(e){}return}
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return tvMicHelp("audio-capture");
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return tvMicHelp(e.name==="NotFoundError"?"audio-capture":"not-allowed")}
 _tvChunks=[];_tvMR=new MediaRecorder(stream);_tvT0=Date.now();
 _tvMR.ondataavailable=e=>{if(e.data.size)_tvChunks.push(e.data)};
 _tvMR.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(_tvTick);const sec=Math.round((Date.now()-_tvT0)/1000);
  const blob=new Blob(_tvChunks,{type:_tvMR.mimeType||"audio/webm"}),url=URL.createObjectURL(blob),s=P.ivs;if(s){s.audio=s.audio||{};s.audio[s.i]={url,sec}}
  const box=document.getElementById("tvAudBox");if(box)box.innerHTML=`<audio controls src="${url}" style="width:100%"></audio><div class="sub">${K?"ចម្លើយជាសំឡេង ":"Voice answer "}${sec}s ✓</div>`;
  if(btn){btn.textContent=K?"🎤 ថតម្តងទៀត":"🎤 Record again";btn.style.background=""}};
 _tvMR.start();if(btn){btn.style.background="#FDECEC"}
 _tvTick=setInterval(()=>{if(btn)btn.textContent=(K?"⏹ បញ្ឈប់ ":"⏹ Stop ")+Math.round((Date.now()-_tvT0)/1000)+"s"},500);
 const m=document.getElementById("tvMicMsg");if(m)m.style.display="none";
 const S=window.SpeechRecognition||window.webkitSpeechRecognition;if(!S)return;
 try{const r=new S();r.lang=K?"km-KH":"en-US";r.continuous=true;r.interimResults=true;window._tvRec=r;const base=document.getElementById("ans").value;
  r.onresult=e=>{let t="";for(let k=0;k<e.results.length;k++)t+=e.results[k][0].transcript+" ";document.getElementById("ans").value=(base+" "+t).trim()};
  r.onerror=()=>{window._tvRec=null};r.onend=()=>{window._tvRec=null};r.start()}catch(e){}}
function tvMicHelp(c){const K=tvKM();const M={
 file:K?"មីក្រូហ្វូនមិនដំណើរការពេលបើកឯកសារដោយផ្ទាល់ (file://)។ សូមបើកតាម start-site.bat ឬដាក់វេបសាយលើអ៊ីនធឺណិត។":"The mic does not work when the file is opened directly (file://). Open it with start-site.bat or host it online.",
 "not-allowed":K?"មីក្រូហ្វូនត្រូវបានបិទ។ ចុចរូបសោរ 🔒 ក្បែរអាសយដ្ឋាន ហើយអនុញ្ញាត Microphone។":"Mic blocked. Click the 🔒 next to the address bar and allow Microphone.",
 "service-not-allowed":K?"មីក្រូហ្វូនត្រូវបានបិទ។ ចុច 🔒 ហើយអនុញ្ញាត Microphone។":"Mic blocked. Click 🔒 and allow Microphone.",
 "language-not-supported":K?"Chrome មិនទាន់ស្គាល់សំឡេងខ្មែរនៅលើកុំព្យូទ័រនេះទេ។ សូមវាយអក្សរ ឬប្តូរទៅ English។":"This language is not supported for voice here. Please type.",
 network:K?"ការស្គាល់សំឡេងត្រូវការអ៊ីនធឺណិត។ សូមពិនិត្យអ៊ីនធឺណិត។":"Voice needs internet. Check your connection.",
 "no-speech":K?"មិនឮសំឡេង។ សូមនិយាយឱ្យខ្លាំងជាងនេះ ហើយសាកម្តងទៀត។":"No speech heard. Speak louder and try again.",
 "audio-capture":K?"រកមិនឃើញមីក្រូហ្វូន។ សូមពិនិត្យមីក្រូហ្វូនរបស់អ្នក។":"No microphone found."};
 const t=M[c]||(K?"មិនអាចថតសំឡេងបាន ("+c+")។ សូមវាយអក្សរ។":"Could not record ("+c+"). Please type.");
 const el=document.getElementById("tvMicMsg");if(el){el.textContent=t;el.style.display="block"}else toast(t)}
function tvIvNext(){const s=P.ivs,K=tvKM(),a=(document.getElementById("ans").value||"").trim();
 if(_tvMR&&_tvMR.state==="recording")return toast(K?"សូមចុច ⏹ បញ្ឈប់ការថតជាមុនសិន":"Stop the recording first");
 const au=(s.audio||{})[s.i];
 if(a.length<10&&!(au&&au.sec>=5))return toast(K?"សូមឆ្លើយ (វាយ ឬថតសំឡេងយ៉ាងហោចណាស់ ៥ វិនាទី)":"Answer first (type, or record at least 5 seconds)");
 let r=tvGradeIV(a||"");if(a.length<10&&au){const sc=Math.max(4,Math.min(9,Math.round(4+au.sec/12)));
  r={cl:sc,st:6,co:Math.min(10,sc+1),avg:Math.round((sc+6+Math.min(10,sc+1))/3*10)/10,good:[K?"អ្នកបានឆ្លើយដោយសំឡេង "+au.sec+" វិនាទី":"You answered by voice for "+au.sec+"s"].concat(au.sec>=30?[K?"ចម្លើយមានប្រវែងល្អ":"Good answer length"]:[]),
  imp:(au.sec<30?[K?"និយាយឱ្យបាន ៣០-៦០ វិនាទី":"Aim for 30-60 seconds"]:[]).concat([K?"ស្តាប់សំឡេងខ្លួនឯងឡើងវិញ៖ តើមានឧទាហរណ៍ និងលទ្ធផលទេ? (វិធី STAR)":"Listen back: did you give an example and a result? (STAR)"])}}
 s.ans.push({q:s.i,a:a||(K?"(ចម្លើយជាសំឡេង)":"(voice answer)"),r,au});s.i++;DB.iv++;save();
 if(s.i>=IVSETS[s.t].q.length)go("ivres",{ivs:s});else go("iv",{ivs:s})}
VIEWS.iv=()=>{const K=tvKM(),s=P.ivs;
 if(!s)return head(K?"ហាត់សម្ភាសន៍":"INTERVIEW PREP",K?"ការសម្ភាសន៍សាកល្បង":"Interview Simulator",K?"ជ្រើសប្រភេទសម្ភាសន៍ ហើយឆ្លើយសំណួរម្តងមួយៗ ដូចការសម្ភាសន៍ពិត។":"Pick an interview type and answer one question at a time, like a real interview.")+
 `<div class="g4">${Object.entries(IVSETS).map(([k,v])=>`<div class="box" style="cursor:pointer" onclick="tvIvStart('${k}')"><h3>${K?v.km:v.en}</h3><div class="sub" style="margin:8px 0 14px">${v.q.length} ${K?"សំណួរ":"questions"}</div><button class="btn sm">${K?"ចាប់ផ្តើម":"Start"}</button></div>`).join("")}</div>
 <div class="box" style="margin-top:20px"><h3>${K?"គន្លឹះ":"Tips"}</h3><ul style="margin:10px 0 0 18px;line-height:2">${(K?["ស្វែងយល់ពីសាលា ឬក្រុមហ៊ុនជាមុន","ប្រើវិធី STAR: ស្ថានភាព ភារកិច្ច សកម្មភាព លទ្ធផល","និយាយយឺតៗ និងច្បាស់ៗ","ចុច 🎤 ដើម្បីឆ្លើយដោយសំឡេង (Chrome)"]:["Research the school or company first","Use STAR: Situation, Task, Action, Result","Speak slowly and clearly","Press Record to answer by voice (Chrome)"]).map(t=>`<li>${t}</li>`).join("")}</ul></div>`;
 const set=IVSETS[s.t],q=set.q[s.i],n=set.q.length;
 if(window._tvSpoke!==s.t+s.i){window._tvSpoke=s.t+s.i;setTimeout(tvIvSpeak,400)}
 return head(K?set.km:set.en,(K?"សំណួរទី ":"Question ")+(s.i+1)+(K?" ក្នុងចំណោម ":" of ")+n,"")+
 `<div class="bar" style="margin-bottom:18px"><i style="width:${s.i/n*100}%"></i></div>
 <div class="box"><div class="row" style="align-items:flex-start;gap:14px"><div class="av" style="width:48px;height:48px;flex:0 0 48px">👔</div>
 <div class="col"><div class="sub">${K?"អ្នកសម្ភាសន៍":"Interviewer"}</div><h2 style="margin:6px 0 0">${K?q[0]:q[1]}</h2>${K?`<div class="sub" style="margin-top:6px">${q[1]}</div>`:""}</div>
 <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px">${K?"":`<select class="in" style="width:auto;height:34px;padding:0 10px;margin-right:8px" onchange="tvSetAi(this.value)" title="AI voice">${Object.entries(TVAI).map(([k,v])=>`<option value="${k}" ${tvAi()===k?"selected":""}>${v}</option>`).join("")}</select>`}<select class="in" style="width:auto;height:34px;padding:0 10px;margin-right:8px" onchange="tvSetFx(this.value)" title="Voice">${Object.entries(TVFX).map(([k,v])=>`<option value="${k}" ${TVFX[localStorage.getItem("tvvoice")]===v||(!localStorage.getItem("tvvoice")&&k==="normal")?"selected":""}>${K?v.km:v.en}</option>`).join("")}</select><button class="btn2 sm" onclick="tvIvSpeak()">${K?"🔊 ស្តាប់ម្តងទៀត":"🔊 Repeat"}</button></div></div>
 <div id="tvMicMsg" style="display:none;margin-top:14px;padding:10px 12px;border-radius:8px;background:#FBF1DF;color:#9A5B00"></div><textarea class="in" id="ans" rows="7" style="margin-top:18px" placeholder="${K?"វាយចម្លើយរបស់អ្នកនៅទីនេះ (អាចវាយជាខ្មែរ ឬអង់គ្លេស)...":"Type your answer here..."}"></textarea>
 <div id="tvAudBox" style="margin-top:10px"></div><div class="sub" style="margin-top:6px">${K?"ចុច 🎤 ដើម្បីឆ្លើយដោយសំឡេង ឬវាយអក្សរ។ បើ Chrome មិនអាចបម្លែងសំឡេងខ្មែរជាអក្សរ សំឡេងរបស់អ្នកនៅតែត្រូវបានរក្សាទុក។":"Press 🎤 to answer by voice, or type."}</div><div class="row" style="gap:10px;margin-top:14px"><button class="btn2" id="tvRecBtn" onclick="rec()">${K?"🎤 ថតសំឡេង":"🎤 Record"}</button>
 <button class="btn" onclick="tvIvNext()">${s.i+1<n?(K?"សំណួរបន្ទាប់ →":"Next question →"):(K?"បញ្ចប់ និងមើលលទ្ធផល":"Finish and see results")}</button>
 <button class="btn2" onclick="P.ivs=null;go('iv',{})">${K?"ចេញ":"Quit"}</button></div></div>`};
VIEWS.ivres=()=>{const K=tvKM(),s=P.ivs;if(!s||!s.ans)return VIEWS.iv();const set=IVSETS[s.t],A=s.ans;
 const av=k=>Math.round(A.reduce((x,y)=>x+y.r[k],0)/A.length*10)/10,tot=Math.round((av("cl")+av("st")+av("co"))/3*10)/10,min=Math.max(1,Math.round((Date.now()-s.t0)/60000));
 return head(K?set.km:set.en,K?"លទ្ធផលសម្ភាសន៍របស់អ្នក":"Your interview results",(K?"រយៈពេល ":"Time: ")+min+(K?" នាទី":" min"))+
 `<div class="g4" style="margin-bottom:20px">${[[K?"ពិន្ទុសរុប":"Overall",tot],[K?"ភាពច្បាស់លាស់":"Clarity",av("cl")],[K?"រចនាសម្ព័ន្ធ":"Structure",av("st")],[K?"ទំនុកចិត្ត":"Confidence",av("co")]].map(([l,v])=>`<div class="stat">${l}<b>${v}/10</b><div class="bar ${v>=7?"gr":""}"><i style="width:${v*10}%"></i></div></div>`).join("")}</div>
 ${A.map((x,k)=>`<div class="box" style="margin-bottom:14px"><div class="sub">${K?"សំណួរទី ":"Question "}${k+1} · ${x.r.avg}/10</div><h3 style="margin:6px 0 8px">${K?set.q[x.q][0]:set.q[x.q][1]}</h3>
 ${x.au?`<audio controls src="${x.au.url}" style="width:100%;margin-bottom:8px"></audio>`:""}<div style="background:var(--l);padding:10px 12px;border-radius:8px;margin-bottom:10px;white-space:pre-wrap">${E(x.a)}</div>
 <div class="row"><div class="col"><b>${K?"ល្អ":"Went well"}</b><ul style="margin:6px 0 0 18px;line-height:1.9">${x.r.good.map(t=>`<li>${t}</li>`).join("")||"<li>-</li>"}</ul></div>
 <div class="col"><b>${K?"គួរកែលម្អ":"To improve"}</b><ul style="margin:6px 0 0 18px;line-height:1.9">${x.r.imp.map(t=>`<li>${t}</li>`).join("")||"<li>-</li>"}</ul></div></div></div>`).join("")}
 <div class="row" style="gap:10px;margin-top:10px"><button class="btn" onclick="tvIvStart('${s.t}')">${K?"សាកម្តងទៀត":"Try again"}</button><button class="btn2" onclick="P.ivs=null;go('iv',{})">${K?"ជ្រើសប្រភេទផ្សេង":"Choose another type"}</button></div>`};

/* ---------- CAREER MAP ---------- */
const LAD = __TV.LAD;;
VIEWS.set=()=>{const u=DB.user||{},t=P.t||"Profile";
 return head("SETTINGS","Settings","Manage your profile and notifications.")+`<div class="row"><div class="box" style="flex:0 0 220px;height:fit-content">${["Profile","Notifications","Account"].map(x=>`<div class="st ${x==t?"on":""}" onclick="go('set',{t:'${x}'})">${x}</div>`).join("")}</div><div class="box col">
 ${t=="Profile"?`<div class="row" style="align-items:center"><div class="av" style="width:64px;height:64px;font-size:24px">${nm()[0]}</div><button class="btn2 sm" onclick="tvPickPhoto()">Change photo</button><button class="btn2 sm" style="margin-left:6px" onclick="tvDelPhoto()">Remove</button></div>
 <div class="row"><div class="col"><label>Full name</label><input class="in" id="fn" value="${E(u.name)}"></div><div class="col"><label>University</label><input class="in" id="fu" value="${E(u.uni)}"></div></div>
 <div class="row"><div class="col"><label>Email</label><input class="in" id="fe" value="${E(u.email)}"></div><div class="col"><label>Field of study</label><input class="in" id="ff" value="${E(u.field)}"></div></div>
 <button class="btn" style="margin-top:20px" onclick="Object.assign(DB.user,{name:fn.value,uni:fu.value,email:fe.value,field:ff.value});save();render();toast('Changes saved')">Save changes</button>`
 :t=="Notifications"?[["dl","Deadline reminders"],["tips","Weekly career tips"]].map(([k,l])=>`<div class="chk" style="justify-content:space-between" onclick="DB.set.${k}=!DB.set.${k};save();render()"><span>${l}</span><span class="tag ${DB.set[k]?"tg":""}">${DB.set[k]?"On":"Off"}</span></div>`).join("")
 :`<p class="sub">Clear all demo data saved in this browser.</p><button class="btn2" style="margin-top:14px;color:var(--r)" onclick="if(confirm('Reset all demo data?')){localStorage.removeItem('tv');location.reload()}">Reset all data</button>
 <button class="btn2" style="margin:14px 0 0 10px" onclick="DB.user=null;save();go('')">Sign out</button>`}</div></div>`};

/* ---------- OPPORTUNITIES ---------- */
VIEWS.ov=()=>head("Opportunities · Overview","Opportunities picked for you","Internships, jobs and volunteering in one place.")+`<div class="g3">
 ${[[JOBS[0],"Internship","jobdet"],[JOBS[1],"Job","jobdet"],[{id:"",n:NGOS[0].n,co:NGOS[0].cause,loc:NGOS[0].hrs},"Volunteering","ngo"]].map(([o,ty,v])=>`<div class="box"><span class="tag ${ty=="Volunteering"?"tg":""}">${ty}</span><h3 style="margin:12px 0 4px">${o.n}</h3><p class="sub">${o.co} · ${o.loc}</p><button class="btn2 sm" style="margin-top:14px" onclick="go('${v}',{id:'${o.id}'})">View</button></div>`).join("")}</div>
 <div class="box" style="margin-top:20px"><h3>Closing soon</h3>${JOBS.slice().sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,3).map(j=>`<div class="chk" style="justify-content:space-between" onclick="go('jobdet',{id:'${j.id}'})"><span>${j.n} · ${j.co}</span><span class="tag ${dd(j.due)<=31?"tr":""}">${fd(j.due)}</span></div>`).join("")}
 <button class="btn2" style="margin-top:12px" onclick="go('jobs')">See all</button></div>`;
VIEWS.jobs=()=>{const q=(P.q||"").toLowerCase(),f=P.f||"",l=P.l||"";const L=JOBS.filter(j=>(j.n+j.co).toLowerCase().includes(q)&&(!f||j.f==f)&&(!l||j.loc==l));
 return head("Opportunities · Careers","Internships & Jobs","Find roles that match your skills.")+`<div class="row" style="gap:10px;margin-bottom:16px">
 <input class="in col" id="sq" placeholder="Search roles" value="${E(P.q||"")}" oninput="P.q=this.value;render();const s=document.getElementById('sq');s.focus();s.setSelectionRange(99,99)">
 <select class="in" style="width:150px" onchange="P.f=this.value;render()"><option value="">All fields</option>${[...new Set(JOBS.map(j=>j.f))].map(x=>`<option ${f==x?"selected":""}>${x}</option>`).join("")}</select>
 <select class="in" style="width:150px" onchange="P.l=this.value;render()"><option value="">Any location</option>${[...new Set(JOBS.map(j=>j.loc))].map(x=>`<option ${l==x?"selected":""}>${x}</option>`).join("")}</select></div>
 ${L.map(j=>`<div class="item"><div><h4>${j.n}</h4><div class="sub">${j.co} · ${j.loc} · ${j.paid}</div><div style="margin-top:8px"><span class="tag">${j.ty}</span> <span class="tag ${dd(j.due)<=31?"tr":""}">Due ${fd(j.due)}</span>${DB.apps.includes(j.id)?' <span class="tag tg">Applied</span>':""}</div></div><button class="btn sm" onclick="go('jobdet',{id:'${j.id}'})">Apply</button></div>`).join("")||`<div class="empty">No roles found.</div>`}`};
VIEWS.jobdet=()=>{const j=JOBS.find(x=>x.id==P.id)||JOBS[0],ap=DB.apps.includes(j.id);
 return `<button class="btn2 sm" onclick="go('jobs')">← All roles</button>`+head("Opportunities · Careers · Step 2",`${j.n} at ${j.co}`,"Everything you need before you apply.")+`<div class="row" style="margin-bottom:16px"><span class="tag">${j.ty}</span><span class="tag ${dd(j.due)<=31?"tr":""}">Due ${fd(j.due)}</span></div>
 <div class="c2"><div class="box"><h3>About the role</h3><p style="margin:8px 0 20px">${j.about}</p><h3>Requirements</h3><ul style="margin:8px 0 0 18px;line-height:2">${j.req.map(r=>`<li>${r}</li>`).join("")}</ul></div>
 <div class="box" style="height:fit-content"><h3>Ready to apply?</h3><p class="sub" style="margin:8px 0 16px">${j.loc} · ${j.paid}</p>
 <button class="btn" style="width:100%" ${ap?"disabled style='width:100%;opacity:.6'":""} onclick="DB.apps.push('${j.id}');save();toast('Application sent (demo)');render()">${ap?"Applied ✓":"Apply now"}</button>
 <button class="btn2" style="width:100%;margin-top:10px" onclick="DB.sp='uni';go('cv')">${DB.cv.name?"Edit my CV":"Build my CV first"}</button></div></div>`};
VIEWS.ngo=()=>head("NGO & Volunteering · Community","NGO & Volunteering","Give your time, build skills, grow your impact.")+`<div class="c2"><div>
 ${NGOS.map(n=>`<div class="item"><div><span class="tag tg">${n.cause}</span><h4 style="margin-top:8px">${n.n}</h4><div class="sub">${n.what} · ${n.hrs}</div></div>${DB.ngo.includes(n.id)?'<span class="tag tg">Joined ✓</span>':`<button class="btn sm" onclick="DB.ngo.push('${n.id}');save();go('ngosent',{id:'${n.id}'})">Join</button>`}</div>`).join("")}</div>
 <div class="box" style="height:fit-content"><h3>Your volunteering hours</h3><div class="score" style="margin-top:10px">${DB.hrs}</div><div class="bar gr"><i style="width:${Math.min(100,DB.hrs/20*100)}%"></i></div><p class="sub">${DB.hrs>=20?"Milestone reached: 20 hours":`${20-DB.hrs} hrs to your next achievement`}</p>
 <button class="btn2" style="width:100%;margin-top:14px" ${DB.ngo.length?"":"disabled style='width:100%;margin-top:14px;opacity:.5'"} onclick="DB.hrs+=2;save();render();toast('2 hours logged')">Log 2 hours</button></div></div>`;
VIEWS.ngosent=()=>{const n=NGOS.find(x=>x.id==P.id);return head("NGO & Volunteering · Step 2","Application sent","Here is what happens next.")+`<div class="box" style="max-width:640px"><span class="tag tg">Sent ✓</span><h3 style="margin:14px 0 10px">What happens next</h3>
 <ol style="margin-left:18px;line-height:2.1"><li>${n.n} reviews your application</li><li>You get a reply by email</li><li>Start volunteering and log your hours</li></ol>
 <div class="row" style="gap:10px;margin-top:18px"><button class="btn2" onclick="go('ov')">Back to opportunities</button><button class="btn" onclick="go('ngo')">View my hours</button></div></div>`};

/* ---------- ROADMAPS (PathWise, now inside Trey Visai) ---------- */
let RM={stg:0,flt:"All",open:null};
VIEWS.rmlist=()=>head("Learning · Roadmaps","Learning Roadmaps","Step-by-step skill paths linked to your career goal.")+`<div class="g3">${Object.entries(R).map(([k,r])=>{const p=pct(k),mine=myRm()==k;return `<div class="box" style="cursor:pointer;${mine?"border:2px solid var(--p)":""}" onclick="go('rm',{id:'${k}'})">
 <div class="row" style="justify-content:space-between"><span class="tag">${r.cat}</span>${mine?'<span class="tag tg">Your goal</span>':""}</div><h3 style="margin:14px 0 4px">${r.name}</h3><div class="sub">${r.stages.length} stages · ${tot(k)} topics</div>
 <div class="bar gr"><i style="width:${p}%"></i></div><div class="row" style="justify-content:space-between"><span class="sub">${p?p+"% complete":"Not started"}</span><b style="color:var(--p)">${p?"Continue":"Start"} →</b></div></div>`}).join("")}</div>`;
VIEWS.rm=()=>{const id=P.id;if(!id||!R[id])return VIEWS.rmlist();if(P._id!==id){P._id=id;RM.stg=firstOpen(id);RM.flt="All"}
 const r=R[id],s=r.stages[RM.stg],nowI=s.t.findIndex((_,i)=>!done(id,RM.stg,i)),c=cnt(id),n=tot(id);
 const items=s.t.map((t,i)=>({t,i,d:done(id,RM.stg,i)})).filter(o=>RM.flt=="All"||(RM.flt=="Done"?o.d:!o.d));
 const goalC=Object.entries(CAREERS).find(([k,v])=>v.rm==id);
 return `<div class="layout"><aside><h2>${r.name}</h2><div class="sub" style="padding:4px 14px">${c} / ${n} topics done</div><div class="bar gr" style="margin:10px 14px 18px"><i style="width:${c/n*100}%"></i></div>
 ${r.stages.map((x,si)=>{const d=stDone(id,si),now=si==firstOpen(id)&&!d;return `<div class="st ${si==RM.stg?"on":""}" onclick="RM.stg=${si};RM.flt='All';render()"><span class="dot ${d?"d":now?"n":""}">${d?"✓":""}</span>${si+1}. ${x.n}</div>`}).join("")}
 <div style="padding:18px 14px"><button class="btn2" style="width:100%" onclick="go('rm')">← All roadmaps</button></div></aside>
 <main>${goalC?`<div class="box" style="background:var(--l);border:none;margin-bottom:22px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span>This roadmap leads to <b>${goalC[1].n}</b></span></div>`:""}
 <div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="kick">Stage ${RM.stg+1} of ${r.stages.length}</div><h1>${s.n}</h1><div class="sub">Estimated ${s.w} · ${s.t.filter((_,i)=>done(id,RM.stg,i)).length}/${s.t.length} done</div></div>
 <div class="row" style="gap:8px">${["All","To do","Done"].map(f=>`<button class="chip ${f==RM.flt?"on":""}" onclick="RM.flt='${f}';render()">${f}</button>`).join("")}</div></div>
 <div class="rt">${items.map(o=>`<div class="tp ${o.d?"done":o.i==nowI?"now":""}" onclick="openP(${o.i})"><span class="c">${o.d?"✓":""}</span><div><h4>${o.t.n}</h4><div class="sub">3 resources · ~2 hrs${o.i==nowI?" · <b style='color:var(--p)'>Up next</b>":""}</div></div><span class="tag ${o.t.opt?"ta":"tg"}">${o.t.opt?"Optional":"Required"}</span></div>`).join("")||`<div class="sub">Nothing here.</div>`}</div></main></div>`};
function openP(i){RM.open=i;const id=P.id,t=R[id].stages[RM.stg].t[i],d=done(id,RM.stg,i),q=encodeURIComponent(t.n);
 document.getElementById("pn").innerHTML=`<button class="x" onclick="closeP()">×</button><div class="kick">Stage ${RM.stg+1} · ${R[id].stages[RM.stg].n}</div><h1>${t.n}</h1><span class="tag ${t.opt?"ta":"tg"}">${t.opt?"Optional":"Required"}</span>
 <h3 style="margin:26px 0 10px">What you will learn</h3><ul><li>Core concepts of ${t.n.toLowerCase()}</li><li>Common patterns and mistakes</li><li>Apply it in a small project</li></ul><h3 style="margin:26px 0 10px">Resources</h3>
 <a class="rs" target="_blank" href="https://www.google.com/search?q=${q}+guide"><div><b>Read: ${t.n} guide</b><div class="sub">Article</div></div>↗</a>
 <a class="rs" target="_blank" href="https://www.youtube.com/results?search_query=${q}+tutorial"><div><b>Watch: ${t.n} tutorial</b><div class="sub">Video</div></div>↗</a>
 <a class="rs" target="_blank" href="https://www.google.com/search?q=${q}+practice+project"><div><b>Build: practice project</b><div class="sub">Project</div></div>↗</a>
 <div class="row" style="gap:12px;margin-top:30px"><button class="${d?"btn2":"btn"} col" onclick="togT2()">${d?"Mark as not done":"Mark as complete"}</button><button class="btn2 col" onclick="nextT()">Next topic →</button></div>`;
 pn.classList.add("on");ov.classList.add("on")}
function closeP(){pn.classList.remove("on");ov.classList.remove("on")}
function togT(){const k=`${P.id}:${RM.stg}-${RM.open}`;DB.prog[k]?delete DB.prog[k]:DB.prog[k]=1;save();render();
 if(DB.prog[k]){toast(stDone(P.id,RM.stg)?"Stage complete!":"Topic completed");nextT()}else openP(RM.open)}
function nextT(){const s=R[P.id].stages;if(RM.open<s[RM.stg].t.length-1)openP(RM.open+1);else if(RM.stg<s.length-1){RM.stg++;render();openP(0)}else{closeP();toast("You finished this roadmap!")}}


/* ---------- BOOKSHELF ---------- */
Object.assign(R,{
ml:{name:"Machine Learning",cat:"Data & AI",stages:[{n:"Foundations",w:"3 weeks",t:[T("Calculus refresh"),T("Optimization")]},{n:"Deep Learning",w:"6 weeks",t:[T("Neural networks"),T("CNNs"),T("Transformers"),T("Reinforcement learning",1)]}]},
dv:{name:"DevOps Engineer",cat:"Development",stages:[{n:"Linux & Networking",w:"2 weeks",t:[T("Shell basics"),T("Networking"),T("SSH")]},{n:"Containers",w:"3 weeks",t:[T("Docker"),T("Kubernetes"),T("Helm",1)]},{n:"Automation",w:"3 weeks",t:[T("CI/CD"),T("Terraform"),T("Monitoring")]}]},
cy:{name:"Cyber Security",cat:"Development",stages:[{n:"Basics",w:"2 weeks",t:[T("Security principles"),T("Networking for security")]},{n:"Defense",w:"4 weeks",t:[T("Firewalls"),T("Cryptography"),T("Incident response"),T("Ethical hacking",1)]}]},
ie:{name:"IELTS & Study Abroad",cat:"Career",stages:[{n:"English Skills",w:"6 weeks",t:[T("Reading"),T("Writing task 1 & 2"),T("Listening"),T("Speaking")]},{n:"Applications",w:"4 weeks",t:[T("Personal statement"),T("Recommendation letters"),T("Visa basics",1)]}]}});
const BK = __TV.BK;;
VIEWS.rmlist=()=>{const ks=Object.keys(R),mine=myRm();
 return head("Learning · Roadmaps","Roadmap Library","Browse every learning path. Pull a book off the shelf to see what's inside.")+
 `<div class="shelfbar"><span class="sub">${ks.length} roadmaps${mine?` · Your goal: <b style="color:var(--p)">${R[mine].name}</b>`:""}</span>
 <div class="keys">Drag or scroll ·&nbsp;<kbd>←</kbd><kbd>→</kbd> browse · <kbd>Enter</kbd> open · <kbd>Esc</kbd> back to shelf</div></div>
 <div class="shelfw"><div class="shelf" id="shelf">${ks.map((k,i)=>{const r=R[k],[c,d]=BK[k]||["#133C7C",""],p=pct(k),hgt=Math.min(440,300+tot(k)*5),
 dn=r.stages.map((_,si)=>stDone(k,si));
 return `<div class="bk" data-k="${k}" style="--c:${c};--h:${hgt}px;--p:${p}%"><div class="spine" onclick="openBook('${k}')" title="${r.name}"><span class="sn">${String(i+1).padStart(2,"0")}</span><span class="stt">${r.name}</span><span class="pc">${p}%</span><span class="fill"></span></div>
 <div class="ex"><div class="exi"><div class="cover"><div class="ck">TREY VISAI · ${r.cat.toUpperCase()}</div><h3>${r.name}</h3><div class="ln">${r.stages.map((_,si)=>`<i class="${dn[si]?"d":""}" style="width:${55+((si*37)%45)}%"></i>`).join("")}</div></div>
 <div class="info"><div class="kick">${mine==k?"Your goal · ":""}${r.cat}</div><h2>${r.name}</h2><p>${d}</p>
 <div class="meta"><div>Stages<b>${r.stages.length}</b></div><div>Topics<b>${tot(k)}</b></div><div>Done<b>${p}%</b></div></div>
 <div class="sl">${r.stages.map((s,si)=>`<span class="${dn[si]?"d":""}">${s.n}</span>`).join("")}</div>
 <div class="row" style="gap:10px"><button class="btn" onclick="go('rm',{id:'${k}'})">${p?"Continue reading":"Open roadmap"} →</button>
 <button class="btn2 sm" onclick="stepBook(-1)">← Prev</button><button class="btn2 sm" onclick="stepBook(1)">Next →</button></div></div></div></div></div>`}).join("")}</div><div class="plank"></div></div>`};
let OPENB=null;
function openBook(k){const same=OPENB==k;OPENB=same?null:k;document.querySelectorAll(".bk").forEach(b=>b.classList.toggle("open",b.dataset.k==OPENB));
 if(OPENB){const b=document.querySelector(`.bk[data-k="${k}"]`),s=document.getElementById("shelf");setTimeout(()=>s.scrollTo({left:b.offsetLeft-80,behavior:"smooth"}),120)}}
function stepBook(d){const ks=Object.keys(R),i=OPENB?ks.indexOf(OPENB):(d>0?-1:ks.length);const n=ks[(i+d+ks.length)%ks.length];OPENB=null;openBook(n)}
function initShelf(){const s=document.getElementById("shelf");if(!s||s._i)return;s._i=1;OPENB=null;let x0,l0,down=0,moved=0;
 s.addEventListener("pointerdown",e=>{down=1;moved=0;x0=e.clientX;l0=s.scrollLeft});
 s.addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-x0;if(Math.abs(dx)>5){moved=1;s.classList.add("drag")}if(moved)s.scrollLeft=l0-dx});
 const up=()=>{down=0;setTimeout(()=>s.classList.remove("drag"),0)};s.addEventListener("pointerup",up);s.addEventListener("pointerleave",up);
 s.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){s.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
 const m=myRm();if(m)setTimeout(()=>openBook(m),450)}
document.addEventListener("keydown",e=>{if(!document.getElementById("shelf"))return;
 if(e.key=="ArrowRight"){e.preventDefault();stepBook(1)}else if(e.key=="ArrowLeft"){e.preventDefault();stepBook(-1)}
 else if(e.key=="Enter"&&OPENB)go("rm",{id:OPENB});else if(e.key=="Escape"&&OPENB)openBook(OPENB)});
new MutationObserver(()=>initShelf()).observe(document.getElementById("app"),{childList:true});


/* ---------- JOURNEY ROADMAP ---------- */
DB.streak=DB.streak||{last:"",n:0};
const xpOf=(id)=>R[id].stages.reduce((a,s,si)=>a+s.t.reduce((b,t,i)=>b+(done(id,si,i)?(t.opt?5:10):0),0),0);
const allXP=()=>Object.keys(R).reduce((a,k)=>a+xpOf(k),0);
const lvl=x=>Math.floor(x/50)+1;
function mapSVG(id){const st=R[id].stages,n=st.length,fo=firstOpen(id),all=st.every((_,i)=>stDone(id,i)),k=all?n-1:fo;
 return `<div class="trk" style="--n:${n}"><span class="done-line" data-w="calc((100% - 100%/${n}) * ${n>1?k/(n-1):0})"></span>${st.map((s,i)=>{const d=stDone(id,i),c=i==fo&&!d,sp=stPct(id,i);
 return `<div class="stn ${d?"d":""} ${c?"cur":""} ${i==RM.stg?"s":""}" onclick="RM.stg=${i};RM.flt='All';render()"><div class="dotn">${d?"✓":i+1}</div>
 <div class="card3"><b>${s.n}</b><div class="sub">${s.w}</div><div class="bar gr"><i style="width:${sp}%"></i></div><div class="sub">${sp}% done</div>${i==RM.stg?'<span class="vw">Viewing</span>':""}</div></div>`}).join("")}</div>`}
VIEWS.rm=()=>{const id=P.id;if(!id||!R[id])return VIEWS.rmlist();if(P._id!==id){P._id=id;RM.stg=firstOpen(id);RM.flt="All"}
 const r=R[id],s=r.stages[RM.stg],c=cnt(id),n=tot(id),p=Math.round(c/n*100),col=(typeof BK!="undefined"&&BK[id]?BK[id][0]:"#1669DF");
 const nowI=s.t.findIndex((_,i)=>!done(id,RM.stg,i)),X=allXP(),lv=lvl(X),xin=X%50;
 const fo=firstOpen(id),fi=r.stages[fo].t.findIndex((_,i)=>!done(id,fo,i)),nx=fi>=0?r.stages[fo].t[fi].n:null;
 const items=s.t.map((t,i)=>({t,i,d:done(id,RM.stg,i)})).filter(o=>RM.flt=="All"||(RM.flt=="Done"?o.d:!o.d));
 const goalC=Object.entries(CAREERS).find(([k,v])=>v.rm==id),C=2*Math.PI*58;
 const sd=r.stages.filter((_,i)=>stDone(id,i)).length;
 const B=[["1","First step",c>=1],["5","5 topics",c>=5],["I","1st chapter",sd>=1],["50","Halfway",p>=50],[DB.streak.n,"Day streak",DB.streak.n>=2],["100","Finished",p==100]];
 return `<div class="jw"><button class="btn2 sm" onclick="go('rm')" style="margin-bottom:16px">← Back to shelf</button>
 <div class="hero" style="--c:${col}"><div class="ring"><svg viewBox="0 0 132 132"><circle class="bgc" cx="66" cy="66" r="58"/><circle class="fg" cx="66" cy="66" r="58" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-o="${C*(1-p/100)}"/></svg><div><span>${p}%<small>COMPLETE</small></span></div></div>
 <div style="position:relative"><div class="kick">${goalC?"Path to "+goalC[1].n:r.cat} · Chapter ${fo+1} of ${r.stages.length}</div><h1>${r.name}</h1><div class="sub">${c} of ${n} topics done · ${sd} chapters cleared</div>
 <div class="nextup">${nx?`<button class="btn" onclick="RM.stg=${fo};render();openP(${fi})">Continue: ${nx}</button>`:`<span class="tag tg">Roadmap complete</span>`}</div></div>
 <div class="hs"><div>Level<b>${lv}</b></div><div>Total XP<b>${X}</b></div><div>Streak<b>${DB.streak.n}d</b></div><div class="xpb"><i style="width:${xin*2}%"></i></div><span style="grid-column:1/-1;font-size:11px;color:#C7D7F2">${50-xin} XP to level ${lv+1}</span></div></div>
 <div class="mapbox">${mapSVG(id)}</div>
 <div class="sgrid"><div><div class="row" style="justify-content:space-between"><div><div class="kick">Chapter ${RM.stg+1}</div><h2>${s.n}</h2><div class="sub">Estimated ${s.w} · ${s.t.filter((_,i)=>done(id,RM.stg,i)).length}/${s.t.length} done</div></div>
 <div class="row" style="gap:8px">${["All","To do","Done"].map(f=>`<button class="chip ${f==RM.flt?"on":""}" onclick="RM.flt='${f}';render()">${f}</button>`).join("")}</div></div>
 <div class="rt">${items.map(o=>`<div class="tp ${o.d?"done":o.i==nowI?"now":""}" onclick="openP(${o.i})"><span class="c">${o.d?"✓":""}</span><div><h4>${o.t.n}<span class="xp">${o.d?"":"+"+(o.t.opt?5:10)+" XP"}</span></h4><div class="sub">3 resources · ~2 hrs${o.i==nowI?" · <b style='color:var(--p)'>Up next</b>":""}</div></div><span class="tag ${o.t.opt?"ta":"tg"}">${o.t.opt?"Optional":"Required"}</span></div>`).join("")||`<div class="empty">Nothing here.</div>`}</div></div>
 <div class="side"><div class="box"><h3>Achievements</h3><div class="badges">${B.map(([i,l,on])=>`<div class="bdg ${on?"on":""}"><span><b>${i}</b>${l}</span></div>`).join("")}</div></div>
 <div class="box"><h3>Chapter progress</h3>${r.stages.map((x,si)=>`<div style="margin-top:10px;cursor:pointer" onclick="RM.stg=${si};render()"><div class="row" style="justify-content:space-between;font-size:13px"><span style="${si==RM.stg?"font-weight:700;color:var(--p)":""}">${si+1}. ${x.n}</span><b>${stPct(id,si)}%</b></div><div class="bar gr" style="margin:6px 0"><i style="width:${stPct(id,si)}%"></i></div></div>`).join("")}</div></div></div></div>`};
function confetti(nn=70){const cs=["#1669DF","#0E9F6E","#F59E0B","#EF4444","#7C3AED","#7CF3C2"];for(let i=0;i<nn;i++){const e=document.createElement("i");e.className="cf";
 e.style.cssText=`left:${Math.random()*100}vw;background:${cs[i%cs.length]};--x:${(Math.random()-.5)*300}px;--r:${Math.random()*900}deg;--d:${1.6+Math.random()*1.4}s;animation-delay:${Math.random()*.3}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),3500)}}
function xpFly(t){const b=document.querySelector(".pn .btn")||document.body,r=b.getBoundingClientRect(),e=document.createElement("div");e.className="xpfly";e.textContent=t;e.style.left=r.left+r.width/2-30+"px";e.style.top=r.top-10+"px";document.body.appendChild(e);setTimeout(()=>e.remove(),1200)}
function togT2(){const id=P.id,k=`${id}:${RM.stg}-${RM.open}`,t=R[id].stages[RM.stg].t[RM.open],was=!!DB.prog[k],lv0=lvl(allXP());
 if(was){delete DB.prog[k];save();render();openP(RM.open);return}
 DB.prog[k]=1;const td=new Date().toDateString(),yd=new Date(Date.now()-864e5).toDateString();
 if(DB.streak.last!=td){DB.streak.n=DB.streak.last==yd?DB.streak.n+1:1;DB.streak.last=td}save();
 xpFly("+"+(t.opt?5:10)+" XP");const lv1=lvl(allXP()),sc=stDone(id,RM.stg),fin=pct(id)==100;render();
 if(sc){closeP();confetti(fin?70:40);celebrate(fin?"Roadmap complete!":"Chapter cleared!",fin?"You finished "+R[id].name+".":"\""+R[id].stages[RM.stg].n+"\" is done. On to the next chapter.",fin?"100%":"Chapter "+(RM.stg+1))}
 else{if(lv1>lv0){confetti(24);toast("Level up! You are now level "+lv1)}else toast("Topic completed");nextT()}}
function celebrate(t,s,big){const d=document.createElement("div");d.className="celeb";d.innerHTML=`<div><div class="big">${big}</div><h2 style="margin:14px 0 6px">${t}</h2><p class="sub">${s}</p><button class="btn" style="margin-top:22px;width:100%">Continue</button></div>`;
 d.onclick=e=>{if(e.target==d||e.target.tagName=="BUTTON"){d.remove();const st=R[P.id].stages;if(RM.stg<st.length-1&&stDone(P.id,RM.stg)){RM.stg++;render()}}};document.body.appendChild(d)}
new MutationObserver(()=>{const g=document.querySelector(".ring .fg");const dl=document.querySelector('.done-line');if(dl&&!dl._a){dl._a=1;requestAnimationFrame(()=>requestAnimationFrame(()=>dl.style.width=dl.dataset.w))}if(g&&!g._a){g._a=1;requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.strokeDashoffset=g.dataset.o))}}).observe(document.getElementById("app"),{childList:true});


/* ---------- AUTH ---------- */
VIEWS.auth=()=>{const up=P.up,role=P.role||"hs";
 return `<div class="auth"><div class="al"><div class="logo"><img class="tvlogo" src="images/logo.png" alt="" onerror="this.remove()">Trey Visai</div><h1>Find your path.<br>Grow your future.</h1><p>One place for high school, university and opportunities.</p><div class="stack3d"><div style="--z:0px;--dl:0s;top:70px;background:#0B2A5B">Opportunities</div><div style="--z:40px;--dl:.4s;top:35px;background:#1E4F99">University</div><div style="--z:80px;--dl:.8s;top:0;background:#2F6AC0">High School</div></div>
 <div class="kick" style="color:#9EC2FF;margin-top:36px">Four spaces, one account</div><div style="margin-top:10px">${["High School","University","Opportunities","NGO & Volunteering"].map(x=>`<span class="tag">${x}</span>`).join("")}</div></div>
 <div class="ar"><div class="af"><h1>${up?"Create account":"Sign in"}</h1><p class="sub">${up?"Join to find your path.":"Welcome back. Continue your journey."}</p>
 <label>I am a</label><div class="role">${[["hs","High School student"],["uni","University student"]].map(([k,l])=>`<button class="${role==k?"on":""}" onclick="P.role='${k}';P.nm=document.getElementById('an')?.value;P.em=document.getElementById('ae').value;render()">${l}</button>`).join("")}</div>
 ${up?`<label>Full name</label><input class="in" id="an" placeholder="Your name" value="${E(P.nm||"")}">`:""}<label>Email</label><input class="in" id="ae" placeholder="name@email.com" value="${E(P.em||"")}">
 <label>Password ${up?'<span class="sub">8+ characters</span>':'<a class="sub" style="float:right;cursor:pointer" onclick="tvForgot()">Forgot password?</a>'}</label><input class="in" id="apw" type="password" placeholder="${up?"Create a password":"Enter your password"}">
 <button class="btn" style="width:100%;margin-top:22px" onclick="login()">${up?"Create account":"Sign in"}</button>
 
 <p class="sub" style="text-align:center;margin-top:20px">${up?"Already have an account?":"New to Trey Visai?"} <a style="color:var(--p);cursor:pointer;font-weight:600" onclick="go('auth',{up:${!up},role:'${role}'})">${up?"Sign in":"Create an account"}</a></p>
 <p class="sub" style="text-align:center;margin-top:10px;font-size:12px">Your account is stored securely.</p></div></div></div>`};
function login(g){const an=document.getElementById("an"),em=document.getElementById('ae').value.trim()||(g?"student@gmail.com":"");
 if(!g&&!/^\S+@\S+\.\S+$/.test(em))return toast("Enter a valid email");if(!g&&P.up&&document.getElementById('apw').value.length<8)return toast("Password needs 8+ characters");
 const name=(an&&an.value.trim())||em.split("@")[0].replace(/[._]/g," ").replace(/\b\w/g,c=>c.toUpperCase());
 DB.user={name,email:em,uni:"",field:""};DB.sp=P.role||"hs";save();go(HOME[DB.sp]);toast(`Welcome, ${name.split(" ")[0]}!`)}


/* ---------- AUTH v2 ---------- */
const G_ICON = __TV.G_ICON;;
VIEWS.auth=()=>{const up=!!P.up,role=P.role||"hs",K=tvKM(),L=(en,km)=>K?km:en;
 return `<div class="au"><section class="aul"><div class="lg"><img class="tvlogo" src="images/logo.png" alt="" onerror="this.remove()"><i class="tvT">T</i>Trey Visai</div>
 <h1>${L("Find your path.<br>Grow your future.","ស្វែងរកផ្លូវរបស់អ្នក។<br>អភិវឌ្ឍអនាគតរបស់អ្នក។")}</h1><p class="lead">${L("Career discovery, universities, scholarships and real opportunities, organised into one clear plan.","ស្វែងរកអាជីព សាកលវិទ្យាល័យ អាហារូបករណ៍ និងឱកាសពិត រៀបចំជាផែនការច្បាស់លាស់មួយ។")}</p>
 <div class="pv"><div class="pvc"><div class="top"><b>${L("Your plan","ផែនការរបស់អ្នក")}</b><span>${L("This week","សប្តាហ៍នេះ")}</span></div>
 <div class="pvg"><div>${L("Career match","ភាពត្រូវគ្នានៃអាជីព")}<b>82%</b></div><div>${L("Saved unis","សាកលវិទ្យាល័យបានរក្សាទុក")}<b>3</b></div><div>${L("Deadlines","ថ្ងៃផុតកំណត់")}<b>2</b></div></div>
 <div class="pvr"><i style="background:#0F7B55"></i><span>${L("Path Finder quiz","តេស្តស្វែងរកផ្លូវ")}</span><em>${L("Done","រួចរាល់")}</em></div>
 <div class="pvr"><i style="background:#F59E0B"></i><span>${L("Frontend roadmap · CSS","ផែនទីសិក្សា Frontend · CSS")}</span><em>${L("In progress","កំពុងដំណើរការ")}</em></div>
 <div class="pvbar"><s></s></div>
 <div class="pvr"><i style="background:#B42318"></i><span>${L("Future Leaders Scholarship","អាហារូបករណ៍អ្នកដឹកនាំអនាគត")}</span><em>${L("Due in 12 days","ផុតកំណត់ក្នុង ១២ ថ្ងៃ")}</em></div></div></div>
 <div class="qt"><div><b>4</b>${L("spaces, one account","ផ្នែក គណនីតែមួយ")}</div><div><b>9</b>${L("learning roadmaps","ផែនទីសិក្សា")}</div><div><b>${L("Free","ឥតគិតថ្លៃ")}</b>${L("for students","សម្រាប់សិស្ស")}</div></div></section>
 <section class="aur"><div class="tp2">${up?L("Already have an account?","មានគណនីរួចហើយ?"):L("New to Trey Visai?","ថ្មីនៅ Trey Visai?")}<a onclick="go('auth',{up:${!up},role:'${role}'})">${up?L("Sign in","ចូលគណនី"):L("Create account","បង្កើតគណនី")}</a></div>
 <div class="fm"><h1>${up?L("Create your account","បង្កើតគណនី"):L("Welcome back","សូមស្វាគមន៍មកវិញ")}</h1><p class="sub">${up?L("It takes less than a minute.","ចំណាយពេលតិចជាងមួយនាទី។"):L("Sign in to continue your journey.","ចូលគណនី ដើម្បីបន្តដំណើររបស់អ្នក។")}</p>
 <label style="margin-top:0">${L("I am a","ខ្ញុំជា")}</label><div class="seg">${[["hs",L("High school student","សិស្សវិទ្យាល័យ")],["uni",L("University student","និស្សិតសាកលវិទ្យាល័យ")]].map(([k,l])=>`<button class="${role==k?"on":""}" onclick="P.role='${k}';P.nm=document.getElementById('an')?.value;P.em=document.getElementById('ae').value;render()">${l}</button>`).join("")}</div>
 ${up?`<label>${L("Full name","ឈ្មោះពេញ")}</label><input class="in" id="an" autocomplete="name" placeholder="Sokha Chan" value="${E(P.nm||"")}">`:""}
 <label>${L("Email","អ៊ីមែល")}</label><input class="in" id="ae" type="email" autocomplete="email" placeholder="name@email.com" value="${E(P.em||"")}">
 <label>${L("Password","ពាក្យសម្ងាត់")} ${up?`<span class="sub" style="font-weight:400">${L("At least 8 characters","យ៉ាងតិច ៨ តួអក្សរ")}</span>`:`<a class="lnk" style="font-size:13px" onclick="tvForgot()">${L("Forgot password?","ភ្លេចពាក្យសម្ងាត់?")}</a>`}</label>
 <div class="pw"><input class="in" id="apw" type="password" autocomplete="${up?"new-password":"current-password"}" placeholder="${up?L("Create a password","បង្កើតពាក្យសម្ងាត់"):L("Enter your password","បញ្ចូលពាក្យសម្ងាត់")}" onkeydown="if(event.key=='Enter')login()"><button type="button" onclick="const i=apw;i.type=i.type=='password'?'text':'password';this.textContent=i.type=='password'?'${L("Show","បង្ហាញ")}':'${L("Hide","លាក់")}'">${L("Show","បង្ហាញ")}</button></div>
 ${up?"":`<label class="rm"><input type="checkbox" checked> ${L("Keep me signed in","រក្សាការចូលគណនី")}</label>`}
 <button class="btn" onclick="login()">${up?L("Create account","បង្កើតគណនី"):L("Sign in","ចូលគណនី")}</button>
 <p class="legal">${L("By continuing you agree to the Terms and Privacy Policy.","ដោយបន្ត អ្នកយល់ព្រមនឹងលក្ខខណ្ឌ និងគោលការណ៍ឯកជនភាព។")}<br>${L("Your account is stored securely.","គណនីរបស់អ្នកត្រូវបានរក្សាទុកដោយសុវត្ថិភាព។")}</p></div></section></div>`};

/* ---------- RENDER ---------- */
function render(){const a=document.getElementById("app");a.classList.toggle('anim',!!ANIM);ANIM=0;
 if(!DB.user||V=="auth"||!V){if(DB.user&&!V){V=HOME[DB.sp]}else{V="auth";a.innerHTML=VIEWS.auth();return}}
 const act={pfres:"pf",unidet:"unis",schdet:"schs",simcmp:"sim",cvdone:"cv",ivres:"iv",jobdet:"jobs",ngosent:"ngo",rmlist:"rm"}[V]||V;
 if(act!="set"&&!NAV[DB.sp].some(x=>x[0]==act)){const sp=Object.keys(NAV).find(k=>NAV[k].some(x=>x[0]==act));if(sp){DB.sp=sp;save()}}
 const K=typeof tvKM=="function"&&tvKM();
 a.innerHTML=`<nav><span class="logo" onclick="go(HOME[DB.sp])"><img class="tvlogo" src="images/logo.png" alt="" onerror="this.remove()">Trey Visai</span><div class="nv-links">${NAV[DB.sp].map(([v,l])=>`<span class="nv ${act==v?"on":""}" onclick="go('${v}')">${l}</span>`).join("")}</div>
 <div class="nr"><div class="tv-mode" role="group" aria-label="${K?"ជ្រើសរើសផ្នែក":"Choose section"}">${Object.entries(SPN).map(([k,l])=>`<button type="button" class="tv-mode-option ${DB.sp===k?"on":""}" aria-pressed="${DB.sp===k}" onclick="DB.sp='${k}';save();go(HOME['${k}'])">${K&&__TV.KM[l]?__TV.KM[l]:l}</button>`).join("")}</div><div class="av" title="Settings" onclick="go('set')">${nm()[0]}</div></div></nav>
 ${V=="rm"&&P.id?`<div>${VIEWS.rm()}</div>`:`<div class="wrap">${VIEWS[V]()}</div>`}<footer class="ftr"><div><span><b>Trey Visai</b><span>${K?"ស្វែងរកផ្លូវរបស់អ្នក។ កសាងអនាគតរបស់អ្នក។":"Find your path. Grow your future."}</span></span><span class="ftr-links"><a onclick="toast(tvKM()?'ទំព័រសាកល្បង':'Demo page')">${K?"អំពីយើង":"About"}</a><a onclick="toast(tvKM()?'ទំព័រសាកល្បង':'Demo page')">${K?"ឯកជនភាព":"Privacy"}</a><a onclick="toast(tvKM()?'ទំព័រសាកល្បង':'Demo page')">${K?"ជំនួយ":"Help"}</a><span class="ftr-copy">© 2026 Trey Visai</span></span></div></footer>`;document.title=(document.querySelector('.hd h1,.hero h1')?.textContent||'Home')+' · Trey Visai'}
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeP()});
V=DB.user?HOME[DB.sp]:"auth";render();

/* ---------- NEW ROADMAP (16 majors, sub-checkboxes) ---------- */
const RMHTML = window.__RMHTML;;
VIEWS.rm=()=>{setTimeout(()=>{const f=document.getElementById("rmf");if(!f||f.dataset.ok)return;f.dataset.ok=1;
 f.onload=()=>{try{const b=f.contentDocument.documentElement;const fit=()=>f.style.height=(b.scrollHeight+20)+"px";fit();new ResizeObserver(fit).observe(f.contentDocument.body)}catch(e){f.style.height="2400px"}};
 f.srcdoc=RMHTML},0);
 return `<iframe id="rmf" title="Roadmaps" style="width:100%;height:900px;border:0;display:block;background:transparent"></iframe>`};
window.VIEWS = VIEWS;
