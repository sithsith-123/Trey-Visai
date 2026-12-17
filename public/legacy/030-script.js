
document.addEventListener('pointerdown',function(e){
 var el=e.target.closest&&e.target.closest('.btn,.btn2,.chip,.opt,.chk,.tvcard,.nv');if(!el||el.disabled)return;
 if(getComputedStyle(el).position==='static')el.style.position='relative';el.style.overflow='hidden';
 var r=el.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');
 s.className='tvripple';s.style.width=s.style.height=d+'px';
 s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';
 el.appendChild(s);setTimeout(function(){s.remove()},600);
},true);
