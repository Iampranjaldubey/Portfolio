"use client";
import {useState} from "react";

const nodes=[
 {name:"React",mark:"UI",x:50,y:12,description:"Frontend · React and TypeScript"},
 {name:"FastAPI",mark:"API",x:82,y:30,description:"Backend · Python services and REST APIs"},
 {name:"PostgreSQL",mark:"DB",x:82,y:70,description:"Data · Relational models and integrity"},
 {name:"Docker",mark:"OPS",x:50,y:88,description:"Infrastructure · Containers and CI/CD"},
 {name:"PyTorch",mark:"ML",x:18,y:70,description:"Machine learning · Fine-tuning and evaluation"},
 {name:"Spring Boot",mark:"JVM",x:18,y:30,description:"Backend · Java and transactional systems"}
];
export default function HeroVisual(){
 const [active,setActive]=useState(0);
 return <div className="hero-visual" onPointerMove={e=>{if(e.pointerType!=="mouse")return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mx",`${e.clientX-r.left}px`);e.currentTarget.style.setProperty("--my",`${e.clientY-r.top}px`);}}>
  <div className="visual-heading"><span>Engineering toolkit</span><span className="visual-indicator"><i/>Interactive</span></div>
  <div className="network-map">
   <svg className="network-edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="50" rx="32" ry="38" fill="none" className="network-orbit"/>{nodes.map((node,i)=><g key={node.name}><line x1="50" y1="50" x2={node.x} y2={node.y} className={active===i?"network-line active":"network-line"}/>{i===active&&<line x1="50" y1="50" x2={node.x} y2={node.y} className="network-pulse"/>}</g>)}</svg>
   <div className="network-core" aria-hidden="true"><span>PD<span className="period">.</span></span></div>
   {nodes.map((node,i)=><button key={node.name} className={active===i?"network-node active":"network-node"} style={{left:`${node.x}%`,top:`${node.y}%`}} aria-pressed={active===i} aria-label={node.name} onClick={()=>setActive(i)} onFocus={()=>setActive(i)} onPointerEnter={()=>setActive(i)}><span>{node.mark}</span><small>{node.name}</small></button>)}
  </div>
  <div className="network-detail" aria-live="polite"><span className="availability-dot"/>{nodes[active].description}</div>
 </div>
}
