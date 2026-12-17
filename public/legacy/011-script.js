
/* ---------- REAL ACCOUNTS (Supabase) ---------- */
const TV_URL=(window.SUPABASE_URL||(typeof SUPABASE_URL!=='undefined'?SUPABASE_URL:'')||'').trim().replace(/\/+$/,'');
const TV_KEY=(window.SUPABASE_ANON_KEY||(typeof SUPABASE_ANON_KEY!=='undefined'?SUPABASE_ANON_KEY:'')||'').trim();
let TV_WHY='';
if(!TV_URL||!TV_KEY)TV_WHY='config.js keys are empty or config.js did not load';
else if(typeof window.supabase==='undefined')TV_WHY='Supabase library could not load (check internet)';
else if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(TV_URL))TV_WHY='SUPABASE_URL looks wrong: '+TV_URL;
if(location.protocol==='file:')console.warn('Opened as file:// - use a local server or hosting for login');
if(TV_WHY)console.error('[TreyVisai] DEMO MODE: '+TV_WHY);
let TV_DEMO=!!TV_WHY;
let sb=null;
if(!TV_DEMO){try{sb=window.supabase.createClient(TV_URL,TV_KEY);}catch(e){console.error('Supabase init failed',e);TV_DEMO=true;sb=null;}}
let tvUid=null,tvTimer=null;
const _save=save;
save=function(){_save();if(!sb||!tvUid)return;clearTimeout(tvTimer);tvTimer=setTimeout(async()=>{
 const d=Object.assign({},DB);const{error}=await sb.from('user_data').upsert({user_id:tvUid,data:d,updated_at:new Date().toISOString()});if(error)toast('Save failed: '+error.message)},600)};
async function tvLoad(user){tvUid=user.id;const{data}=await sb.from('user_data').select('data').eq('user_id',user.id).maybeSingle();
 DB=Object.assign({},DEF,data?.data||{});const m=user.user_metadata||{};
 DB.user=Object.assign({uni:"",field:""},DB.user||{},{email:user.email,name:(DB.user&&DB.user.name)||m.full_name||m.name||user.email.split('@')[0]});
 if(!data&&m.role)DB.sp=m.role;_save();save()}
login=async function(g){if(TV_DEMO){toast('Demo mode: add Supabase keys in config.js');return}
 if(g){const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast(error.message);return}
 const em=document.getElementById('ae').value.trim(),pw=(document.getElementById('apw')||{}).value||'',an=document.getElementById('an');
 if(!/^\S+@\S+\.\S+$/.test(em))return toast("Enter a valid email");if(pw.length<8)return toast("Password needs 8+ characters");
 let r;if(P.up){r=await sb.auth.signUp({email:em,password:pw,options:{data:{full_name:an?an.value.trim():'',role:P.role||'hs'},emailRedirectTo:location.origin+location.pathname}});
  if(!r.error&&!r.data.session)return toast("Check your email to confirm your account")}
 else r=await sb.auth.signInWithPassword({email:em,password:pw});
 if(r.error)return toast(r.error.message);
 await tvLoad(r.data.user);go(HOME[DB.sp]);toast(`Welcome, ${DB.user.name.split(" ")[0]}!`)};
async function tvLogout(){if(sb)await sb.auth.signOut();tvUid=null;DB=Object.assign({},DEF);localStorage.removeItem('tv');go('auth')}
(async()=>{if(TV_DEMO){const d=document.createElement('div');d.textContent='Demo mode: add your Supabase keys in config.js to turn on real accounts.';
 d.style.cssText='position:fixed;bottom:0;left:0;right:0;background:#FBF1DF;color:#9A5B00;padding:6px 16px;font-size:13px;z-index:50';document.body.appendChild(d);return}
 const{data}=await sb.auth.getSession();if(data.session){await tvLoad(data.session.user);go(HOME[DB.sp])}else{DB.user=null;_save();go('auth')}
 sb.auth.onAuthStateChange(async(ev,ses)=>{if(ev==='SIGNED_IN'&&ses&&tvUid!==ses.user.id){await tvLoad(ses.user);go(HOME[DB.sp])}})})();
