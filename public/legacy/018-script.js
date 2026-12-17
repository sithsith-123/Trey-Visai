
async function tvForgot(){const K=tvKM(),e=(document.getElementById("ae")||{}).value||"";
 if(TV_DEMO||!sb)return toast(K?"មុខងារនេះត្រូវការ Supabase":"Needs Supabase connection");
 if(!/^\S+@\S+\.\S+$/.test(e.trim()))return toast(K?"សូមវាយអ៊ីមែលរបស់អ្នកជាមុនសិន":"Type your email first");
 const{error}=await sb.auth.resetPasswordForEmail(e.trim(),{redirectTo:location.origin+location.pathname});
 toast(error?error.message:(K?"បានផ្ញើតំណកំណត់ពាក្យសម្ងាត់ទៅអ៊ីមែលរបស់អ្នក":"Reset link sent. Check your email."))}
if(typeof sb!=="undefined"&&sb)sb.auth.onAuthStateChange(async(ev)=>{if(ev!=="PASSWORD_RECOVERY")return;const K=tvKM();
 const pw=prompt(K?"វាយពាក្យសម្ងាត់ថ្មី (យ៉ាងតិច ៨ តួអក្សរ):":"Enter a new password (8+ characters):");
 if(!pw||pw.length<8)return toast(K?"ពាក្យសម្ងាត់ខ្លីពេក":"Password too short");
 const{error}=await sb.auth.updateUser({password:pw});toast(error?error.message:(K?"បានប្តូរពាក្យសម្ងាត់រួចរាល់":"Password updated"))});
