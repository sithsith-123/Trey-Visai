
(function(){
function prog(k){try{var p=pct(k);return isFinite(p)?p:0}catch(e){return 0}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
VIEWS.rmlist=function(){
 var K=typeof tvKM=='function'&&tvKM(),q=(P.q||'').toLowerCase(),c=P.c||'',mine=null;try{mine=myRm()}catch(e){}
 var ks=Object.keys(R),cats=[];ks.forEach(function(k){if(cats.indexOf(R[k].cat)<0)cats.push(R[k].cat)});
 var L=ks.filter(function(k){var r=R[k],t=(r.name+' '+r.cat+' '+r.stages.map(function(s){return s.n}).join(' ')).toLowerCase();return(!q||t.indexOf(q)>=0)&&(!c||r.cat==c)});
 if(mine)L.sort(function(a,b){return (b==mine)-(a==mine)});
 var tp=ks.filter(function(k){return prog(k)>0}).length;
 return head(K?'ផែនទីសិក្សា':'Learning',K?'ផែនទីសិក្សា':'Learning Roadmaps',K?'ផែនការសិក្សាមួយជំហានម្តងៗ ដើម្បីឈានដល់គោលដៅរបស់អ្នក។':'Step-by-step learning plans to reach your goals.')
 +'<div class="row"><div class="box" style="flex:0 0 260px;height:fit-content"><h3>'+(K?'តម្រង':'Filters')+'</h3>'
 +'<label>'+(K?'ស្វែងរក':'Search')+'</label><input class="in" value="'+esc(P.q||'')+'" placeholder="e.g. Python, IELTS" onchange="P.q=this.value;render()">'
 +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><div class="stat">'+(K?'សរុប':'Total')+'<b>'+ks.length+'</b></div><div class="stat">'+(K?'កំពុងរៀន':'Started')+'<b>'+tp+'</b></div></div>'
 +'<button class="btn2" style="width:100%;margin-top:18px" onclick="go(\'rmlist\')">'+(K?'សម្អាតតម្រង':'Clear filters')+'</button></div><div class="col">'
 +'<div class="tvchips"><span class="tvchip '+(c?'':'on')+'" onclick="P.c=\'\';render()">'+(K?'ទាំងអស់':'All')+'</span>'+cats.map(function(x){return '<span class="tvchip '+(c==x?'on':'')+'" onclick="P.c=\''+esc(x)+'\';render()">'+esc(x)+'</span>'}).join('')+'</div>'
 +'<div class="sub" style="margin-bottom:12px">'+L.length+' '+(K?'ផែនទី':'roadmaps found')+'</div>'
 +(L.length?'<div class="tvgrid">'+L.map(function(k,i){var r=R[k],b=(typeof BK!='undefined'&&BK[k])||['#133C7C',''],col=b[0],p=prog(k),t=r.stages.reduce(function(a,s){return a+s.t.length},0);
  return '<div class="tvcard" onclick="go(\'rm\',{id:\''+k+'\'})"><div class="tvrmimg" style="background:linear-gradient(135deg,'+col+','+col+'CC 60%,#0B1220)"><span class="cat">'+esc(r.cat)+'</span><span class="num">'+String(i+1).padStart(2,'0')+'</span><div class="nm">'+esc(r.name)+'</div>'+(k==mine?'<span class="goal">'+(K?'គោលដៅរបស់អ្នក':'Your goal')+'</span>':'')+'</div>'
  +'<div class="tvrmb"><p>'+esc(b[1]||'')+'</p><div class="tvrmst">'+r.stages.slice(0,3).map(function(s){return '<span class="tag">'+esc(s.n)+'</span>'}).join('')+(r.stages.length>3?'<span class="tag">+'+(r.stages.length-3)+'</span>':'')+'</div>'
  +'<div class="sub" style="font-size:13px">'+r.stages.length+' '+(K?'ដំណាក់កាល':'stages')+' · '+t+' '+(K?'មេរៀន':'topics')+'</div>'
  +'<div class="tvrmpg"><span><b>'+(p?(K?'វឌ្ឍនភាព':'Progress'):(K?'មិនទាន់ចាប់ផ្តើម':'Not started'))+'</b><b>'+p+'%</b></span><div class="tr"><i style="width:'+p+'%;background:'+col+'"></i></div></div></div></div>'}).join('')+'</div>'
 :'<div class="box"><p class="sub">'+(K?'រកមិនឃើញ។':'No roadmaps match your search.')+'</p></div>')+'</div></div>';
};
})();
