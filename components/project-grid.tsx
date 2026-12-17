"use client";
import Link from "next/link";
import {useState} from "react";
import {motion,AnimatePresence,useReducedMotion} from "motion/react";
import {projects,github} from "@/lib/projects";
import {ProjectVisual} from "./project-visual";
export default function ProjectGrid(){
 const [filter,setFilter]=useState("All");const reduced=useReducedMotion();
 const visible=projects.filter(p=>filter==="All"||filter==="AI & ML"&&["AI engineering","ML research"].includes(p.category)||filter==="Software"&&!["AI engineering","ML research","Data engineering"].includes(p.category)||filter==="Data"&&p.category==="Data engineering");
 return <><div className="work-heading"><div><p className="eyebrow">Selected work</p><h2>Projects.</h2></div><div className="filters" aria-label="Filter projects">{["All","Software","AI & ML","Data"].map(x=><button key={x} aria-pressed={x===filter} className={x===filter?"selected":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div><motion.div layout={!reduced} className={`project-grid ${filter!=="All"?"filtered":""}`}><AnimatePresence initial={false} mode="popLayout">{visible.map(p=>{
 const featured=filter==="All"&&["1erp","gradeai"].includes(p.slug);
 return <motion.article layout={!reduced} key={p.slug} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={reduced?{opacity:0}:{opacity:0,scale:.97}} transition={{duration:reduced?0:.24}} className={`project-card ${featured?"featured":""}`}><Link className="project-main" href={`/projects/${p.slug}/`}><div className="project-visual-wrap"><ProjectVisual project={p}/><span className="project-open" aria-hidden="true">↗</span></div><div className="project-content"><div className="project-meta"><span>{p.category}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.subtitle}</p>{featured&&<div className="featured-fact"><strong>{p.facts[0].value}</strong><span>{p.facts[0].label}</span></div>}</div></Link><div className="project-bottom"><div className="mini-stack">{p.stack.slice(0,3).map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><Link href={`/projects/${p.slug}/`}>Case study</Link><a href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">Code</a>{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live</a>}</div></div></motion.article>
 })}</AnimatePresence></motion.div></>
}
