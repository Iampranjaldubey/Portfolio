"use client";
import Link from "next/link";
import {useState} from "react";
import {motion,useReducedMotion} from "motion/react";
import {projects,github} from "@/lib/projects";
import {ProjectVisual} from "./project-visual";
export default function ProjectGrid(){
 const [filter,setFilter]=useState("All");const reduced=useReducedMotion();
 const visible=projects.filter(p=>filter==="All"||filter==="AI & ML"&&["AI engineering","ML research"].includes(p.category)||filter==="Software"&&!["AI engineering","ML research","Data engineering"].includes(p.category)||filter==="Data"&&p.category==="Data engineering");
 return <><div className="work-heading"><div><p className="eyebrow">Selected work</p><h2>Projects.</h2></div><div className="filters" aria-label="Filter projects">{["All","Software","AI & ML","Data"].map(x=><button key={x} aria-pressed={x===filter} className={x===filter?"selected":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div><div className="project-grid">{visible.map(p=><motion.article key={p.slug} initial={reduced?false:{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:0.25}} className="project-card"><Link className="project-main" href={`/projects/${p.slug}/`}><ProjectVisual project={p}/><div className="project-meta"><span>{p.category}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.subtitle}</p></Link><div className="project-bottom"><div className="mini-stack">{p.stack.slice(0,3).map(s=><span key={s}>{s}</span>)}</div><div className="project-links"><Link href={`/projects/${p.slug}/`}>Case study</Link><a href={`${github}/${p.repo}`} target="_blank" rel="noreferrer">Code</a>{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live</a>}</div></div></motion.article>)}</div></>
}
