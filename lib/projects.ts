export type Project = {
 slug:string; name:string; subtitle:string; category:string; year:string;
 intro:string; image?:string; imageAlt?:string; repo:string; live?:string;
 stack:string[]; facts:{value:string;label:string}[]; problem:string;
 architecture:string[]; decisions:{title:string;body:string}[]; outcome:string; limits:string; contribution?:string;
};
export const projects:Project[]=[
{
slug:"1erp",name:"1ERP",subtitle:"An offline-first ERP for small manufacturers",category:"Product engineering",year:"2026",
intro:"A multilingual shop-floor register for workers, wages, stock and orders — built to work even when connectivity doesn't.",
image:"/images/1erp.jpg",imageAlt:"Actual 1ERP landing page",repo:"BunkarOS",live:"https://1erp.solutions",
stack:["React","TypeScript","Node.js","PostgreSQL","Dexie","PWA","Playwright"],
facts:[{value:"3",label:"Supported languages"},{value:"Offline-first",label:"Architecture"},{value:"Pilot",label:"Product stage"}],
problem:"Small manufacturing units often manage attendance, advances, payroll, raw materials and buyer orders in paper registers. Disconnected records create disputes and make daily operations hard to see.",
architecture:["React PWA + IndexedDB","Push / pull sync API","Node.js validation","PostgreSQL + RLS"],
decisions:[{title:"Offline-first writes",body:"Entries are saved locally in IndexedDB before synchronization, allowing operators to keep working during connection loss."},{title:"Append-only records",body:"Corrections produce new versions or reversal records, preserving a usable audit history rather than silently overwriting financial records."},{title:"Tenant isolation and precise arithmetic",body:"The API enforces access rules through PostgreSQL row-level security. Money uses integer paise and quantities use integer thousandths to reduce rounding drift."}],
outcome:"A deployed, invite-only pilot covering attendance, payroll, stock, orders and worker-facing pay histories. Includes domain, API and end-to-end tests.",
limits:"Currently at pilot stage, with organisations invited by the founders rather than open self-registration.",
},
{
slug:"gradeai",name:"GradeAI",subtitle:"AI-assisted academic assessment with grounded feedback",category:"AI engineering",year:"2026",
intro:"A rubric-based grading platform that retrieves course material, drafts criterion-level feedback and supports professor review before release.",
image:"/images/gradeai.png",imageAlt:"GradeAI evaluation review screen from the repository",repo:"Grade.AI",
stack:["Python","FastAPI","React","PostgreSQL","Redis","Celery","ChromaDB","Gemini","Docker"],
 facts:[{value:"164",label:"Documented backend tests"},{value:"80%",label:"CI coverage gate"},{value:"RAG",label:"Grading approach"}],
problem:"Grading large volumes of submissions is repetitive, but generic AI feedback can be disconnected from course-specific materials. GradeAI aims to keep assessment grounded, auditable and under instructor control.",
architecture:["Course notes + submissions","Object storage","Celery: parse, embed, retrieve","ChromaDB + Gemini","Rubric validation + review"],
decisions:[{title:"The model judges; the server scores",body:"Structured output is matched to rubric criteria, individual scores are bounded, and totals are computed in the backend rather than trusting model arithmetic."},{title:"Asynchronous processing",body:"Parsing, embeddings and grading run in Celery workers, with retries, fallback models and explicit failure states."},{title:"Instructor-controlled release",body:"The platform supports review, override and manual grading; failed evaluations are flagged and cannot be automatically released."}],
outcome:"A full-stack platform with professor and student portals, audit logs, role-scoped access, refresh rotation and Docker-based CI.",
limits:"Agreement with human graders has not yet been measured. Retrieval is vector-only, and deployment infrastructure is documented but not independently verified.",
},
{
slug:"hindi-qlora",name:"Hindi QLoRA",subtitle:"Instruction-tuning a small language model for Hindi",category:"ML research",year:"2026",
intro:"A reproducible experiment studying how adapter rank and dataset size affect Hindi instruction following on a single T4 GPU.",
repo:"Hindi-QLoRA-Instruct",stack:["Python","PyTorch","Transformers","PEFT","bitsandbytes","Qwen2.5","Kaggle"],
facts:[{value:"1.5B",label:"Base model parameters"},{value:"9",label:"Experimental runs"},{value:"150",label:"Held-out prompts"}],
problem:"Small language models are inexpensive to run, but Hindi instruction following can suffer from limited multilingual training and tokenizer inefficiency. This study explores quality versus adaptation cost.",
architecture:["Hindi Aya dataset","Prompt-level split + cleaning","4-bit QLoRA on T4","Held-out generations","LLM judge + blind ratings"],
decisions:[{title:"Parameter-efficient training",body:"Used 4-bit quantization and LoRA adapters targeting linear layers, comparing five ranks and four dataset sizes."},{title:"Reproducible evaluation",body:"Fixed splits, saved generation outputs, logged training memory/time and compared correctness, helpfulness and fluency on 150 held-out prompts."},{title:"Investigating limitations",body:"Measured tokenization and truncation; the Qwen tokenizer averaged 1.09 characters per Hindi token in the training analysis."}],
contribution:"Four-person course project; my documented contributions were the zero-shot baseline, rank-4 and rank-16 runs, smoke test, coordination, documentation, data/tokenizer analysis and final assembly. I maintain the follow-up repository.",
outcome:"The best observed LLM-judge mean increased from 1.63/5 to 2.12/5 at rank 32. The reported comparisons did not show statistically distinguishable gains between ranks 4 and 64.",
limits:"Absolute judged quality remains modest. Near-duplicate prompts and response truncation limit the conclusions; this is experimental research, not a production Hindi model.",
},
{
slug:"libraflow",name:"LibraFlow",subtitle:"Concurrency-safe library circulation",category:"Backend engineering",year:"2026",
intro:"A full-stack library system focused on correctness under contention, secure sessions and a reliable deployment pipeline.",
image:"/images/libraflow.png",imageAlt:"Actual LibraFlow dashboard",repo:"LibraFlow",live:"https://library-management-system-46sl.vercel.app",
stack:["Java","Spring Boot","Spring Security","MySQL","Next.js","TypeScript","Testcontainers","Docker"],
facts:[{value:"65",label:"Documented backend tests"},{value:"12",label:"Concurrent test requests"},{value:"OAuth2",label:"Optional Google sign-in"}],
problem:"Naive circulation logic can issue the final available copy twice when concurrent requests read the same stock count. The project addresses this race and secures circulation workflows.",
architecture:["Next.js BFF","Spring Boot REST API","Optimistic locking + retries","MySQL / Flyway"],
decisions:[{title:"Optimistic locking",body:"A JPA version field prevents conflicting writes. Each retry runs in a fresh transaction to avoid reading a stale persistence context."},{title:"Session security",body:"Refresh tokens rotate and replay revokes the token family. Refresh cookies are HttpOnly, served through a same-origin proxy."},{title:"Testing on real MySQL",body:"Testcontainers exercise the database migration and concurrency behaviour; CI builds containers and runs a composed smoke test."}],
outcome:"Book circulation, user roles, receipts and authentication with a deployed read-only visitor demo.",
limits:"The in-memory rate limiter is intended for one API instance; scaling horizontally would require a shared store or edge limiter.",
},
{
slug:"presensync",name:"PresenSync",subtitle:"Attendance with layered verification",category:"Full-stack engineering",year:"2026",
intro:"A classroom attendance platform combining signed rotating QR codes, geofencing and face descriptor verification.",
image:"/images/presensync.png",imageAlt:"Actual PresenSync live teacher session",repo:"Presen_Sync",
stack:["FastAPI","React","TypeScript","PostgreSQL","TensorFlow.js","Docker"],
facts:[{value:"15 sec",label:"QR rotation interval"},{value:"46",label:"Documented backend tests"},{value:"3",label:"User roles"}],
problem:"Static attendance links can circulate outside a classroom, and manual registers do not scale well. PresenSync combines multiple checks before recording a student's attendance.",
architecture:["Phone: QR + location + face","FastAPI check-in","Token + proximity + descriptor checks","PostgreSQL unique attendance"],
decisions:[{title:"Signed rotating codes",body:"HMAC-signed QR tokens are verified on the server against a short time window, without storing individual tokens."},{title:"Database-enforced uniqueness",body:"A unique constraint prevents duplicate marks even when check-ins race."},{title:"Privacy-conscious face capture",body:"The application processes face capture on the device and submits a numerical descriptor rather than uploading images."}],
outcome:"Student, teacher and administrator workflows with attendance reporting, exports and tests for expired/forged codes and concurrent check-ins.",
limits:"Browser GPS and face descriptors can be spoofed by a modified client. The system deters casual proxy attendance, not every determined attack.",
},
{
slug:"realgrowth",name:"RealGrowth",subtitle:"Making economic indicators easier to explore",category:"Data engineering",year:"2026",
intro:"An economic analytics platform that combines country-level data with a reproducible ETL pipeline, transparent quality flags and correlation analysis.",
repo:"RealGrowth",stack:["Python","FastAPI","SQLite","React","TypeScript","Chart.js","pytest"],
facts:[{value:"218",label:"Country coverage"},{value:"26k+",label:"Documented warehouse observations"},{value:"130+",label:"Documented backend tests"}],
problem:"Economic time series can contain missing values, inconsistent country labels and extreme results caused by upstream imputation. An attractive chart is misleading when the underlying observations are not trustworthy.",
architecture:["CSV sources","ETL + ISO country registry","Quality checks + derived indicators","SQLite warehouse","FastAPI / React explorer"],
decisions:[{title:"Canonical country identifiers",body:"Country names from multiple sources are mapped to ISO3 identifiers before joining records."},{title:"Transparent data quality",body:"Missing observations remain missing, and suspicious wage-growth transitions are flagged and excluded using documented plausibility rules."},{title:"Statistics alongside charts",body:"Correlation analysis includes sample size, regression, p-value and confidence intervals to help readers interpret relationships."}],
outcome:"A typed data service and interactive country/indicator explorer, with reproducible ingestion and a dedicated data-quality report.",
limits:"The original upstream data contains imputation that cannot be fully reversed. The rejection threshold is a heuristic, not proof that an individual observation is false.",
}
];
export const github = "https://github.com/Iampranjaldubey";
export const linkedin = "https://www.linkedin.com/in/pranjal-dubey-51a907327/";
export const email = "su-24098@sitare.org";
export const skillGroups = [
 {title:"Languages",skills:["Python","Java","TypeScript","JavaScript","SQL","C"]},
 {title:"Backend & data",skills:["FastAPI","Spring Boot","Node.js","PostgreSQL","MySQL","Redis","SQLite","Celery","REST APIs"]},
 {title:"AI & ML",skills:["PyTorch","Hugging Face","QLoRA / PEFT","RAG","ChromaDB","Gemini","scikit-learn"]},
 {title:"Frontend & infrastructure",skills:["React","Next.js","Tailwind CSS","Docker","GitHub Actions","pytest","JUnit","Playwright","Linux"]}
];
