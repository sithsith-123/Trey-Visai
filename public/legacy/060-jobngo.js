/* 060: Internships & Jobs board + NGO & Volunteering */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=m=>{try{toast(m)}catch(e){}};
const J=()=>(window.__TV&&window.__TV.JOBS)||(typeof JOBS!=='undefined'?JOBS:[]);
const N=()=>(window.__TV&&window.__TV.NGOS)||(typeof NGOS!=='undefined'?NGOS:[]);
const apps=()=>(DB.apps=Array.isArray(DB.apps)?DB.apps:[]);
const due=d=>{try{return 'Due '+new Date(d+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}};
const isIntern=j=>/intern/i.test(j.ty);
const tyKm=j=>isIntern(j)?'Internship':'Job';
const F=window.TVJOB=window.TVJOB||{q:'',f:'',t:''};
function list(){const q=F.q.trim().toLowerCase(),L=J().filter(j=>(!q||(j.n+' '+j.co).toLowerCase().includes(q))&&(!F.f||j.f===F.f)&&(!F.t||(F.t==='i')===isIntern(j)));
 if(!L.length)return `<div class="cvx-card jbx-empty"><b>No results</b><p>Try a different search term or filter.</p></div>`;
 return L.map(j=>`<div class="cvx-card jbx-card"><div class="jbx-top"><span class="jbx-ty ${isIntern(j)?'i':'j'}">${tyKm(j)}</span>${apps().includes(j.id)?'<span class="jbx-ap">Applied</span>':''}</div><h3>${E(j.n)}</h3><p class="scx-pr">${E(j.co)} · ${E(j.loc)}</p><p class="jbx-due">${due(j.due)}</p><button class="btn-g wide" onclick="go('jobdet',{id:'${j.id}'})">View details</button></div>`).join('')}
window.tvJobQ=v=>{F.q=v;const g=document.getElementById('tvjobs');if(g)g.innerHTML=list()};
window.tvJobF=(k,v)=>{F[k]=v;const g=document.getElementById('tvjobs');if(g)g.innerHTML=list()};
VIEWS.jobs=()=>{const FS=[['','All Fields'],['Tech','Tech'],['Data','Data'],['Research','Research'],['Marketing','Marketing']],TS=[['','All types'],['i','Internships'],['j','Jobs']];
 const sel=(k,o)=>`<select class="scx-sel jbx-sel" onchange="tvJobF('${k}',this.value)">${o.map(([v,t])=>`<option value="${v}"${F[k]===v?' selected':''}>${t}</option>`).join('')}</select>`;
 return `<div class="cvx"><span class="ivx-badge">Careers</span><h1 class="cvx-h">Internships & Jobs</h1><div class="jbx-fil"><input class="rmx-search" placeholder="Search roles or companies..." value="${E(F.q)}" oninput="tvJobQ(this.value)">${sel('f',FS)}${sel('t',TS)}</div><div class="rmx-grid" id="tvjobs">${list()}</div></div>`};
window.tvJobApply=id=>{const a=apps();if(!a.includes(id)){a.push(id);save()}T('Applied successfully ✓');render()};
VIEWS.jobdet=()=>{const j=J().find(x=>x.id===(P&&P.id))||J()[0];if(!j)return VIEWS.jobs();const ap=apps().includes(j.id);
 return `<div class="cvx"><a class="rmx-back" onclick="go('jobs')">← Back to jobs</a><h1 class="cvx-h">${E(j.n)} at ${E(j.co)}</h1><p class="jbx-meta"><span class="jbx-ty ${isIntern(j)?'i':'j'}">${tyKm(j)}</span> ${E(j.loc)} · ${E(j.paid||'')} · ${due(j.due)}</p>
 <div class="scx-sim jbx-det"><section class="cvx-card"><h3>About the role</h3><p>${E(j.about)}</p><h3>What we're looking for</h3><ul class="jbx-req">${(j.req||[]).map(r=>`<li>${E(r)}</li>`).join('')}</ul></section>
 <section class="cvx-card jbx-act"><h3>Ready to apply?</h3><button class="btn-p wide" ${ap?'disabled':''} onclick="tvJobApply('${j.id}')">${ap?'Applied ✓':'Apply now'}</button><button class="btn-g wide" onclick="go('cv')">Prepare a CV first</button></section></div></div>`};

/* ---- NGO ---- */
const CAT={Education:'Education',Environment:'Environment',Health:'Health'};
const joined=()=>(DB.ngo=Array.isArray(DB.ngo)?DB.ngo:[]);
const hrs=()=>+DB.hrs||0;
const MIL=[20,50,100,200,500];
function hoursCard(){const h=hrs(),nx=MIL.find(m=>m>h)||h+100,pv=[0].concat(MIL).filter(m=>m<=h).pop()||0,p=Math.round((h-pv)/(nx-pv)*100);
 return `<div class="cvx-card njx-hrs" id="tvhrs"><h3>Your volunteer hours</h3><div class="njx-big">${h}<small> hours</small></div><div class="rmx-bar"><i style="width:${p}%"></i></div><p class="scx-pr">${nx-h} hrs to your next achievement</p><button class="btn-s wide" onclick="tvNgoLog()">+2 hours</button></div>`}
window.tvNgoLog=()=>{DB.hrs=hrs()+2;save();T('2 hours logged!');const c=document.getElementById('tvhrs');if(c)c.outerHTML=hoursCard()};
window.tvNgoJoin=id=>{const j=joined();if(j.includes(id))return;j.push(id);DB.hrs=hrs()+2;save();T('2 hours logged!');render()};
VIEWS.ngo=()=>`<div class="cvx"><span class="ivx-badge">Community</span><h1 class="cvx-h">Organizations & Volunteering</h1><div class="scx-sim njx"><section class="njx-list">${N().map(n=>{const on=joined().includes(n.id);
 return `<div class="cvx-card njx-card"><span class="rmx-tags"><span>${CAT[n.cause]||E(n.cause)}</span></span><h3>${E(n.n)}</h3><p>${E(n.what)}</p><div class="njx-row"><span class="scx-pr">${E(n.hrs)}</span><span><button class="btn-g" onclick="go('ngosent',{id:'${n.id}'})">View details</button> <button class="btn-p" ${on?'disabled':''} onclick="tvNgoJoin('${n.id}')">${on?'Joined ✓':'Join'}</button></span></div></div>`}).join('')}</section><aside>${hoursCard()}</aside></div></div>`;
VIEWS.ngosent=()=>{const n=N().find(x=>x.id===(P&&P.id));
 if(!n||!joined().includes(n.id))return `<div class="cvx"><div class="cvx-card njx-lock"><h3>Not joined yet</h3><p>Tap «Join» first to see member information.</p><div class="cvx-nav"><button class="btn-g" onclick="go('ngo')">← Organizations</button><button class="btn-p" onclick="go('ov')">Home</button></div></div></div>`;
 return `<div class="cvx"><a class="rmx-back" onclick="go('ngo')">← Organizations & Volunteering</a><div class="scx-sim njx"><section class="cvx-card"><span class="rmx-tags"><span>${CAT[n.cause]||E(n.cause)}</span></span><h1 class="cvx-h">${E(n.n)}</h1><p>${E(n.what)}</p><p class="scx-pr">${E(n.hrs)}</p><p>Joined ✓ — Our coordinator will contact you by email.</p></section><aside>${hoursCard()}</aside></div></div>`};
})();
