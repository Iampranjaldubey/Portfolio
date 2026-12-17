"use client";
import {useState} from "react";

const descriptions:Record<string,string[]>={
 "1erp":["Operators save entries locally in IndexedDB, so the register remains usable when connectivity is lost.","The push and pull API synchronizes local entries with server-side records when a connection is available.","Server-side validation checks submitted records and enforces business rules.","PostgreSQL stores shared records; row-level security isolates organisations."],
 gradeai:["Professors provide course materials and rubrics; students submit work for assessment.","Uploaded files are stored separately from application records and made available for evaluation.","Celery workers perform parsing, embedding and retrieval asynchronously.","ChromaDB retrieves relevant material, and Gemini drafts rubric-based feedback using that context.","The backend validates criterion scores and computes totals. Professors review results before release."],
 "hindi-qlora":["Hindi instruction examples form the dataset for the adaptation experiment.","The dataset is cleaned and split at prompt level to separate training from evaluation.","The quantized Qwen base model is adapted with LoRA on a single T4 GPU, comparing ranks and dataset sizes.","Saved generations on held-out prompts allow reproducible comparisons between configurations.","Judge scores and blind ratings assess output quality; the case study documents the limits of the evaluation."],
 libraflow:["The Next.js frontend uses a backend-for-frontend proxy for same-origin API calls and sessions.","Spring Boot handles circulation, authorisation and book operations through REST endpoints.","A JPA version field detects conflicting writes, with retries in fresh transactions.","MySQL persists circulation records, and Flyway manages schema migrations."],
 presensync:["The student device scans the QR code, captures location and computes a face descriptor.","FastAPI receives the check-in request and applies the server-side verification flow.","The server checks the rotating signed token, proximity and descriptor before accepting a check-in.","A database uniqueness constraint prevents duplicate attendance marks under concurrency."],
 realgrowth:["Economic data enters the pipeline from multiple CSV sources.","ETL maps inconsistent country names to canonical ISO3 identifiers and joins observations.","Missing data remains missing; implausible transitions are flagged and derived indicators calculated.","SQLite stores the processed country-level warehouse for reproducible queries.","FastAPI and React expose country comparisons, indicator charts and correlation analysis."]
};

export default function ArchitectureExplorer({slug,steps}:{slug:string;steps:string[]}){
 const [active,setActive]=useState(0);
 return <div className="architecture-explorer">
  <div className="architecture-toolbar"><span>Data flow</span><span>{active+1} / {steps.length}</span></div>
  <div className="architecture-flow">{steps.map((step,i)=><div className="flow-stage" key={step}><button className={active===i?"flow-node active":"flow-node"} onClick={()=>setActive(i)} aria-pressed={active===i}><span className="flow-index">{String(i+1).padStart(2,"0")}</span><span>{step}</span><span aria-hidden="true" className="flow-arrow">↗</span></button>{i<steps.length-1&&<div className={i===active?"flow-connection active":"flow-connection"} aria-hidden="true"><span/></div>}</div>)}</div>
  <div className="flow-detail" aria-live="polite"><strong>{steps[active]}</strong><p>{descriptions[slug]?.[active]??steps[active]}</p></div>
  <div className="flow-controls"><button disabled={active===0} onClick={()=>setActive(a=>a-1)}>← Previous</button><button disabled={active===steps.length-1} onClick={()=>setActive(a=>a+1)}>Next step →</button></div>
 </div>
}
