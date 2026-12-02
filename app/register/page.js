"use client";
"use client";
import {useState} from "react";
import {Header,Footer,WhatsApp,PageHero} from "../components";
import {supabase} from "../../lib/supabase";
export default function Register(){const [form,setForm]=useState({name:"",email:"",phone:"",country:"",book:"",level:"",message:""});const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
function change(e){setForm({...form,[e.target.name]:e.target.value})}
async function submit(e){e.preventDefault();setBusy(true);setStatus("");if(!supabase){setStatus("error: Fadlan ku xir Supabase adigoo buuxinaya .env.local.");setBusy(false);return}
const {error}=await supabase.from("enrollment_requests").insert({full_name:form.name,email:form.email,phone:form.phone,country:form.country,selected_book:form.book,level:form.level,message:form.message});
setStatus(error?"error: "+error.message:"success");setBusy(false);if(!error)setForm({name:"",email:"",phone:"",country:"",book:"",level:"",message:""});}
return <><Header/><PageHero title="Isdiiwaangelinta Ardayga" arabic="تسجيل الطلاب" description="Buuxi foomkan. Maamulka machadka ayaa kula soo xiriiri doona si loo qiimeeyo heerkaaga loona doorto manhajka kugu habboon."/><section className="section section-soft"><div className="container"><form className="form-card" onSubmit={submit}><h2 style={{color:"var(--navy)",marginTop:0}}>Foomka isdiiwaangelinta</h2>{status==="success"&&<div className="alert">Codsigaaga waa la diray. Mahadsanid! Maamulka ayaa kula soo xiriiri doona.</div>}{status.startsWith("error")&&<div className="alert error">{status.replace("error: ","")}</div>}<div className="form-grid">
<div className="field"><label>Magaca oo buuxa *</label><input required name="name" value={form.name} onChange={change} placeholder="Magacaaga"/></div>
<div className="field"><label>Email</label><input type="email" name="email" value={form.email} onChange={change} placeholder="name@example.com"/></div>
<div className="field"><label>Telefoon / WhatsApp *</label><input required name="phone" value={form.phone} onChange={change} placeholder="+252... / +254..."/></div>
<div className="field"><label>Dalka aad joogto</label><input name="country" value={form.country} onChange={change} placeholder="Soomaaliya, Kenya..."/></div>
<div className="field"><label>Kitaabka aad xiisaynayso *</label><select required name="book" value={form.book} onChange={change}><option value="">Dooro kitaab</option><option>التيسير في القراءات السبع</option><option>حرز الأماني (الشاطبية)</option><option>الدرة المضية</option><option>النشر في القراءات العشر</option><option>طيبة النشر</option><option>Waxaan u baahanahay talo macallin</option></select></div>
<div className="field"><label>Heerkaaga hadda</label><select name="level" value={form.level} onChange={change}><option value="">Dooro heer</option><option>Bilow</option><option>Dhexe</option><option>Sare</option><option>Hore ayaan u bartay qiraa’aat</option></select></div>
<div className="field full"><label>Faahfaahin dheeraad ah</label><textarea rows="4" name="message" value={form.message} onChange={change} placeholder="Noo sheeg waxyaabaha aad rabto inaad barato..."/></div>
<div className="field full"><button className="btn" disabled={busy}>{busy?"Waa la dirayaa...":"Dir codsiga isdiiwaangelinta　↗"}</button><p className="form-note">Jadwalka waxbarashada: Sabti ilaa Arbaco. Khamiis iyo Jimco waa fasax.</p></div>
</div></form></div></section><Footer/><WhatsApp/></>}
