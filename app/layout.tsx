import type {Metadata} from "next";
import {Header} from "@/components/header";
import {Footer} from "@/components/footer";
import "./globals.css";
export const metadata:Metadata={title:{default:"Pranjal Dubey — Full-Stack & AI Engineer",template:"%s — Pranjal Dubey"},description:"Computer science undergraduate building practical full-stack systems, reliable backend services and AI-powered applications.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
