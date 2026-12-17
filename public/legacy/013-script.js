/* ---------- ENGLISH / KHMER SWITCH ---------- */

const KM = __TV.KM;;
let TVL='en';
function kmText(t){const k=t.trim();if(!k)return null;if(KM[k])return t.replace(k,KM[k]);
 if(k.includes(' · ')){const p=k.split(' · ');if(p.some(x=>KM[x]))return t.replace(k,p.map(x=>KM[x]||x).join(' · '))}
 return null}
function tvTranslate(root){if(TVL!=='km'||!root)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)?2:1});
 const list=[];while(w.nextNode())list.push(w.currentNode);
 list.forEach(n=>{const r=kmText(n.nodeValue);if(r!=null&&r!==n.nodeValue)n.nodeValue=r});
 root.querySelectorAll&&root.querySelectorAll('[placeholder],[title]').forEach(e=>{['placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&KM[v.trim()])e.setAttribute(a,KM[v.trim()])})});
 root.querySelectorAll&&root.querySelectorAll('option').forEach(o=>{if(KM[o.text.trim()]){const v=KM[o.text.trim()];if(o.text!==v)o.text=v}})}
function tvBtn(){const b=document.getElementById('tvLang');if(b)b.remove();}
function tvSwitch(){return;const _unused=null}
function tvApply(){document.body.classList.toggle('km',false);document.documentElement.lang='en';tvBtn();
 ['app','pn','toast'].forEach(i=>tvTranslate(document.getElementById(i)))}
let tvQueued=false;const tvObs=new MutationObserver(()=>{if(tvQueued)return;tvQueued=true;
 requestAnimationFrame(()=>{tvObs.disconnect();try{tvApply()}catch(e){console.error(e)}tvObs.takeRecords();tvQueued=false;
  tvObs.observe(document.body,{childList:true,subtree:true})})});
tvObs.observe(document.body,{childList:true,subtree:true});
tvApply();
