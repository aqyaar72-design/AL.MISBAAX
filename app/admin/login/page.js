"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Header,Footer,WhatsApp,PageHero} from "../../components";
import {supabase} from "../../../lib/supabase";

export default function AdminLogin(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const router=useRouter();
  async function submit(event){
    event.preventDefault(); setBusy(true); setMessage("");
    if(!supabase){setMessage("Supabase lama dejin. Hubi faylka .env.local.");setBusy(false);return;}
    const {error}=await supabase.auth.signInWithPassword({email,password});
    if(error){setMessage(error.message);setBusy(false);return;}
    const {data:{user}}=await supabase.auth.getUser();
    const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",user.id).single();
    if(profileError || profile?.role!=="admin"){await supabase.auth.signOut();setMessage("Akoonkan looma oggola maamulka. La xiriir milkiilaha machadka.");setBusy(false);return;}
    router.push("/admin");
  }
  return <><Header/><PageHero title="Gelitaanka Maamulka" arabic="دخول الإدارة" description="Boggan waxaa loogu talagalay maamulka machadka oo keliya."/><section className="section section-soft"><form className="form-card" onSubmit={submit}><h2 style={{marginTop:0,color:"var(--navy)"}}>Akoonka maamulka</h2>{message&&<div className="alert error" role="alert">{message}</div>}<div className="field"><label>Email-ka maamulka</label><input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="field mt-24"><label>Password</label><input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></div><button className="btn mt-24" disabled={busy}>{busy?"Sug...":"Gal maamulka"}</button><p className="form-note">Haddii akoonkaaga aan loo qoondeyn doorka admin, gelitaanku waa la diidayaa.</p></form></section><Footer/><WhatsApp/></>;
}
