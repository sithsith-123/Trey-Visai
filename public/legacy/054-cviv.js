/* 054: CV Builder (4-step wizard + 8 templates) and Mock Interview (MediaRecorder + TTS) */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=m=>{try{toast(m)}catch(e){}};
/* ---------- CV ---------- */
const STEPS=['Contact','Education','Experience','Skills'];
const TPL=[['modern','Modern'],['classic','Classic'],['simple','Simple'],['side','Sidebar'],['elegant','Elegant'],['creative','Creative'],['corp','Corporate'],['compact','Compact']];
const FIELDS=[[['name','Full name','Sok Dara'],['email','Email','dara@email.com'],['phone','Phone','012 345 678'],['loc','Location / Province','Phnom Penh'],['sum','Professional summary','',1]],
 [['school','School / University','RUPP'],['year','Graduation year','e.g. 2024 – 2028']],
 [['role','Role / Position','Volunteer'],['dur','Duration / Year','2025'],['desc','Description','',1]],
 [['hard','Technical skills','Excel, Python'],['soft','Soft skills','Communication, Teamwork']]];
function cv(){DB.cv2=DB.cv2||{d:{},step:0,tpl:'modern'};return DB.cv2}
function done(i){const d=cv().d;return FIELDS[i].filter(f=>!f[3]).every(f=>(d[f[0]]||'').trim())}
let photo=null;try{photo=localStorage.tvcv2ph||null}catch(e){}
window.tvCvIn=(k,v)=>{cv().d[k]=v;save();const p=document.getElementById('tvcvdoc');if(p)p.outerHTML=doc();const t=document.getElementById('tvcvtabs');if(t)t.outerHTML=tabs()};
window.tvCvStep=i=>{cv().step=Math.max(0,Math.min(3,i));save();render()};
window.tvCvTpl=t=>{cv().tpl=t;save();render()};
window.tvCvFinish=()=>{save();go('cvdone')};
window.tvCvPhoto=inp=>{const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=240;c.width=c.height=s;const x=c.getContext('2d'),m=Math.min(im.width,im.height);x.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);photo=c.toDataURL('image/jpeg',.85);try{localStorage.tvcv2ph=photo}catch(e){}render()};im.src=r.result};r.readAsDataURL(f)};
window.tvCvNoPhoto=()=>{photo=null;try{localStorage.removeItem('tvcv2ph')}catch(e){}render()};
function tabs(){const s=cv().step;return `<div class="cvx-tabs" id="tvcvtabs">${STEPS.map((x,i)=>`<button class="cvx-tab${i===s?' on':''}${done(i)?' ok':''}" onclick="tvCvStep(${i})"><b>${done(i)?'✓':i+1}</b> ${x}</button>`).join('')}</div>`}
function list(v){return String(v||'').split(/[,،\n]/).map(x=>x.trim()).filter(Boolean)}
function doc(){const c=cv(),d=c.d,ph=photo?`<img class="cvx-ph" src="${photo}" alt="">`:`<div class="cvx-ph cvx-ph0">${E((d.name||'?').trim().charAt(0)||'?')}</div>`;
 const sec=(h,b)=>b?`<div class="cvx-sec"><h4>${h}</h4>${b}</div>`:'';
 const sk=list(d.hard).concat(list(d.soft)).map(x=>`<span>${E(x)}</span>`).join('');
 const main=sec('Summary',d.sum?`<p>${E(d.sum)}</p>`:'')+sec('Education',d.school||d.year?`<p><b>${E(d.school)}</b><br><small>${E(d.year)}</small></p>`:'')+sec('Experience',d.role||d.desc?`<p><b>${E(d.role)}</b> <small>${E(d.dur)}</small><br>${E(d.desc)}</p>`:'');
 const contact=[d.email,d.phone,d.loc].filter(Boolean).map(E).join(' · ');
 const skills=sec('Skills',sk?`<div class="cvx-sk">${sk}</div>`:'');
 if(c.tpl==='side')return `<div class="cvx-doc t-side" id="tvcvdoc"><aside>${ph}<h3>${E(d.name||'Your name')}</h3><p>${contact.split(' · ').join('<br>')}</p>${skills}</aside><main>${main}</main></div>`;
 return `<div class="cvx-doc t-${c.tpl}" id="tvcvdoc"><header>${ph}<div><h3>${E(d.name||'Your name')}</h3><p>${contact||'Email · Phone · Location'}</p></div></header>${main}${skills}</div>`}
function pills(){const t=cv().tpl;return `<div class="cvx-pills">${TPL.map(([k,n])=>`<button class="${k===t?'on':''}" onclick="tvCvTpl('${k}')">${n}</button>`).join('')}</div>`}
VIEWS.cv=()=>{const c=cv(),s=c.step,d=c.d;
 const f=FIELDS[s].map(([k,l,ph,ta])=>`<label class="cvx-f"><span>${l}</span>${ta?`<textarea rows="4" oninput="tvCvIn('${k}',this.value)">${E(d[k])}</textarea>`:`<input value="${E(d[k])}" placeholder="${E(ph)}" oninput="tvCvIn('${k}',this.value)">`}</label>`).join('');
 const up=s===0?`<div class="cvx-up">${photo?`<img src="${photo}" alt="">`:'<div class="cvx-ph0 big">+</div>'}<label class="btn-s">Upload photo<input type="file" accept="image/*" hidden onchange="tvCvPhoto(this)"></label>${photo?'<button class="btn-g" onclick="tvCvNoPhoto()">Remove photo</button>':''}</div>`:'';
 return `<div class="cvx"><h1 class="cvx-h">Build your CV</h1><div class="cvx-grid"><section class="cvx-card cvx-l">${tabs()}${up}${f}
 <div class="cvx-nav"><button class="btn-g" ${s?'':'disabled'} onclick="tvCvStep(${s-1})">Back</button>${s<3?`<button class="btn-p" onclick="tvCvStep(${s+1})">Continue</button>`:`<button class="btn-p" onclick="tvCvFinish()">Finish CV</button>`}</div></section>
 <section class="cvx-r">${pills()}${doc()}</section></div></div>`};
window.tvCvPDF=()=>{const w=window.open('','_blank');if(!w){T('Please allow pop-ups');return}const css=[...document.querySelectorAll('style')].map(s=>s.textContent).filter(t=>t.includes('.cvx-doc')).join('');
 w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>CV</title><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Kantumruy+Pro:wght@400;600;700&display=swap" rel="stylesheet"><style>${css}body{margin:0;background:#fff}.cvx-doc{box-shadow:none;border:0;max-width:none;min-height:auto}@page{size:A4;margin:12mm}</style></head><body>${doc()}<script>setTimeout(()=>print(),700)<\/script></body></html>`);w.document.close()};
VIEWS.cvdone=()=>{const ck=STEPS.map((x,i)=>`<li class="${done(i)?'ok':''}"><b>${done(i)?'✓':'○'}</b> ${x}</li>`).join('');
 return `<div class="cvx"><h1 class="cvx-h">Your CV is ready</h1><div class="cvx-grid"><section class="cvx-r cvx-wide">${pills()}${doc()}</section>
 <section class="cvx-card cvx-side"><h3>Checklist</h3><ul class="cvx-ck">${ck}</ul><button class="btn-p wide" onclick="tvCvPDF()">Download PDF</button><button class="btn-g wide" onclick="go('cv')">Edit CV</button></section></div></div>`};

/* ---------- Mock Interview ---------- */
const MODES=[['uni','University admission','University admission'],['sch','Scholarship','Scholarship'],['job','Job / Internship','Job / Internship']];
const Q={uni:[['Tell us a little about yourself.','Tell us a little about yourself.'],['Why do you want to study at this university?','Why do you want to study at this university?'],['Why did you choose this major?','Why did you choose this major?'],['What are your strengths?','What are your strengths?'],['Describe a challenge you overcame.','Describe a challenge you overcame.'],['Where do you see yourself in 5 years?','Where do you see yourself in 5 years?']],
sch:[['Introduce yourself and your study goals.','Introduce yourself and your study goals.'],['Why do you deserve this scholarship?','Why do you deserve this scholarship?'],['How will you contribute to your community?','How will you contribute to your community?'],['Tell us about your proudest achievement.','Tell us about your proudest achievement.'],['How do you manage your time?','How do you manage your time?'],['What are your plans after graduation?','What are your plans after graduation?']],
job:[['Please introduce yourself.','Please introduce yourself.'],['Why do you want to work with us?','Why do you want to work with us?'],['Tell me about a time you worked in a team.','Tell me about a time you worked in a team.'],['What is your weakness?','What is your weakness?'],['How do you handle pressure?','How do you handle pressure?'],['Do you have any questions for us?','Do you have any questions for us?']]};
const VOICES=[['Normal',1,1],['Slow & clear',.75,1],['Male (deep)',.95,.6],['Female (high)',1,1.5],['Fast',1.35,1]];
const S=window.TVIV=window.TVIV||{mode:null,i:0,ans:{},audio:{},voice:0,rec:null,sec:0,timer:null};
function speak(){try{const q=Q[S.mode][S.i],v=VOICES[S.voice];speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(q[1]);u.lang='en-US';u.rate=v[1];u.pitch=v[2];speechSynthesis.speak(u)}catch(e){}}
function stopRec(){if(S.rec&&S.rec.state!=='inactive')S.rec.stop();clearInterval(S.timer)}
window.tvIvStart=m=>{stopRec();Object.assign(S,{mode:m,i:0,ans:{},audio:{}});render();setTimeout(speak,300)};
window.tvIvQuit=()=>{stopRec();try{speechSynthesis.cancel()}catch(e){}S.mode=null;render()};
window.tvIvVoice=v=>{S.voice=+v;speak()};window.tvIvSay=speak;
window.tvIvAns=v=>{S.ans[S.i]=v};
window.tvIvNext=()=>{if(S.rec&&S.rec.state==='recording'){T('Please stop the recording first');return}
 if(!(S.ans[S.i]||'').trim()&&!S.audio[S.i]){T('Please answer or record audio before continuing');return}
 if(S.i<5){S.i++;render();setTimeout(speak,300)}else{DB.iv=(DB.iv||0)+1;save();S.mode='done';render()}};
window.tvIvRec=async()=>{if(S.rec&&S.rec.state==='recording'){stopRec();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){T('This browser does not support audio recording');return}
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){T('Please allow microphone access');return}
 const ch=[],r=new MediaRecorder(st),qi=S.i;S.rec=r;S.sec=0;
 r.ondataavailable=e=>e.data.size&&ch.push(e.data);
 r.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearInterval(S.timer);if(S.audio[qi])URL.revokeObjectURL(S.audio[qi]);S.audio[qi]=URL.createObjectURL(new Blob(ch,{type:r.mimeType||'audio/webm'}));S.rec=null;if(V==='iv')render()};
 r.start();const b=()=>{const e=document.getElementById('tvivrec');if(e){e.textContent='Stop '+S.sec+'s';e.classList.add('rec')}};b();
 S.timer=setInterval(()=>{S.sec++;b()},1000)};
VIEWS.iv=()=>{
 if(!S.mode)return `<div class="ivx"><span class="ivx-badge">Module 03</span><h1 class="cvx-h">Mock Interview</h1><div class="ivx-modes">${MODES.map(([k,n,en])=>`<div class="cvx-card ivx-mode"><h3>${n}</h3><small>${en}</small><p>6 questions</p><button class="btn-p" onclick="tvIvStart('${k}')">Start</button></div>`).join('')}</div>
 <div class="cvx-card ivx-tips"><h3>Tips</h3><ul><li>Use the STAR method: Situation, Task, Action, Result.</li><li>Keep answers short, clear, and give a real example.</li><li>When recording, be in a quiet place and speak slowly and clearly.</li><li>Listen to your recording to improve.</li></ul></div></div>`;
 if(S.mode==='done')return `<div class="ivx"><div class="cvx-card ivx-q"><h2>Congratulations! You finished the mock interview</h2><p>${Object.keys(S.ans).filter(k=>S.ans[k].trim()).length} written answers · ${Object.keys(S.audio).length} audio recordings</p><button class="btn-p" onclick="tvIvQuit()">Back to options</button></div></div>`;
 const q=Q[S.mode][S.i],a=S.audio[S.i];
 return `<div class="ivx"><div class="ivx-top"><b>Question ${S.i+1} of 6</b><span>${S.i+1}/6</span></div><div class="ivx-bar"><i style="width:${(S.i+1)/6*100}%"></i></div>
 <div class="cvx-card ivx-q"><div class="ivx-ai"><span>AI</span> Interviewer</div><h2>${q[0]}</h2>
 <div class="ivx-ctl"><select onchange="tvIvVoice(this.value)">${VOICES.map((v,i)=>`<option value="${i}"${i===S.voice?' selected':''}>${v[0]}</option>`).join('')}</select><button class="btn-g" onclick="tvIvSay()">Listen again</button></div></div>
 <div class="cvx-card"><textarea class="ivx-ta" rows="6" placeholder="Write your answer here..." oninput="tvIvAns(this.value)">${E(S.ans[S.i])}</textarea>
 <button class="btn-s" id="tvivrec" onclick="tvIvRec()">Record audio</button>${a?`<audio class="ivx-au" controls src="${a}"></audio>`:''}</div>
 <div class="cvx-nav"><button class="btn-g" onclick="tvIvQuit()">Exit</button><button class="btn-p" onclick="tvIvNext()">Next question</button></div></div>`};
})();
