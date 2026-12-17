
function tvGuest(){DB=Object.assign({},DEF,{user:{name:"Guest",email:"guest@treyvisai.app",uni:"",field:""}});if(!DB.sp)DB.sp="hs";tvUid=null;_save();go(HOME[DB.sp]);toast("Guest preview: data is not saved to an account")}
(function(){const b=document.createElement("button");b.id="tvGuestBtn";b.type="button";b.onclick=tvGuest;
b.style.cssText="display:block;width:100%;margin-top:12px;padding:13px 18px;border-radius:12px;border:1.5px solid #0F2D5C;background:#fff;color:#0F2D5C;font-weight:600;font-size:15px;cursor:pointer";
setInterval(()=>{const a=document.getElementById("ae");if(!a||!a.offsetParent)return;
 const sb2=[...document.querySelectorAll("button")].find(x=>(x.getAttribute("onclick")||"").trim()==="login()"&&x.offsetParent);
 if(sb2&&b.previousElementSibling!==sb2)sb2.insertAdjacentElement("afterend",b);
 const km=false;
 const t=km?"សាកល្បងមុខងារដោយមិនចាំបាច់មានគណនី":"Explore features without an account";if(b.textContent!==t)b.textContent=t;
 const L=document.getElementById("tvLang");if(L){const r=L.getBoundingClientRect();
  document.querySelectorAll("div,p").forEach(x=>{if(x.dataset.tvpad||!x.offsetParent||x.children.length>3)return;const s=x.textContent;
   if(s.length<90&&(s.includes("Trey Visai?")||s.includes("have an account?")||s.includes("មានគណនីរួចហើយ"))){const q=x.getBoundingClientRect();
    if(q.right>r.left-8&&q.top<r.bottom+8){x.dataset.tvpad=1;x.style.paddingRight=(q.right-r.left+16)+"px"}}})}
},400)})();
