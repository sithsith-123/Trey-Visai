
const TVSEED = __TV.TVSEED;;
/* Roadmap bilingual layer: translates roadmap text to the current site language (cached) */
(function(){
var C={};try{C=JSON.parse(localStorage.tvtr||'{}')}catch(e){}
Object.keys(C).forEach(function(k){if(k.indexOf('en|')===0&&C[k]===k.slice(3))delete C[k]});
for(var _k in TVSEED)C[_k]=TVSEED[_k];
function saveC(){try{localStorage.tvtr=JSON.stringify(C)}catch(e){}}
function tr(list,tl){var need=list.filter(function(s){return C[tl+'|'+s]===undefined||C[tl+'|'+s]===s});
 if(!need.length)return Promise.resolve();
 var batches=[],cur=[],len=0;need.forEach(function(s){if(len+s.length>1500&&cur.length){batches.push(cur);cur=[];len=0}cur.push(s);len+=s.length+3});if(cur.length)batches.push(cur);
 return Promise.all(batches.map(function(b){var q=b.join('\n§\n');
  return fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+tl+'&dt=t&q='+encodeURIComponent(q)).then(function(r){if(!r.ok)throw new Error('Translation unavailable');return r.json()}).then(function(d){var out=(d[0]||[]).map(function(x){return x[0]}).join('').split(/\s*§\s*/);b.forEach(function(s,i){var value=(out[i]||'').trim();if(value&&value!==s)C[tl+'|'+s]=value})}).catch(function(){})})).then(saveC)}
var KM=/[\u1780-\u17FF]/,LAT=/[A-Za-z]{2}/;
function nodes(root,test){var w=root.ownerDocument.createTreeWalker(root,4,null),a=[],n;while(n=w.nextNode()){var t=n.nodeValue.trim();if(t&&test(t)&&!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))a.push(n)}return a}
function apply(root,tl,test){var ns=nodes(root,test);var ph=[].slice.call(root.querySelectorAll('[placeholder]')).filter(function(e){return test(e.placeholder)});
 var L=ns.map(function(n){return n.__src||(n.__src=n.nodeValue.trim())}).concat(ph.map(function(e){return e.__src||(e.__src=e.placeholder)}));
 if(!L.length)return Promise.resolve();
 return tr(L,tl).then(function(){ns.forEach(function(n){var v=C[tl+'|'+n.__src];if(v&&n.nodeValue.trim()!==v){n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),v)}});ph.forEach(function(e){var v=C[tl+'|'+e.__src];if(v)e.placeholder=v})})}
window.tvRmTranslate=apply;
/* detail view (iframe): translate Khmer -> English when site is in English */
setInterval(function(){var f=document.getElementById('rmf');if(!f)return;var K=typeof tvKM=='function'&&tvKM();var d;try{d=f.contentDocument}catch(e){return}
 if(!d||!d.body||K)return;if(f.__busy||Date.now()<(f.__retryAt||0))return;if(!nodes(d.body,function(t){return KM.test(t)}).length)return;
 f.__busy=1;apply(d.body,'en',function(t){return KM.test(t)}).then(function(){var pending=nodes(d.body,function(t){return KM.test(t)}).length;if(!pending)d.documentElement.lang='en';f.__busy=0;f.__retryAt=Date.now()+(pending?5000:60000)},function(){f.__busy=0;f.__retryAt=Date.now()+5000})},120);
/* list view: translate English roadmap cards -> Khmer when site is in Khmer */
var _r=render;render=function(){_r.apply(this,arguments);try{if(V=='rmlist'&&typeof tvKM=='function'&&tvKM()){document.querySelectorAll('.tvrmimg .nm,.tvrmimg .cat,.tvrmb p,.tvrmst .tag,.tvchip').forEach(function(el){apply(el,'km',function(t){return LAT.test(t)&&!KM.test(t)})})}}catch(e){}};window.render=render;
})();
