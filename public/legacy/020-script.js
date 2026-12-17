
const tvSchDate=d=>new Date(d+"T12:00:00").toLocaleDateString(tvKM()?"km-KH":"en-GB",{day:"numeric",month:"short",year:"numeric"});
const tvSchWords=text=>String(text||"").trim().split(/\s+/).filter(Boolean).length;
function tvSchReadiness(id){
 const s=SCHS.find(x=>x.id==id);if(!s||!s.docs?.length)return 0;
 const docs=DB.schDocs?.[id]||[],essayIndex=s.docs.findIndex(d=>/(essay|statement|writing)/i.test(d));
 const target=essayIndex<0?1:+((s.docs[essayIndex].match(/\d{3}/)||[])[0]||500),words=tvSchWords(DB.schEssay?.[id]);
 return Math.round(s.docs.reduce((sum,_,i)=>sum+(i===essayIndex?Math.min(words/target,1):docs[i]?1:0),0)/s.docs.length*100);
}
VIEWS.schs=()=>{const K=tvKM(),q=(P.q||"").toLowerCase(),lv=P.lv||"",ty=P.ty||"",fd0=P.fd||"";
 const allFields=[...new Set(SCHS.flatMap(s=>s.majors||[]))].sort();
 const isFull=s=>/full|100%/i.test((s.amt||"")+" "+(s.cov||"")+" "+(s.pct||""));
 const L=SCHS.filter(s=>((s.n+" "+s.pr+" "+(s.majors||[]).join(" ")).toLowerCase().includes(q))&&(!lv||s.lvl==lv)&&(!ty||(ty==="full"?isFull(s):!isFull(s)))&&(!fd0||(s.majors||[]).includes(fd0)));
 const name=s=>K?(s.kmName||s.n):s.n,provider=s=>K?(s.kmPr||s.pr):s.pr,cover=s=>K?(s.kmCov||s.cov||s.amt):(s.cov||s.amt),majors=s=>K?(s.kmMajors||s.majors||[]):(s.majors||[]);
 const levelOpts=[["",K?"ទាំងអស់":"All levels"],["High school",K?"វិទ្យាល័យ":"High school"],["University",K?"សាកលវិទ្យាល័យ":"University"]];
 const typeOpts=[["",K?"ទាំងអស់":"All types"],["full",K?"ថ្លៃសិក្សាពេញលេញ":"Full Tuition"],["partial",K?"មួយផ្នែក / ជំនួយ":"Partial / Grant"]];
 const fieldOpts=[["",K?"គ្រប់មុខជំនាញ":"All fields"],...allFields.map(f=>[f,K&&__TV.KM[f]?__TV.KM[f]:f])];
 return head(K?"អាហារូបករណ៍":"SCHOLARSHIPS",K?"ស្វែងរកអាហារូបករណ៍":"Scholarship Finder",K?"ស្វែងរកអាហារូបករណ៍ដែលសមនឹងអ្នក និងតាមដានថ្ងៃផុតកំណត់។":"Find funding you qualify for and track deadlines.")+`
 <div class="row sch-layout" style="align-items:flex-start;gap:24px">
  <div class="box" style="flex:0 0 260px;height:fit-content">
   <h3>${K?"តម្រង":"Filters"}</h3>
   <label>${K?"ស្វែងរក (ឈ្មោះ ឬអ្នកផ្តល់)":"Search (name or provider)"}</label>
   <input class="in" id="sq" placeholder="${K?"ឧ. STEM, Chevening":"e.g. STEM, Chevening"}" value="${E(P.q||"")}" oninput="P.q=this.value;clearTimeout(window.schSearchTimer);window.schSearchTimer=setTimeout(()=>{render();const i=document.getElementById('sq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}},120)">
   <label>${K?"កម្រិតសិក្សា":"Level"}</label>
   ${tvSelect("sch-level",levelOpts,lv,v=>`P.lv='${v}';render()`)}
   <label>${K?"ប្រភេទអាហារូបករណ៍":"Scholarship Type"}</label>
   ${tvSelect("sch-type",typeOpts,ty,v=>`P.ty='${v}';render()`)}
   <label>${K?"មុខជំនាញ":"Field of Study"}</label>
   ${tvSelect("sch-field",fieldOpts,fd0,v=>`P.fd='${v}';render()`)}
   <button class="btn2" style="width:100%;margin-top:18px" onclick="go('schs')">${K?"សម្អាតតម្រង":"Clear filters"}</button>
  </div>
  <div class="col" style="min-width:0">
   <div class="sub" style="margin-bottom:12px">${L.length} ${K?"អាហារូបករណ៍":"scholarships found"}</div>
   <div class="tvgrid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${L.map(s=>{const days=dd(s.due),sName=name(s),sProvider=provider(s),sMajors=majors(s),sCover=cover(s),amtLabel=K?(s.kmAmt||s.amt):s.amt;return `<div class="tvcard" style="border-top:3px solid #0F294A" onclick="go('schdet',{id:'${s.id}'})">
    <div class="tvbody">
     <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
      <span class="tag" style="background:#F1F5F9;color:#0F294A;font-weight:600">${E(amtLabel||sCover)}</span>
      <button type="button" title="${DB.savedS.includes(s.id)?(K?"លុបចេញពីចំណូលចិត្ត":"Remove favorite"):(K?"បន្ថែមទៅចំណូលចិត្ត":"Add to favorites")}" aria-label="Save scholarship" style="border:0;background:none;color:#B42318;font-size:18px;cursor:pointer;padding:2px 6px" onclick="event.stopPropagation();tog('savedS','${s.id}');render()">${DB.savedS.includes(s.id)?"♥":"♡"}</button>
     </div>
     <h4>${E(sName)}</h4>
     <div class="sub" style="margin-bottom:6px">${E(sProvider)} · ${s.lvl=="University"?(K?"សាកលវិទ្យាល័យ":"University"):(K?"វិទ្យាល័យ":"High school")}</div>
     <p class="tv-sch-desc">${E(K?(s.kmDesc||s.desc):s.desc)}</p>
     <div class="tvtags">${sMajors.slice(0,2).map(m=>`<span class="tag">${E(m)}</span>`).join("")}${sMajors.length>2?`<span class="tag">+${sMajors.length-2}</span>`:""}</div>
     <div class="tvfoot"><div><div class="sub">${K?"ថ្ងៃផុតកំណត់":"Deadline"}</div><b>${tvSchDate(s.due)}</b></div><span class="tag ${days<=31?"tr":""}">${days<0?(K?"ផុតកំណត់":"Closed"):days+(K?" ថ្ងៃទៀត":" days left")}</span></div>
     <button class="btn sm" style="width:100%;margin-top:14px">${K?"មើលលម្អិត":"View details"}</button>
    </div>
   </div>`}).join("")||`<div class="empty">${K?"រកមិនឃើញអាហារូបករណ៍។ សូមសម្អាតតម្រង។":"No scholarships match. Try clearing filters."}</div>`}</div>
  </div>
 </div>`};
VIEWS.schdet=()=>{const s=SCHS.find(x=>x.id==P.id);if(!s)return VIEWS.schs();const K=tvKM(),ix=SCHS.indexOf(s);
 DB.schDocs=DB.schDocs||{};DB.schEssay=DB.schEssay||{};const docs=s.docs||[],checked=DB.schDocs[s.id]||[],essayIndex=docs.findIndex(d=>/(essay|statement|writing)/i.test(d));
 const target=essayIndex<0?0:+((docs[essayIndex].match(/\d{3}/)||[])[0]||500),essay=DB.schEssay[s.id]||"",words=tvSchWords(essay),ready=tvSchReadiness(s.id);
 const sName=K?(s.kmName||s.n):s.n,sProvider=K?(s.kmPr||s.pr):s.pr,sCover=K?(s.kmCov||s.cov||s.amt):(s.cov||s.amt),sMajors=K?(s.kmMajors||s.majors||[]):(s.majors||[]);
 const docLabel=(d,i)=>K?(s.kmDocs?.[i]||__TV.KM[d]||d):d;
 const missing=docs.flatMap((d,i)=>{if(i===essayIndex)return words<target?[K?`អត្ថបទ៖ នៅសល់ ${target-words} ពាក្យ`:`Essay: ${target-words} words remaining`]:[];return checked[i]?[]:[docLabel(d,i)]});
 const similar=SCHS.filter(x=>x.id!==s.id&&(x.majors||[]).some(m=>(s.majors||[]).includes(m))).slice(0,3);
 const hero=`<div class="box" style="border-top:3px solid #0F294A;margin:14px 0 16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px"><div><span class="tag" style="background:#F1F5F9;color:#0F294A;font-weight:600">${E(K?(s.kmAmt||s.amt):s.amt)}</span></div><span class="sub">${E(sProvider)}</span></div>`;
 return `<button class="btn2 sm" onclick="go('schs')">← ${K?"អាហារូបករណ៍ទាំងអស់":"All scholarships"}</button>${hero}`+head(K?"ព័ត៌មានលម្អិត":"SCHOLARSHIP DETAILS",E(sName),E(sProvider))+`
 <div class="row sch-meta"><span class="tag tg">${E(s.pct||s.match+"%")}</span><span class="tag">${E(sCover)}</span><span class="tag ${dd(s.due)<=31?"tr":""}">${K?"ផុតកំណត់":"Deadline"}: ${tvSchDate(s.due)}</span><span class="tag">${K?"ភាពសមស្រប":"Fit"} ${s.match}%</span></div>
 <div class="c2 sch-detail-layout"><div class="box"><p>${E(K?(s.kmDesc||s.desc):s.desc)}</p>
 <h3>${K?"មុខជំនាញដែលពាក់ព័ន្ធ":"Related majors"}</h3><div class="tvtags sch-major-list">${sMajors.map(m=>`<span class="tag">${E(m)}</span>`).join("")}</div>
 <h3>${K?"លក្ខខណ្ឌសិទ្ធិ":"Eligibility"}</h3>${(K?(s.kmEl||s.el):s.el).map(e=>`<div class="chk" style="cursor:default;justify-content:space-between"><span>${E(e[0])}</span><span class="tag ${e[1]?"tg":"ta"}">${e[1]?(K?"បានបំពេញ":"Met"):(K?"ត្រូវពិនិត្យ":"Review")}</span></div>`).join("")}
 <h3>${K?"ឯកសារត្រូវការ":"Required documents"}</h3>${docs.map((d,i)=>{const done=i===essayIndex?words>=target:!!checked[i];const label=docLabel(d,i);return `<div class="chk ${i===essayIndex?"":"sch-doc-toggle"}" ${i===essayIndex?"":"onclick=\"DB.schDocs['"+s.id+"']=DB.schDocs['"+s.id+"']||[];DB.schDocs['"+s.id+"']["+i+"]=!DB.schDocs['"+s.id+"']["+i+"];save();render()\""}><span class="cb ${done?"on":""}">${done?"✓":""}</span><span>${E(label)}</span>${i===essayIndex?`<span class="sub">${words}/${target} ${K?"ពាក្យ":"words"}</span>`:""}</div>`}).join("")}
 ${essayIndex>=0?`<div class="sch-essay"><label for="schEssay">${K?"សេចក្តីណែនាំសរសេរ":"Guided essay prompt"}</label><p class="sub">${E(K?(s.kmPrompt||s.prompt):s.prompt)}</p><textarea class="in" id="schEssay" rows="8" placeholder="${K?"សរសេរពង្រាងរបស់អ្នកនៅទីនេះ...":"Draft your response here..."}" oninput="DB.schEssay['${s.id}']=this.value;save();const n=tvSchWords(this.value),p=tvSchReadiness('${s.id}');document.getElementById('schWordCount').textContent=n;document.getElementById('schReadinessValue').textContent=p+'%';document.getElementById('schReadinessBar').style.width=p+'%';const r=document.getElementById('schEssayRemaining');if(r)r.textContent=n>=${target}?('${K?"គោលដៅសម្រេចហើយ":"Word target reached"}'):('${K?"នៅសល់ ":""}'+(${target}-n)+' ${K?"ពាក្យទៀត":"words remaining"}')">${E(essay)}</textarea><div class="row sch-word-row"><span id="schWordCount">${words}</span><span>/ ${target} ${K?"ពាក្យ":"words"}</span><span class="sub" id="schEssayRemaining">${words>=target?(K?"គោលដៅសម្រេចហើយ":"Word target reached"):(K?`នៅសល់ ${target-words} ពាក្យទៀត`:`${target-words} words remaining`)}</span></div></div>`:""}
 ${s.dates?.length?`<h3>${K?"កាលបរិច្ឆេទសំខាន់":"Key dates"}</h3><div class="sch-dates">${s.dates.map(d=>`<div class="sch-date"><b>${E(K&&__TV.KM[d[0]]?__TV.KM[d[0]]:d[0])}</b><span>${tvSchDate(d[1])}</span></div>`).join("")}</div>`:""}</div>
 <aside class="box sch-readiness"><div class="row" style="justify-content:space-between"><h3>${K?"ភាពត្រៀមដាក់ពាក្យ":"Application readiness"}</h3><b id="schReadinessValue">${ready}%</b></div><div class="bar gr"><i id="schReadinessBar" style="width:${ready}%"></i></div><p class="sub">${ready>=100?(K?"ឯកសារ និងអត្ថបទទាំងអស់រួចរាល់។":"All listed documents and essay requirements are complete."):(K?"បំពេញបញ្ជីឯកសារ និងអត្ថបទ ដើម្បីឈានដល់ ១០០%។":"Complete the checklist and essay to reach 100%.")}</p>
 ${missing.length?`<h4>${K?"អ្វីដែលត្រូវបំពេញ":"Still needed"}</h4><ul class="sch-missing">${missing.map(m=>`<li>${E(m)}</li>`).join("")}</ul>`:`<span class="tag tg">${K?"រួចរាល់សម្រាប់ដាក់ពាក្យ":"Ready to apply"}</span>`}
 <div class="sch-side-stat"><span>${K?"ការផ្គូផ្គង":"Scholarship fit"}</span><b>${s.match}%</b></div><div class="bar gr"><i style="width:${s.match}%"></i></div><div class="sch-side-stat"><span>${K?"ការគាំទ្រ":"Award coverage"}</span><b>${E(s.pct||s.match+"%")}</b></div><p class="sub">${E(sCover)}</p>
 <button class="btn2" style="width:100%;margin-top:14px" onclick="tog('savedS','${s.id}');render()">${DB.savedS.includes(s.id)?(K?"បានរក្សាទុក ✓":"Saved to favorites ✓"):(K?"បន្ថែមទៅចំណូលចិត្ត":"Add to favorites")}</button><button class="btn" style="width:100%;margin-top:10px" onclick="toast('${K?"សូមចូលគេហទំព័រអ្នកផ្តល់អាហារូបករណ៍ដើម្បីដាក់ពាក្យ":"Visit the provider's site to apply"}')">${K?"របៀបដាក់ពាក្យ":"How to apply"}</button></aside></div>
 ${similar.length?`<section class="sch-similar"><h2>${K?"អាហារូបករណ៍ស្រដៀងគ្នា":"Similar scholarships"}</h2><div class="tvgrid">${similar.map((x,i)=>`<button class="tvcard sch-sim-card" onclick="go('schdet',{id:'${x.id}'})"><span class="tag">${E(K?(x.kmName||x.n):x.n)}</span><span class="sub">${E(K?(x.kmCov||x.cov):x.cov)}</span><span class="tag">${E(x.pct||x.match+"%")}</span></button>`).join("")}</div></section>`:""}`};
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#tvLang"))setTimeout(()=>{if(typeof V!=="undefined"&&(V==="schs"||V==="schdet"))render()},90)});
