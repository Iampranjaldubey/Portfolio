"use client";
import {useEffect,useState} from "react";
import {github} from "@/lib/projects";

type GitHubEvent={id:string;type:string;created_at:string;repo:{name:string}};
type Activity={days:{date:string;count:number}[];recent:GitHubEvent[];total:number};
const day=(d:Date)=>d.toISOString().slice(0,10);
const labels:Record<string,string>={PushEvent:"Pushed code",PullRequestEvent:"Pull request",CreateEvent:"Created repository or branch",IssuesEvent:"Issue activity",IssueCommentEvent:"Commented",WatchEvent:"Starred",ForkEvent:"Forked",ReleaseEvent:"Release",DeleteEvent:"Deleted branch or tag"};
function formatActivity(events:GitHubEvent[]):Activity{
 const now=new Date(),days=Array.from({length:35},(_,i)=>{const d=new Date(now);d.setUTCDate(d.getUTCDate()-34+i);return {date:day(d),count:0}});
 const byDate=new Map(days.map(d=>[d.date,d]));const recent=events.filter(e=>e.repo?.name&&e.created_at&&byDate.has(e.created_at.slice(0,10)));
 for(const event of recent){const d=byDate.get(event.created_at.slice(0,10));if(d)d.count++}
 return {days,recent:recent.slice(0,4),total:recent.length}
}
export default function GitHubActivity(){
 const [data,setData]=useState<Activity|null>(null),[failed,setFailed]=useState(false);
 useEffect(()=>{
  const controller=new AbortController();
  const key="pd-public-events-v1";
  async function load(){
   try{
    let events:GitHubEvent[]|null=null;
    try{const cached=JSON.parse(sessionStorage.getItem(key)??"null");if(cached&&Date.now()-cached.time<300000&&Array.isArray(cached.events))events=cached.events}catch{}
    if(!events){const response=await fetch("https://api.github.com/users/Iampranjaldubey/events/public?per_page=100",{signal:controller.signal,headers:{Accept:"application/vnd.github+json"}});if(!response.ok)throw new Error("GitHub unavailable");const json=await response.json();if(!Array.isArray(json))throw new Error("Unexpected response");events=json;try{sessionStorage.setItem(key,JSON.stringify({time:Date.now(),events}))}catch{}}
    if(!controller.signal.aborted)setData(formatActivity(events??[]));
   }catch{if(!controller.signal.aborted)setFailed(true)}
  }
  load();return()=>controller.abort();
 },[]);
 return <section className="section github-section">
  <div className="work-heading"><div><p className="eyebrow">Open source</p><h2>On GitHub.</h2></div><a className="text-link" href={github} target="_blank" rel="noreferrer">View GitHub profile ↗</a></div>
  <div className="github-panel">
   <div className="activity-overview"><div className="activity-title"><strong>Recent public activity</strong><span>Past 35 days · latest 100 available events</span></div>
    {data?<><div className="activity-grid" role="group" aria-label="Daily public events, oldest to newest">{data.days.map(d=><div key={d.date} className={`activity-cell level-${Math.min(d.count,4)}`} title={`${d.date}: ${d.count} event${d.count===1?"":"s"}`} aria-label={`${d.date}: ${d.count} events`}/>)}</div><div className="activity-caption"><span>{data.days[0].date.slice(5)} — {data.days[34].date.slice(5)} · UTC</span><span>{data.total} observed event{data.total===1?"":"s"}</span></div></>:<div className="activity-status" role="status">{failed?"GitHub activity is temporarily unavailable. View the profile for recent work.":"Loading public activity…"}</div>}
   </div>
   <div className="activity-recent"><strong>Recent events</strong>{data?.recent.length?data.recent.map(e=><a className="event-link" key={e.id} href={`https://github.com/${e.repo.name}`} target="_blank" rel="noreferrer"><span><b>{e.repo.name.split("/")[1]}</b><small>{labels[e.type]??e.type.replace(/Event$/," activity")}</small></span><time dateTime={e.created_at}>{e.created_at.slice(5,10)}</time></a>):<p className="muted">{data?"No events in the available sample.":failed?"See GitHub for details.":"Checking GitHub…"}</p>}</div>
  </div>
  <p className="activity-note">A snapshot of public events returned by GitHub, not a complete contribution history.</p>
 </section>
}
