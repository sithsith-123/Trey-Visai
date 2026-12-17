
(function(){
var ICON={pf:'<path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>',unis:'<path d="M3 10l9-6 9 6-9 6z"/><path d="M7 12v5c3 2 7 2 10 0v-5"/>',schs:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 8 5-3 5 3-1.5-8"/>',sim:'<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',iv:'<path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v4"/>',rm:'<path d="M4 19V5l6 3 6-3 4 2v14l-4-2-6 3-6-3z"/><path d="M10 8v11M16 5v11"/>'};
var COL={pf:['#F1F5F9','#0F294A'],unis:['#F1F5F9','#0F294A'],schs:['#F1F5F9','#0F294A'],sim:['#F1F5F9','#0F294A'],iv:['#F1F5F9','#0F294A'],rm:['#F1F5F9','#0F294A']};
function svg(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="'+COL[k][1]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg>'}
VIEWS.hsdash=function(){
 var K=typeof tvKM=='function'&&tvKM(),n=(typeof nm=='function'?nm():'');
 var done={pf:!!(DB.pfr||DB.res),unis:(DB.savedU||[]).length>0,schs:(DB.savedS||[]).length>0,sim:(DB.sims||0)>0};
 var pct=Math.round(Object.values(done).filter(Boolean).length/4*100);
 var F=[['pf',K?'ស្វែងរកផ្លូវ':'Path Finder',K?'ឆ្លើយសំណួរ ២០ ហើយរកជំនាញ និងអាជីពដែលសមនឹងអ្នក។':'Answer 20 questions and discover majors and careers that fit you.'],
 ['unis',K?'សាកលវិទ្យាល័យ':'Universities',K?'ស្វែងរក និងប្រៀបធៀបសាកលវិទ្យាល័យនៅកម្ពុជា។':'Explore and compare top universities in Cambodia.'],
 ['schs',K?'អាហារូបករណ៍':'Scholarships',K?'រកអាហារូបករណ៍ ហើយតាមដានថ្ងៃផុតកំណត់។':'Find scholarships and track every deadline.'],
 ['sim',K?'ការក្លែងធ្វើអនាគត':'Future Simulator',K?'មើលថាអាជីពនីមួយៗអាចនាំអ្នកទៅណា។':'See where each career path could take you.'],
 ['rm',K?'ផែនទីសិក្សា':'Roadmaps',K?'ផែនការសិក្សាមួយជំហានម្តងៗ។':'Step-by-step learning plans for your goals.']];
 var st=[[K?'អាជីពដែលសម':'Career matches',DB.pfr?10:(DB.res?DB.res.length:0)],[K?'សាកលវិទ្យាល័យបានរក្សាទុក':'Universities saved',(DB.savedU||[]).length],[K?'អាហារូបករណ៍បានរក្សាទុក':'Scholarships saved',(DB.savedS||[]).length],[K?'ការក្លែងធ្វើ':'Simulations run',DB.sims||0]];
 var sk=['pf','unis','schs','sim'];
 var sh=[K?'ចាប់ផ្តើមការសាកល្បង':'Start the quiz to match',K?'រក្សាទុកសាកលវិទ្យាល័យ':'Save a university to track',K?'រក្សាទុកអាហារូបករណ៍':'Save a scholarship to track',K?'ដំណើរការការក្លែងធ្វើ':'Run your first simulation'];
 var soon=[];try{soon=[].concat(SCHS.filter(function(s){return DB.savedS.includes(s.id)}).map(function(s){return [s.n,s.due,'schdet',s.id]}),UNIS.filter(function(u){return DB.savedU.includes(u.id)}).map(function(u){return [u.n,u.dl,'unidet',u.id]})).sort(function(a,b){return new Date(a[1])-new Date(b[1])}).slice(0,4)}catch(e){}
 var nextK=!done.pf?'pf':!done.unis?'unis':!done.schs?'schs':'sim';
 return '<div class="tvhero"><small>'+(K?'ផ្ទាំងគ្រប់គ្រង':'Your dashboard')+'</small><h1>'+(K?'សួស្តី ':'Welcome back, ')+n+'</h1><p>'+(K?'បន្តដំណើររបស់អ្នក ឆ្ពោះទៅអនាគតដែលអ្នកចង់បាន។':'Keep building your path to university, scholarships and the career you want.')+'</p>'
 +'<div class="tvhb"><button class="btn" onclick="go(\''+nextK+'\')">'+(K?'បន្តជំហានបន្ទាប់ →':'Continue next step →')+'</button><button class="btn2" onclick="go(\'unis\')">'+(K?'មើលសាកលវិទ្យាល័យ':'Browse universities')+'</button></div>'
 +'<div class="tvprog"><span><b>'+(K?'វឌ្ឍនភាព':'Your progress')+'</b><b>'+pct+'%</b></span><div class="tr"><i style="width:'+pct+'%"></i></div></div></div>'
 +'<div class="g4">'+st.map(function(s,i){return '<div class="stat"><div class="sic" style="background:'+COL[sk[i]][0]+'">'+svg(sk[i])+'</div>'+s[0]+'<b>'+s[1]+'</b>'+(Number(s[1])===0?'<small>'+sh[i]+'</small>':'')+'</div>'}).join('')+'</div>'
 +'<div class="tvsec"><h2>'+(K?'មុខងារ':'Explore features')+'</h2></div><div class="tvfeat">'
 +F.map(function(f,i){return '<div class="tvf" style="animation-delay:'+(i*60)+'ms" onclick="go(\''+f[0]+'\')"><div class="ic" style="background:'+COL[f[0]][0]+'">'+svg(f[0])+'</div><span class="go">→</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p>'+(done[f[0]]?'<span class="dn">'+(K?'✓ រួចរាល់':'✓ Done')+'</span>':'')+'</div>'}).join('')+'</div>'
 +'<div class="tvsec"><h2>'+(K?'ជិតផុតកំណត់':'Closing soon')+'</h2></div><div class="box">'+(soon.length?soon.map(function(s){return '<div class="chk" onclick="go(\''+s[2]+'\',{id:\''+s[3]+'\'})" style="justify-content:space-between"><span>'+s[0]+'</span><span class="tag">'+(typeof fd=='function'?fd(s[1]):s[1])+'</span></div>'}).join(''):'<p class="sub" style="margin:4px 0">'+(K?'រក្សាទុកសាកលវិទ្យាល័យ ឬអាហារូបករណ៍ ដើម្បីតាមដានថ្ងៃផុតកំណត់នៅទីនេះ។':'Save universities or scholarships to track their deadlines here.')+'</p>')+'</div>';
};
})();
