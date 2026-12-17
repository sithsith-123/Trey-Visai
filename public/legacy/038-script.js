
(function(){
function key(){var u=DB.user||{};return 'tvav_'+(u.email||u.id||'guest')}
window.tvAvatar=function(){try{return localStorage.getItem(key())}catch(e){return null}};
function paint(){var a=tvAvatar();document.querySelectorAll('.av').forEach(function(el){if(a){if(!el.querySelector('img.tvav')){el.dataset.l=el.textContent;el.innerHTML='<img class="tvav" alt="Profile">'}el.querySelector('img.tvav').src=a}else if(el.querySelector('img.tvav')){el.textContent=el.dataset.l||''}})}
var _r=render;render=function(){_r.apply(this,arguments);paint()};window.render=render;
window.tvPickPhoto=function(){var i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=function(){var f=i.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var S=240,c=document.createElement('canvas');c.width=c.height=S;var m=Math.min(im.width,im.height),g=c.getContext('2d');g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,S,S);try{localStorage.setItem(key(),c.toDataURL('image/jpeg',.85));paint();typeof toast=='function'&&toast('Photo updated')}catch(e){alert('Could not save photo: '+e.message)}};im.src=rd.result};rd.readAsDataURL(f)};i.click()};
window.tvDelPhoto=function(){localStorage.removeItem(key());render()};
setTimeout(paint,0);
})();
