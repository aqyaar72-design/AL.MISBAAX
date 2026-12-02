 "use client";
import Link from "next/link";
import { useState } from "react";

export function Header(){
  const [open,setOpen]=useState(false);
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Machad lagu barto culuumta Qur’aanka Kariimka</span><span>☎ +254 795 771 818　 ·　 Sabti – Arbaco</span></div></div>
    <header className="navbar"><div className="container nav-inner">
      <Link href="/" className="brand"><span className="brand-mark">م</span><span><span className="brand-name">AL-MISBAAX</span><br/><span className="brand-ar">معهد المصباح</span></span></Link>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Fur menu">☰</button>
      <nav className={`nav-links ${open?"open":""}`} onClick={()=>setOpen(false)}>
        <Link href="/">Home</Link><Link href="/services">Adeegyada</Link><Link href="/books">Kutubta</Link><Link href="/about">Nagu Saabsan</Link><Link href="/register">Isdiiwaangeli</Link><Link href="/login">Ardayga</Link><Link href="/admin/login">Maamulka</Link>
      </nav><Link className="nav-cta" href="/register">Isdiiwaangeli　↗</Link>
    </div></header>
  </>;
}
export function Footer(){
  return <footer className="footer"><div className="container"><div className="footer-grid">
    <div><div className="brand"><span className="brand-mark">م</span><span><span className="brand-name" style={{color:"#fff"}}>AL-MISBAAX</span><br/><span className="brand-ar">معهد المصباح</span></span></div><p>Machadka Al-Misbaax waa xarun u taagan baridda, xifdinta iyo faafinta culuumta Qur’aanka Kariimka iyo qiraa’aatka.</p></div>
    <div><h3>Links muhiim ah</h3><p><Link href="/about">Nagu Saabsan</Link><br/><Link href="/services">Adeegyadeenna</Link><br/><Link href="/books">Kutubta la barto</Link><br/><Link href="/register">Isdiiwaangelin</Link></p></div>
    <div><h3>Nala Soo Xiriir</h3><p>WhatsApp: +254 795 771 818<br/>Maalmaha waxbarashada: Sabti – Arbaco<br/>Khamiis & Jimco: Fasax</p></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Machadka Al-Misbaax. Xuquuqdu way dhowran tahay.</span><span>علمٌ يُتعلَّم، وقرآنٌ يُتقَن</span></div></div></footer>;
}
export function WhatsApp(){return <a className="wa-float" href="https://wa.me/254795771818?text=Asc%20Machadka%20Al-Misbaax%2C%20waxaan%20rabaa%20faahfaahin." target="_blank" rel="noreferrer">☏ WhatsApp nala hadal</a>}
export function PageHero({title,arabic,description}){return <section className="page-hero"><div className="container"><div className="breadcrumbs">AL-MISBAAX　/　{title}</div><h1>{title}</h1>{arabic&&<div className="arabic" style={{fontSize:27,color:"#ffbd7c"}}>{arabic}</div>}<p>{description}</p></div></section>}
