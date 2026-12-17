import Link from "next/link";
import {github,linkedin,email} from "@/lib/projects";
export function Footer(){return <footer><div className="footer-inner"><Link href="/" className="wordmark"><span className="mark">pd.</span>Pranjal Dubey</Link><div className="footer-links"><a href={github} target="_blank" rel="noreferrer">GitHub</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${email}`}>Email</a></div><span className="muted">Lucknow, India</span></div></footer>}
