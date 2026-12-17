"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
export function Header(){
 const path=usePathname();const [dark,setDark]=useState(false);const [open,setOpen]=useState(false);
 useEffect(()=>{const v=localStorage.getItem("portfolio-theme");const d=v?v==="dark":false;setDark(d);document.documentElement.dataset.theme=d?"dark":"light";},[]);
 useEffect(()=>{setOpen(false)},[path]);
 function theme(){const next=!dark;setDark(next);localStorage.setItem("portfolio-theme",next?"dark":"light");document.documentElement.dataset.theme=next?"dark":"light"}
 return <header><div className="nav-wrap"><Link className="wordmark" href="/"><span className="mark">pd.</span><span>Pranjal Dubey</span></Link>
 <button className="menu-button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>Menu {open?"−":"+"}</button>
 <nav className={open?"nav open":"nav"} aria-label="Main navigation"><Link onClick={()=>setOpen(false)} className={path.startsWith("/projects")?"active":""} href="/#work">Work</Link><Link className={path==="/about/"||path==="/about"?"active":""} href="/about/">About</Link><Link className={path==="/resume/"||path==="/resume"?"active":""} href="/resume/">Resume</Link><Link onClick={()=>setOpen(false)} href="/#contact">Contact</Link></nav>
 <button className="theme-button" aria-label={dark?"Switch to light theme":"Switch to dark theme"} onClick={theme}>{dark?<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>:<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.5 14a8.7 8.7 0 0 1-10.5-10.5A8.8 8.8 0 1 0 20.5 14Z"/></svg>}</button></div></header>
}
