(function(){
window.addEventListener('error',function(e){
  var msg = String((e && e.message) || '');
  if (!msg || /ResizeObserver|Script error/i.test(msg)) return;
  console.error('[TreyVisai]', msg, e.filename || '', e.lineno || '');
});
document.addEventListener('click',function(e){
 var t=e.target; if(t.closest&&t.closest('#app'))return;
 var els=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[];
 for(var i=0;i<els.length;i++){var b=els[i].closest&&els[i].closest('#app .btn,#app .btn2,#app .chk');
  if(b){console.warn('Invisible layer blocked click:',t);t.style&&(t.style.pointerEvents='none');b.click();return}}
},true);
})();
