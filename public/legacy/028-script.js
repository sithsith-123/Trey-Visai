
(function(){
 var restoring=false,_go=go;
 function safe(p){try{return JSON.parse(JSON.stringify(p||{}))}catch(e){return {}}}
 go=function(v,p){_go(v,p||{});if(!restoring){try{history.pushState({v:v,p:safe(p)},'','#'+v)}catch(e){}}};
 window.go=go;
 var _next=pfNext,_back=pfBack;
 pfNext=function(){var s=window.PFS,before=s?s.i:-1;_next();var s2=window.PFS;if(s2&&s2.i!==before&&!restoring){try{history.pushState({v:'pf',pfi:s2.i},'','#pf')}catch(e){}}};
 window.pfNext=pfNext;
 var _start=null;
 window.addEventListener('popstate',function(e){var st=e.state;restoring=true;try{
  if(!st){_go(HOME[DB.sp]||'auth',{})}
  else if(st.pfi!==undefined){if(window.PFS&&window.PFS.a){window.PFS.i=st.pfi;V='pf';render()}else{_go('pf',{})}}
  else{if(st.v==='pf'&&window.PFS){window.PFS=null}_go(st.v,st.p||{})}
 }catch(err){console.error(err)}restoring=false});
 try{history.replaceState({v:V||'auth',p:{}},'',location.hash||'#')}catch(e){}
})();
