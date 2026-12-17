/* 056: Learning Roadmaps catalog + detail (stages, lessons, sub-tasks, goal, achievements) */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=m=>{try{toast(m)}catch(e){}};
const CATS=['All','General','Technology','Design','Business','Health','Language','Education','Law','Agriculture'];
const SUB=['Watch video lesson','Read materials','Take key notes','Do exercises','Review'];
const L=(t,src,url)=>({t,src,url});
const C='https://www.coursera.org/search?query=',X='https://www.edx.org/search?q=';
const RM=[
 {id:'study',c:'General',lv:'Beginner',t:'Study Skills (For All Students)',w:4,st:[['Time Management',[L('SMART Goal Setting','Coursera',C+'goal+setting'),L('Weekly Planning','edX',X+'time+management')]],['Effective Learning',[L('Learning How to Learn','Coursera',C+'learning+how+to+learn'),L('Cornell Note-Taking','edX',X+'study+skills')]]]},
 {id:'web',c:'Technology',lv:'Beginner',t:'Web Developer',w:16,st:[['Foundations',[L('HTML & CSS','Coursera',C+'html+css'),L('JavaScript Basics','edX',X+'javascript')]],['Frontend',[L('React','Coursera',C+'react'),L('Git & GitHub','Coursera',C+'git')]],['Project',[L('Build a Portfolio','edX',X+'web+development')]]]},
 {id:'data',c:'Technology',lv:'Intermediate',t:'Data Analyst',w:12,st:[['Foundations',[L('Excel for Data','Coursera',C+'excel'),L('Basic Statistics','edX',X+'statistics')]],['Tools',[L('SQL','Coursera',C+'sql'),L('Python for Data','edX',X+'python+data')]]]},
 {id:'ux',c:'Design',lv:'Beginner',t:'UI/UX Designer',w:10,st:[['Principles',[L('UX Principles','Coursera',C+'ux+design'),L('Color & Typography','edX',X+'graphic+design')]],['Tools',[L('Figma','Coursera',C+'figma')]]]},
 {id:'biz',c:'Business',lv:'Beginner',t:'Entrepreneurship',w:8,st:[['Business Ideas',[L('Business Model Canvas','Coursera',C+'entrepreneurship'),L('Digital Marketing','edX',X+'digital+marketing')]],['Finance',[L('Basic Accounting','Coursera',C+'accounting')]]]},
 {id:'health',c:'Health',lv:'Beginner',t:'Prepping for Medicine',w:12,st:[['Sciences',[L('Basic Biology','edX',X+'biology'),L('Chemistry','Coursera',C+'chemistry')]],['Public Health',[L('Global Health','Coursera',C+'public+health')]]]},
 {id:'eng',c:'Language',lv:'Intermediate',t:'IELTS Prep',w:8,st:[['Skills',[L('Reading & Listening','edX',X+'ielts'),L('Writing Task 1 & 2','Coursera',C+'english+writing')]],['Mock Exams',[L('Speaking Practice','Coursera',C+'english+speaking')]]]},
 {id:'teach',c:'Education',lv:'Beginner',t:'Teacher',w:10,st:[['Teaching Methods',[L('Educational Psychology','edX',X+'education'),L('Lesson Planning','Coursera',C+'teaching')]]]},
 {id:'law',c:'Law',lv:'Beginner',t:'Law Basics',w:8,st:[['Introduction',[L('Introduction to Law','Coursera',C+'law'),L('Human Rights','edX',X+'human+rights')]]]},
 {id:'agri',c:'Agriculture',lv:'Beginner',t:'Modern Agriculture',w:8,st:[['Foundations',[L('Sustainable Agriculture','Coursera',C+'sustainable+agriculture'),L('Agricultural Technology','edX',X+'agriculture')]]]}];
const S=window.TVRM=window.TVRM||{q:'',cat:0,open:{},sub:{},modal:0};
function st(){DB.rm2=DB.rm2||{d:{},goal:null};return DB.rm2}
const k=(r,s,l,x)=>r.id+'.'+s+'.'+l+'.'+x;
function lessonN(r,s,l){let n=0;for(let x=0;x<5;x++)if(st().d[k(r,s,l,x)])n++;return n}
function stageN(r,s){return r.st[s][1].filter((_,l)=>lessonN(r,s,l)===5).length}
function pct(r){let a=0,b=0;r.st.forEach((S2,s)=>S2[1].forEach((_,l)=>{a+=lessonN(r,s,l);b+=5}));return b?Math.round(a/b*100):0}
const lessons=r=>r.st.reduce((a,x)=>a+x[1].length,0);
const find=id=>RM.find(r=>r.id===id)||RM[0];
function after(r,s,l,was){const ln=lessonN(r,s,l)===5,sn=stageN(r,s)===r.st[s][1].length;
 if(ln&&!was.l)T(sn&&!was.s?'Congrats! Completed Stage '+(s+1):'Lesson completed ✓');save();render()}
window.tvRmSub=(id,s,l,x)=>{const r=find(id),was={l:lessonN(r,s,l)===5,s:stageN(r,s)===r.st[s][1].length},d=st().d,K=k(r,s,l,x);d[K]?delete d[K]:d[K]=1;after(r,s,l,was)};
window.tvRmLes=(id,s,l)=>{const r=find(id),was={l:lessonN(r,s,l)===5,s:stageN(r,s)===r.st[s][1].length},d=st().d,on=!was.l;for(let x=0;x<5;x++){on?d[k(r,s,l,x)]=1:delete d[k(r,s,l,x)]}after(r,s,l,was)};
window.tvRmOpen=key=>{S.open[key]=!S.open[key];render()};
window.tvRmSubOpen=key=>{S.sub[key]=!S.sub[key];render()};
window.tvRmGoal=id=>{st().goal=id;save();T('Set as your goal');render()};
window.tvRmModal=v=>{S.modal=v;render()};
window.tvRmReset=id=>{const d=st().d;Object.keys(d).forEach(x=>{if(x.indexOf(id+'.')===0)delete d[x]});S.modal=0;save();T('Started over');render()};
window.tvRmQ=v=>{S.q=v;const g=document.getElementById('tvrmgrid');if(g)g.innerHTML=cards()};
window.tvRmCat=i=>{S.cat=i;render()};
function bar(p){return `<div class="rmx-bar"><i style="width:${p}%"></i></div>`}
function cards(){const q=S.q.trim().toLowerCase(),list=RM.filter(r=>(!S.cat||r.c===CATS[S.cat])&&(!q||(r.t+' '+r.c).toLowerCase().includes(q)));
 if(!list.length)return `<div class="cvx-card rmx-empty">No learning roadmaps found</div>`;
 return list.map(r=>{const p=pct(r);return `<div class="cvx-card rmx-card" onclick="go('rm',{id:'${r.id}'})"><div class="rmx-tags"><span>${r.c}</span><span class="lv">${r.lv}</span></div><h3>${E(r.t)}</h3><p class="rmx-meta">${r.st.length} stages · ${lessons(r)} lessons · ${r.w} weeks</p><div class="rmx-pl"><small>Progress ${p}%</small>${bar(p)}</div></div>`}).join('')}
VIEWS.rmlist=()=>{const g=find(st().goal||'study'),p=pct(g);
 return head("ROADMAPS","Learning Roadmaps","Step-by-step learning paths aligned with your career goals.")+`<div class="cvx">
 <div class="cvx-card rmx-goal"><div class="rmx-ring" style="--p:${p}"><b>${p}%</b></div><div class="rmx-gt"><small>Current goal</small><h3>${E(g.t)}</h3><p>${g.st.length} stages · ${lessons(g)} lessons</p></div><button class="btn-p" onclick="go('rm',{id:'${g.id}'})">Continue learning</button></div>
 <input class="rmx-search" placeholder="Search roadmaps or careers..." value="${E(S.q)}" oninput="tvRmQ(this.value)">
 <div class="cvx-pills rmx-cats">${CATS.map((c,i)=>`<button class="${i===S.cat?'on':''}" onclick="tvRmCat(${i})">${c}</button>`).join('')}</div>
 <div class="rmx-grid" id="tvrmgrid">${cards()}</div></div>`};
VIEWS.rm=()=>{if(!P.id)return VIEWS.rmlist();const r=find(P.id),p=pct(r),isG=st().goal===r.id;
 const ach=[[p>0,'First Step'],[r.st.some((_,s)=>stageN(r,s)===r.st[s][1].length),'Stage Completed'],[p>=50,'Halfway There'],[p===100,'Roadmap Master']];
 const stages=r.st.map(([name,ls],s)=>{const key=r.id+s,op=S.open[key]!==undefined?S.open[key]:s===0;
  return `<div class="cvx-card rmx-stage"><button class="rmx-sh" onclick="tvRmOpen('${key}')"><span><small>Stage ${s+1}</small><b>${E(name)}</b></span><span class="rmx-fr">${stageN(r,s)}/${ls.length} ${op?'▴':'▾'}</span></button>
  ${op?ls.map((L2,l)=>{const n=lessonN(r,s,l),sk=key+'.'+l;return `<div class="rmx-les"><div class="rmx-lr"><input type="checkbox" ${n===5?'checked':''} onchange="tvRmLes('${r.id}',${s},${l})"><span class="${n===5?'dn':''}">${E(L2.t)}</span><a href="${L2.url}" target="_blank" rel="noopener">${L2.src} ↗</a><button class="rmx-st" onclick="tvRmSubOpen('${sk}')">${n}/5 ${S.sub[sk]?'▴':'▾'}</button></div>
   ${S.sub[sk]?`<div class="rmx-subs">${SUB.map((t,x)=>`<label><input type="checkbox" ${st().d[k(r,s,l,x)]?'checked':''} onchange="tvRmSub('${r.id}',${s},${l},${x})"> ${t}</label>`).join('')}</div>`:''}</div>`}).join(''):''}</div>`}).join('');
 const achIco=on=>on?'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>':'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
 return `<div class="cvx"><div class="cvx-card rmx-head"><a class="rmx-back" onclick="go('rmlist')">← Roadmaps</a><div class="rmx-tags"><span>${r.c}</span><span class="lv">${r.lv}</span></div><h1 class="cvx-h">${E(r.t)}</h1>
 <div class="rmx-pl"><small>Progress ${p}%</small>${bar(p)}</div>
 <div class="rmx-acts"><button class="btn-p" ${isG?'disabled':''} onclick="tvRmGoal('${r.id}')">${isG?'My goal ✓':'Set as my goal'}</button><button class="btn-g" onclick="tvRmModal(1)">Start over</button></div>
 <div class="rmx-ach"><b>Achievements</b>${ach.map(([on,t])=>`<span class="${on?'on':''}">${achIco(on)} ${t}</span>`).join('')}</div></div>${stages}
 ${S.modal?`<div class="rmx-mod" onclick="if(event.target===this)tvRmModal(0)"><div class="cvx-card"><h3>Start over?</h3><p>All progress on this roadmap will be cleared.</p><div class="cvx-nav"><button class="btn-g" onclick="tvRmModal(0)">Cancel</button><button class="btn-p" onclick="tvRmReset('${r.id}')">Confirm</button></div></div></div>`:''}</div>`};
})();
