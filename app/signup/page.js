"use client";
"use client";
import {useState} from "react";
import {Header,Footer,WhatsApp,PageHero} from "../components";
import {supabase} from "../../lib/supabase";
import {useRouter} from "next/navigation";
export default function Signup(){const [name,setName]=useState(""),[email,setEmail]=useState(""),[phone,setPhone]=useState(""),[password,setPassword]=useState(""),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false);const router=useRouter();
async function submit(e){e.preventDefault();setBusy(true);setMsg("");if(!supabase){setMsg("Supabase lama dejin. Hubi .env.local.");setBusy(false);return}
const {data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name,phone}}});
if(error){setMsg(error.message);setBusy(false);return}
setMsg(data.session?"success":"Akoonka waa la sameeyay. Haddii email confirmation uu shaqaynayo, fadlan xaqiiji email-kaaga kadibna gal.");
setBusy(false);if(data.session)router.push("/dashboard");}
return <><Header/><PageHero title="Sameyso Akoon Arday" arabic="إنشاء حساب طالب" description="Akoon sameyso si aad ula socoto kitaabkaaga, xaadirista iyo horumarkaaga."/><section className="section section-soft"><form className="form-card" onSubmit={submit}><h2 style={{color:"var(--navy)",marginTop:0}}>Akoon cusub</h2>{msg&&<div className={msg==="success"?"alert":"alert error"}>{msg==="success"?"Akoonka waa la sameeyay.":" "}{msg!=="success"&&msg}</div>}<div className="field"><label>Magaca oo buuxa</label><input required value={name} onChange={e=>setName(e.target.value)}/></div><div className="field mt-24"><label>Email</label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="field mt-24"><label>Telefoon</label><input value={phone} onChange={e=>setPhone(e.target.value)}/></div><div className="field mt-24"><label>Password (ugu yaraan 6 xaraf)</label><input required minLength={6} type="password" value={password} onChange={e=>setPassword(e.target.value)}/></div><button className="btn mt-24" disabled={busy}>{busy?"Sug...":"Samee akoonka"}</button><p className="form-note">Akoon samaysigu ma aha oggolaansho koorso; maamulka ayaa xaqiijinaya diiwaangelintaada.</p></form></section><Footer/><WhatsApp/></>}
