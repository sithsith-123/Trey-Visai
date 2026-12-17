
const UNI_KM={
 "Phnom Penh":"ភ្នំពេញ","Siem Reap":"សៀមរាប","Battambang":"បាត់ដំបង",
 "High school diploma (BacII) or equivalent":"សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (បាក់ឌុប) ឬសមមូល",
 "Check the university's admission requirements":"ពិនិត្យលក្ខខណ្ឌចូលរៀនរបស់សាកលវិទ្យាល័យ",
 "Prepare ID, photos and certificates":"រៀបចំអត្តសញ្ញាណប័ណ្ណ រូបថត និងវិញ្ញាបនបត្រ"
};
VIEWS.unis=()=>{const f=P,K=tvKM(),q=(f.q||"").toLowerCase();const provs=[...new Set(UNIS.map(u=>u.city))];
 const L=UNIS.filter(u=>(!q||(u.n+" "+u.web+" "+u.progs.map(p=>p[0]).join(" ")).toLowerCase().includes(q))&&(!f.ty||u.type==f.ty)&&(!f.pv||u.city==f.pv)&&(!f.max||u.tu<=+f.max)&&(!f.sc||u.sch=="Yes"));
 const sel=(k,lab,opts)=>`<label>${lab}</label>${tvSelect("uni-"+k,[["",K?"ទាំងអស់":"Any"],...opts.map(o=>[o[0],K?(UNI_KM[o[1]]||__TV.KM[o[1]]||o[1]):o[1]])],f[k]||"",v=>`P.${k}='${v}';render()`)}`;
 return head(K?"បញ្ជី":"Directory",K?"សាកលវិទ្យាល័យនៅកម្ពុជា":"Universities in Cambodia",K?"ប្រៀបធៀបមហាវិទ្យាល័យ តម្លៃសិក្សា និងអាហារូបករណ៍។":"Compare faculties, tuition and scholarships.")+`<div class="row"><div class="box" style="flex:0 0 260px;height:fit-content"><h3>${K?"តម្រង":"Filters"}</h3>
 <label>${K?"ស្វែងរក (ឈ្មោះ ឬជំនាញ)":"Search (name or major)"}</label><input class="in" value="${E(f.q||"")}" placeholder="${K?"ឧ. Medicine, ITC":"e.g. Medicine, ITC"}" onchange="P.q=this.value;render()">
 ${sel("ty",K?"ប្រភេទ":"Type",[["Public",K?"រដ្ឋ":"Public"],["Private",K?"ឯកជន":"Private"]])}${sel("pv",K?"ខេត្ត/ក្រុង":"Province",provs.map(p=>[p,p]))}
 ${sel("max",K?"តម្លៃសិក្សាចាប់ពី":"Tuition starts under",[[500,"$500"],[1000,"$1,000"],[3000,"$3,000"],[10000,"$10,000"]])}
 <label class="chk" style="margin-top:12px"><input type="checkbox" ${f.sc?"checked":""} onchange="P.sc=this.checked?1:0;render()"> ${K?"មានអាហារូបករណ៍":"Has scholarships"}</label>
 <button class="btn2" style="width:100%;margin-top:18px" onclick="go('unis')">${K?"សម្អាតតម្រង":"Clear filters"}</button></div><div class="col">
 <div class="sub" style="margin-bottom:12px">${L.length} ${K?"សាកលវិទ្យាល័យ":"universities found"}</div>
 <div class="tvgrid">${L.map((u,ix)=>`<div class="tvcard" onclick="go('unidet',{id:'${u.id}'})">
 <div class="tvimg"><span>${u.web}</span><img class="tvphoto" src="${E(u.img||`images/universities/${u.id}.jpg`)}" alt="${E(u.n)} campus" loading="lazy" onload="this.parentNode.classList.add('hasphoto')" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='images/universities/UNI001.jpg'}else{this.remove()}">
 <span class="tvtype">${u.type=="Public"?(K?"រដ្ឋ":"Public"):(K?"ឯកជន":"Private")}</span>
 <button class="tvsave" title="Save" onclick="event.stopPropagation();tog('savedU','${u.id}');render()">${DB.savedU.includes(u.id)?"♥":"♡"}</button></div>
 <div class="tvbody"><h4>${u.n}</h4><div class="sub">📍 ${K?(UNI_KM[u.city]||u.city):u.city}</div>
 <div class="tvtags">${u.progs.slice(0,2).map(p=>`<span class="tag">${p[0].replace(/^Faculty of /,"")}</span>`).join("")}${u.progs.length>2?`<span class="tag">+${u.progs.length-2}</span>`:""}</div>
 <div class="tvfoot"><div><div class="sub">${K?"តម្លៃសិក្សា/ឆ្នាំ":"Tuition / year"}</div><b>${u.tu&&u.tuMax?"$"+u.tu.toLocaleString()+" – $"+u.tuMax.toLocaleString():u.tuText}</b></div>
 <span class="tag ${u.sch=="Yes"?"tg":"ta"}">${u.sch=="Yes"?(K?"មានអាហារូបករណ៍":"Scholarships"):(K?"ពិនិត្យជំនួយ":"Check aid")}</span></div>
 <button class="btn sm" style="width:100%;margin-top:14px">${K?"មើលលម្អិត":"View details"}</button></div></div>`).join("")||`<div class="empty">${K?"រកមិនឃើញ។ សូមសម្អាតតម្រង។":"No universities match. Try clearing filters."}</div>`}</div></div></div>`};
VIEWS.unidet=()=>{const K=tvKM(),u=UNIS.find(x=>x.id==P.id);if(!u)return VIEWS.unis();const ck=DB.uchk[u.id]||[];
 const city=K?(UNI_KM[u.city]||u.city):u.city,tuition=u.tu&&u.tuMax?`$${u.tu.toLocaleString()} – $${u.tuMax.toLocaleString()} ${K?"ក្នុងមួយឆ្នាំ":"per year"}`:u.tuText;
 const programName=p=>K?p[0].replace(/^Faculty of /,"មហាវិទ្យាល័យ ").replace(/^Institute of /,"វិទ្យាស្ថាន ").replace(/^Institute For /,"វិទ្យាស្ថាន ").replace(/^Graduate School of /,"សាលាក្រោយឧត្តមសិក្សា ").replace(/^Department of /,"នាយកដ្ឋាន "):p[0];
 return `<button class="btn2 sm" onclick="go('unis')">← ${K?"សាកលវិទ្យាល័យទាំងអស់":"All universities"}</button><div class="tvimg tvhero"><span>${u.web}</span><img class="tvphoto" src="${E(u.img||`images/universities/${u.id}.jpg`)}" alt="${E(u.n)} campus" onload="this.parentNode.classList.add('hasphoto')" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='images/universities/UNI001.jpg'}else{this.remove()}"></div>`+head(u.web,u.n,K?"មហាវិទ្យាល័យ តម្លៃសិក្សា និងការដាក់ពាក្យ។":"Faculties, costs and how to apply.")+`
 <div class="row" style="margin-bottom:18px"><span class="tag">📍 ${city}</span><span class="tag">${u.type=="Public"?(K?"សាកលវិទ្យាល័យរដ្ឋ":"Public university"):(K?"សាកលវិទ្យាល័យឯកជន":"Private university")}</span></div>
 <div class="g4" style="margin-bottom:20px"><div class="stat">${K?"តម្លៃសិក្សា":"Tuition"}<b style="font-size:18px">${tuition}</b></div><div class="stat">${K?"អាហារូបករណ៍":"Scholarships"}<b>${u.sch=="Yes"?(K?"មាន":"Yes"):(K?"មិនទាន់ដឹង":u.sch)}</b></div><div class="stat">${K?"មហាវិទ្យាល័យ/ជំនាញ":"Faculties"}<b>${u.progs.length}</b></div></div>
 <div class="row"><div class="box col"><h3>${K?"មហាវិទ្យាល័យ និងជំនាញ":"Faculties and major areas"}</h3>${u.progs.map(p=>`<a class="chk tv-program-link" href="${E(u.url)}" target="_blank" rel="noopener noreferrer" aria-label="${K?"បើកគេហទំព័រផ្លូវការសម្រាប់":"Open the official university site for "}${E(programName(p))}"><span>🎓 ${E(programName(p))}</span><span aria-hidden="true">↗</span></a>`).join("")}</div>
 <div class="box col"><h3>${K?"បញ្ជីត្រៀមដាក់ពាក្យ":"Application checklist"}</h3>${u.req.map((r,i)=>`<div class="chk" onclick="DB.uchk['${u.id}']=DB.uchk['${u.id}']||[];DB.uchk['${u.id}'][${i}]=!DB.uchk['${u.id}'][${i}];save();render()"><span class="cb ${ck[i]?"on":""}">${ck[i]?"✓":""}</span>${E(K?(UNI_KM[r]||r):r)}</div>`).join("")}
 <div class="bar gr"><i style="width:${ck.filter(Boolean).length/u.req.length*100}%"></i></div>
 <div class="sub" style="margin-top:14px">${K?"ស្ថានភាពផ្ទៀងផ្ទាត់៖ ត្រូវពិនិត្យព័ត៌មាននៅគេហទំព័រផ្លូវការ":"Last verified"}${K?"":`: ${u.ver} · ${u.status}`}</div></div></div>
 <div class="row" style="margin-top:20px;gap:10px"><button class="btn2" onclick="tog('savedU','${u.id}');render()">${DB.savedU.includes(u.id)?(K?"បានរក្សាទុក ✓":"Saved ✓"):(K?"រក្សាទុកសាកលវិទ្យាល័យ":"Save university")}</button>
 <a class="btn" target="_blank" rel="noopener noreferrer" href="${E(u.url)}" style="text-decoration:none">${K?"ចូលគេហទំព័រផ្លូវការ ↗":"Visit official website ↗"}</a></div>`};
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#tvLang"))setTimeout(()=>{if(typeof V!=="undefined"&&(V==="unis"||V==="unidet"))render()},90)});
