// ============================================================
//  DATA — edit these arrays to update the page
//  tags: sec = Cybersecurity, net = Networking, ai = AI & Data,
//        cloud = Cloud & Infrastructure, dev = Software & Databases,
//        med = Medical Technology
// ============================================================
{
const LINKEDIN = "https://www.linkedin.com/in/pradipta-pramatya-049254334/";

const focus = [
  {k:"sec",  t:"Cybersecurity",           p:"CTF competitions, threat detection and monitoring with SIEM and log analysis."},
  {k:"net",  t:"Networking",              p:"Network fundamentals and network security through Cisco Networking Academy."},
  {k:"ai",   t:"AI & Data",               p:"Image-classification models, data analysis and agentic AI with LLMs."},
  {k:"cloud",t:"Cloud & Infrastructure",  p:"Linux, Docker, DNS and monitoring — deploying and running web services reliably."},
  {k:"dev",  t:"Software & Databases",    p:"SQL and Oracle databases, PHP, Java and web development."},
  {k:"med",  t:"Medical Technology",      p:"Clinical decision support for dialysis patients and diabetes classification — tech that supports patient care."}
];

const experience = [
  {role:"2nd Winner", org:"Startup Hackathon 2026", when:"Dec 2026", dur:"Award", meta:"Circular Economy & Waste Innovation · \"AI for Sustainable Planet\"", tags:["ai"], g:0,
   desc:"Placed second in the startup hackathon on circular economy and waste innovation, building on the TechPreneurship course from IT Centrum.",
   stat:["2nd","place · Rp 4,000,000 prize"], skills:["Startups","Pitching","AI for sustainability"]},
  {role:"Cyber Security Analyst (Analis Keamanan Siber)", org:"GEMASTIK XIX 2026", when:"Aug 2026 – Present", dur:"5 mos", meta:"Yogyakarta, Indonesia · On-site", now:1, tags:["sec"], g:2,
   desc:"Capture the Flag competition: finding vulnerabilities and clues across cryptography, web exploitation, digital forensics, reverse engineering and miscellaneous challenges.",
   skills:["Cybersecurity","Cryptography","Web exploitation","Digital forensics","Reverse engineering"]},
  {role:"Data Analyst", org:"Satria Data", when:"May 2026 – Present", dur:"8 mos", meta:"Yogyakarta, Indonesia · Hybrid", now:1, tags:["ai"],
   desc:"Grouped and labelled 20,000 raw photos for accurate scanning, then built an image-scanning model tuned for the best F1 score.",
   stat:["0.9982","highest model score"], skills:["Exploratory data analysis","Statistical data analysis","Statistical analysis"]},
  {role:"Cyber Security Analyst", org:"CyLab Security Academy", when:"Feb 2025 – Present", dur:"1 yr 11 mos", meta:"Formerly picoCTF", now:1, tags:["sec","net"],
   desc:"Threat detection and monitoring with SIEM and log analysis, plus ongoing challenges in web exploitation, cryptography and reverse engineering.",
   skills:["Cybersecurity","SIEM","Log analysis"]},
  {role:"Web Developer · Backend Developer", org:"Universitas Tidar", when:"Feb 2024 – Mar 2024", dur:"2 mos · Part-time", meta:"Yogyakarta, Indonesia", tags:["dev"],
   desc:"Found and fixed bugs on the university's registration website.",
   skills:["Backend development","Debugging"]},
  {role:"Database Engineer", org:"PT Tokopedia", when:"Nov 2023 – Jan 2024", dur:"3 mos · Part-time", meta:"Central Java, Indonesia · Remote", tags:["dev"],
   desc:"Part-time database engineering role.",
   skills:["Databases","Database development"]}
];

const skills = [
  {g:"Cybersecurity", k:"sec", items:[["Cybersecurity","GEMASTIK · CyLab · Cisco · CODEPOLITAN"],["Network security","Cisco Networking Academy"],["SIEM & log analysis","CyLab Security Academy"],["CTF: crypto, web, forensics, reversing","GEMASTIK XIX 2026"]]},
  {g:"Networking", k:"net", items:[["Networking","Cisco Networking Academy"],["Network management","Cisco Networking Academy"]]},
  {g:"AI & Data", k:"ai", items:[["Agentic AI development","NVIDIA"],["Large language models","NVIDIA"],["Computer vision","Satria Data · NUNI × BINUS"],["Exploratory data analysis","Satria Data"],["Statistical analysis","Satria Data"],["Python","HackerRank"]]},
  {g:"Cloud & Infrastructure", k:"cloud", items:[["Linux","Hands-on projects"],["Docker & containers","Hands-on projects"],["Microservices","Hands-on projects"]]},
  {g:"Software & Databases", k:"dev", items:[["SQL / MySQL","HackerRank · Basic & Advanced"],["Oracle Database","Oracle SQL School"],["PHP · Java","Universitas Islam Indonesia"],["HTML · CSS","Google Developers Kejar"],["Problem solving","HackerRank · Dicoding Event"]]},
  {g:"Business & Language", k:"biz", items:[["Startups & startup marketing","IT Centrum"],["English","TOEFL-like test · 533"]]}
];

// img = certificate picture in /img. url = verify link (HackerRank links are built from the id).
const certs = [
  {t:"Building Agentic AI Applications with LLMs", iss:"NVIDIA", kind:"Certificate of Competency", d:"Dec 8, 2026", id:"_QPaZeZsQkOpBkEMGqMktA", url:"https://learn.nvidia.com/certificates?id=_QPaZeZsQkOpBkEMGqMktA", img:"img/nvidia-agentic-ai.jpg", tags:["ai"]},
  {t:"TechPreneurship", iss:"IT Centrum · Universitas Islam Indonesia", short:"IT Centrum", kind:"Course certificate", d:"Dec 18, 2026", id:"ef2f715d7676baabf74f", url:"https://itcentrum.id/certificates/certificate/140/ef2f715d7676baabf74f", img:"img/uii-techpreneurship.jpg", note:"Ideas, market fit and pitch decks — linked to Startup Hackathon 2026 (circular economy & waste innovation).", tags:["biz"]},
  {t:"Basic Cybersecurity", iss:"CODEPOLITAN", kind:"Class certificate · JagoanSiber", d:"Aug 9, 2026", id:"CPJS-CR/2026/VIII/0813", img:"img/codepolitan-cybersecurity.jpg", tags:["sec"]},
  {t:"SQL (Advanced)", iss:"HackerRank", kind:"Skill certification", d:"May 22, 2026", id:"82ACF8FA85E1", img:"img/hr-sql-advanced.jpg", tags:["dev"]},
  {t:"Problem Solving (Basic)", iss:"HackerRank", kind:"Skill certification", d:"May 21, 2026", id:"1F9B9555EB34", img:"img/hr-problem-solving.jpg", tags:["dev"]},
  {t:"SQL (Basic)", iss:"HackerRank", kind:"Skill certification", d:"May 21, 2026", id:"399A76311C93", img:"img/hr-sql-basic.jpg", tags:["dev"]},
  {t:"Python (Basic)", iss:"HackerRank", kind:"Skill certification", d:"May 20, 2026", id:"2AE1B425B65B", img:"img/hr-python.jpg", tags:["dev","ai"]},
  {t:"METC Soft Skill Series #1 — Problem Solving", iss:"Dicoding Event", kind:"Certificate of attendance", d:"May 19, 2026", img:"img/dicoding-metc-problem-solving.jpg", note:"Organised by Microsoft Elevate Training Center.", tags:["dev"]},
  {t:"DevCoach 210: React — Redux Fundamentals", iss:"Dicoding Event", kind:"Certificate of attendance", d:"Oct 3, 2025", img:"img/dicoding-devcoach-react.jpg", tags:["dev"]},
  {t:"IDCamp x Dicoding Live #1 — Your Place in the AI Ecosystem", iss:"Dicoding Event", kind:"Certificate of attendance", d:"Oct 2, 2025", img:"img/dicoding-idcamp-ai.jpg", note:"Organised by Indosat Ooredoo Hutchison Digital Camp.", tags:["ai"]},
  {t:"Introduction to Computer Vision", iss:"NUNI × BINUS University", short:"BINUS", kind:"Certificate of participation", d:"Dec 10, 2024", img:"img/nuni-binus-computer-vision.jpg", note:"NUNI IT Online Seminar Phase #7 — How Machines See the World.", tags:["ai"]},
  {t:"TOEFL Like Test — score 533", iss:"LBA Ganesha Yogyakarta", short:"TOEFL", kind:"Certificate of achievement", d:"Jul 2023", img:"img/toefl-lba-ganesha.jpg", note:"Listening 54 · Structure 56 · Reading 50.", tags:["biz"]}
];
certs.forEach(c=>{if(!c.url&&c.iss==="HackerRank")c.url="https://www.hackerrank.com/certificates/"+c.id.toLowerCase()});

const education = [
  {t:"Universitas Islam Indonesia", s:"Informatics", when:"Sep 2024 – Present", p:"PHP, Java and core informatics coursework.", main:1, tags:["dev"]},
  {t:"Cisco Networking Academy", s:"Cyber/Electronic Operations", when:"Aug 2024 – Present", p:"Modules on cybersecurity and networks: network security and network management.", tags:["net","sec"]},
  {t:"Google Developers Kejar", s:"Basic computer skills", when:"Jul 2023 – Present", p:"Collective innovation website development with HTML and CSS.", tags:["dev"]},
  {t:"Oracle SQL School", s:"PL/SQL, Oracle DBA, GoldenGate, RAC DBA", when:"Training", p:"Oracle SQL Developer and Oracle Database.", tags:["dev"]},
  {t:"freeCodeCamp", s:"Information Technology", when:"Online", p:"Self-paced IT learning.", tags:["dev"]},
  {t:"SMA Negeri 4 Yogyakarta", s:"High school", when:"May 2021 – May 2024", p:"Graduated with grade A.", tags:[]}
];

// GitHub projects (github.com/Dipta-tech). feat = shown as a large card.
const GH="https://github.com/Dipta-tech/";
const projects = [
  {n:"Dialisa Care", repo:"dialisa-care", feat:1, cat:"web", kind:"Clinical decision support · Medical informatics", color:"#0f766e", shot:"img/proj/dialisa-care.png",
   term:"$ cbr --method smc,knn\n<i>&gt; anxiety: low · depression: moderate</i>",
   d:"Case-based reasoning (SMC & k-NN) to detect anxiety and depression in chronic kidney disease patients on hemodialysis. Web prototype with role-based demo, seeded with 42 anonymised research cases.",
   stack:["JavaScript","HTML","CSS","Case-based reasoning"], tags:["med","ai","dev"]},
  {n:"EduFlip", repo:"EduFlip-Course", feat:1, cat:"web", kind:"Flipped-classroom LMS · Infrastructure", color:"#4338ca",
   term:"$ docker compose up -d\n<i>&gt; php · mysql · bind9 · nagios  ✓</i>",
   d:"Learning management system built on the flipped-classroom model, with multiple roles — containerised, with its own DNS server and Nagios monitoring.",
   stack:["PHP 8.2","MySQL 8","Docker","BIND9 DNS","Nagios"], tags:["cloud","dev","net"]},
  {n:"Dead Zone", repo:"Dead-Zone-Pixel-Game", feat:1, cat:"game", kind:"2D zombie survival game · Unity", color:"#7f1d1d", shot:"img/proj/dead-zone.webp",
   term:"> mission 3/3: Reactor\n<i>&gt; boss phase 2 · ammo 24/90</i>",
   d:"Top-down shooter in Unity 6.3 (URP 2D): three room-based missions, seven weapons, Walker/Runner/Tank zombies with flow-field pathfinding and a three-phase Mutant Boss.",
   stack:["C#","Unity 6.3","URP 2D"], tags:["dev"]},
  {n:"Car Price Prediction", repo:"Car-Price-Prediction-with-Supervised-Learning-and-Unsupervised-Learning", cat:"data", d:"Used-car price regression plus clustering-based car segmentation on one dataset — final project, Fundamental Data Science.", lang:"Jupyter Notebook", tags:["ai"]},
  {n:"Diabetes Classification", repo:"Saints-Data", cat:"data", d:"Logistic regression on the Pima Indians Diabetes dataset (768 patients).", lang:"Jupyter Notebook", tags:["ai","med"]},
  {n:"PCA & t-SNE Segmentation", repo:"Dimensionality-Reduction-with-Python", cat:"data", d:"Reducing 17 behavioural features to 2D to find credit-card customer segments.", lang:"Jupyter Notebook", tags:["ai"]},
  {n:"SVM Player Positions", repo:"SVM-Classification", cat:"data", d:"RBF-kernel SVM classifying ~17,000 football players into four positions from their skill attributes.", lang:"Jupyter Notebook", tags:["ai"]},
  {n:"Decision Tree vs Random Forest", repo:"Klasifikasi-Decision-Tree-dan-Random-Forest", cat:"data", d:"Full classification pipeline comparing a single tree with an ensemble.", lang:"Jupyter Notebook", tags:["ai"]}
];
const pcats=[["all","All"],["web","Web & systems"],["data","Data science"],["game","Game"]];

// Google Developer Program badges (g.dev/Pradiptaa). c = medallion colour, i = icon key.
const badges = [
  {t:"Learning", d:"2026-09-26", c:"#34a853", i:"book"},
  {t:"Android Studio — Quail releases", d:"2026-09-17", c:"#3ddc84", i:"android"},
  {t:"Android Studio User", d:"2026-09-17", c:"#3ddc84", i:"android"},
  {t:"Started the Grounded agents with Firebase Data Connect solution", d:"2026-05-21", c:"#ff9100", i:"flame"},
  {t:"Gemini Agent Ready", d:"2026-03-13", c:"#8e6cef", i:"code"},
  {t:"I/O 2026 — Registered", d:"2026-03-13", c:"#4285f4", i:"io"},
  {t:"Google Developer Group discovery", d:"2026-01-22", c:"#ea4335", i:"people"},
  {t:"Code Wiki", d:"2025-09-16", c:"#4285f4", i:"doc"},
  {t:"Google Cloud & NVIDIA community member", d:"2025-08-21", c:"#76b900", i:"chip"},
  {t:"Firebase Studio Developer Community", d:"2025-08-21", c:"#ff6d00", i:"flame"},
  {t:"Tech Equity Collective member", d:"2024-11-27", c:"#fbbc04", i:"star"},
  {t:"Google Cloud Innovator", d:"2024-10-20", c:"#4285f4", i:"cloud"},
  {t:"Joined the Google Developer Program", d:"2024-10-19", c:"#ea4335", i:"flag"}
];
const ICON={
 book:'<path d="M6 8h14a4 4 0 0 1 4 4v20a3 3 0 0 0-3-3H6z" fill="#34a853"/><path d="M42 8H28a4 4 0 0 0-4 4v20a3 3 0 0 1 3-3h15z" fill="#4285f4"/>',
 android:'<path d="M10 30a14 14 0 0 1 28 0z" fill="#3ddc84"/><circle cx="18" cy="24" r="2" fill="#fff"/><circle cx="30" cy="24" r="2" fill="#fff"/><path d="M15 15l-3-5M33 15l3-5" stroke="#3ddc84" stroke-width="2.5" stroke-linecap="round"/><rect x="10" y="32" width="28" height="10" rx="3" fill="#2bb673"/>',
 flame:'<path d="M24 4c3 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 4 3 5 5 5-2-6 0-12 2-17z" fill="#ff9100"/><path d="M24 22c2 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 2 3 2-1-2 0-4 0-6z" fill="#ffc400"/>',
 code:'<rect x="4" y="8" width="40" height="32" rx="6" fill="#8e6cef"/><path d="M19 17l-7 7 7 7M29 17l7 7-7 7" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 io:'<circle cx="14" cy="24" r="9" fill="none" stroke="#4285f4" stroke-width="4"/><rect x="26" y="14" width="4" height="20" rx="2" fill="#ea4335"/><circle cx="38" cy="24" r="6" fill="#fbbc04"/>',
 people:'<circle cx="17" cy="16" r="6" fill="#ea4335"/><circle cx="32" cy="16" r="6" fill="#4285f4"/><path d="M5 38a12 12 0 0 1 24 0z" fill="#ea4335"/><path d="M20 38a12 12 0 0 1 24 0z" fill="#4285f4" opacity=".9"/>',
 doc:'<path d="M12 4h17l9 9v31H12z" fill="#4285f4"/><path d="M29 4v9h9z" fill="#aecbfa"/><path d="M17 22h15M17 28h15M17 34h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 chip:'<rect x="12" y="12" width="24" height="24" rx="4" fill="#76b900"/><rect x="18" y="18" width="12" height="12" rx="2" fill="#fff"/><path d="M18 6v6M24 6v6M30 6v6M18 36v6M24 36v6M30 36v6M6 18h6M6 24h6M6 30h6M36 18h6M36 24h6M36 30h6" stroke="#4a7a00" stroke-width="2.5" stroke-linecap="round"/>',
 star:'<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#fbbc04"/>',
 cloud:'<path d="M14 36a9 9 0 0 1-1-18 12 12 0 0 1 23 2 8 8 0 0 1-1 16z" fill="#4285f4"/><path d="M14 36h21" stroke="#ea4335" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="25" r="4" fill="#fbbc04"/>',
 flag:'<path d="M12 6v38" stroke="#5f6368" stroke-width="3.5" stroke-linecap="round"/><path d="M14 8h24l-6 8 6 8H14z" fill="#ea4335"/>'
};

// Photo gallery (img/doc). size: "tall" | "wide" | "" — tags as above.
const gallery = [
  {src:"img/doc/startup-hackathon-2026.jpg", t:"Startup Hackathon 2026", s:"2nd Winner — Circular Economy & Waste Innovation", pos:"50% 70%", size:"tall", tags:["ai"]},
  {src:"img/doc/nvidia-dli-workshop.jpg", t:"NVIDIA Deep Learning Institute", s:"Workshop where I earned the Agentic AI certificate · Dec 8, 2026", pos:"50% 35%", size:"tall", tags:["ai"]},
  {src:"img/doc/gemastik-2026.jpg", t:"GEMASTIK XIX 2026", s:"With my team at the preliminary-round finalisation, Yogyakarta", pos:"50% 62%", size:"tall", tags:["sec"]}
];

// Names that scroll under the hero
const marquee = ["NVIDIA","HackerRank","Cisco Networking Academy","CyLab Security Academy","GEMASTIK XIX","Google Developer Program","Dicoding","CODEPOLITAN","BINUS University","Universitas Islam Indonesia","Docker","Linux","Unity","Python","SQL"];

// ============================================================
//  RENDER
// ============================================================
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T=a=>a.join(" ");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(pointer: fine)").matches;


$("nBadge").textContent=badges.length;$("bTotal").textContent=badges.length;
// hero totals (more than are shown below) — edit these numbers
const PROJ_TOTAL="38", CERT_TOTAL="75+", OLYMPIAD_TOTAL="42";
$("nProj").textContent=PROJ_TOTAL;$("nCert").textContent=CERT_TOTAL;$("nOly").textContent=OLYMPIAD_TOTAL;

// marquee (second copy is decorative so the loop is seamless)
const mq=marquee.map(m=>`<span>${esc(m)}</span>`).join("");
$("track").innerHTML=mq+`<span aria-hidden="true" style="display:contents">${mq}</span>`;

const count=k=>projects.filter(x=>x.tags.includes(k)).length+experience.filter(x=>x.tags.includes(k)).length+certs.filter(x=>x.tags.includes(k)).length+education.filter(x=>x.tags.includes(k)).length+(skills.find(s=>s.k===k)?.items.length||0);
$("tiles").innerHTML=focus.map(f=>{const n=count(f.k);return `<button class="tile spot" data-k="${f.k}" aria-pressed="false"><b>${esc(f.t)}</b><p>${esc(f.p)}</p><span class="n">${n?n+" related items →":"Exploring now"}</span></button>`}).join("");

$("tl").innerHTML=experience.map((x,i)=>`<li id="exp-${i}" class="${x.now?"now":""}" data-tags="${T(x.tags)}">
  <div class="when"><b>${esc(x.when)}</b><small>${esc(x.dur)}</small></div>
  <div class="rail"><span class="dot"></span></div>
  <div class="body"><h3>${esc(x.role)}${x.now?'<span class="now-badge">Current</span>':""}</h3>
    <p class="org">${esc(x.org)}</p><p class="meta">${esc(x.meta)}</p><p class="desc">${esc(x.desc)}</p>
    ${x.stat?`<div class="stat"><strong>${esc(x.stat[0])}</strong><span>${esc(x.stat[1])}</span></div>`:""}
    <div class="pills">${x.skills.map(s=>`<span class="pill">${esc(s)}</span>`).join("")}</div></div>
  ${x.g!=null?`<button class="xpic" data-g="${x.g}" aria-label="View photo: ${esc(gallery[x.g].t)}"><img src="${gallery[x.g].src}" alt="" loading="lazy" style="object-position:${gallery[x.g].pos||"50% 50%"}"><span>Photo</span></button>`:""}</li>`).join("");

$("skg").innerHTML=skills.map(s=>`<section data-tags="${s.k}"><h3>${esc(s.g)}</h3><ul>${s.items.map(([n,src])=>`<li>${esc(n)}<small>${esc(src)}</small></li>`).join("")}</ul></section>`).join("");

$("edu").innerHTML=education.map(e=>`<article class="spot ${e.main?"main":""}" data-tags="${T(e.tags)}"><span class="when">${esc(e.when)}</span><h3>${esc(e.t)}</h3><p><b>${esc(e.s)}</b></p><p>${esc(e.p)}</p></article>`).join("");

// ---- projects
const LC={"Jupyter Notebook":"#da5b0b"};
const pid=x=>"proj-"+x.repo.toLowerCase();
$("feat").innerHTML=projects.filter(x=>x.feat).map(x=>`<article id="${pid(x)}" class="proj spot" data-tags="${T(x.tags)}" data-cat="${x.cat}" style="--pc:${x.color}">
  ${x.shot?`<button class="art pic" data-shot="${x.shot}" data-n="${esc(x.n)}" aria-label="View ${esc(x.n)} screenshot"><img src="${x.shot}" alt="${esc(x.n)} screenshot" loading="lazy"><b>${esc(x.n)}</b></button>`:`<div class="art"><div class="term">${x.term}</div><b>${esc(x.n)}</b></div>`}
  <div class="pb"><span class="kind">${esc(x.kind)}</span><p>${esc(x.d)}</p>
  <div class="stack">${x.stack.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
  <div class="acts"><a class="btn p" href="${GH+x.repo}" target="_blank" rel="noopener">View code ↗</a><small>github.com/Dipta-tech/${esc(x.repo)}</small></div></div></article>`).join("");
$("mini").innerHTML=projects.filter(x=>!x.feat).map(x=>`<a id="${pid(x)}" class="spot" href="${GH+x.repo}" target="_blank" rel="noopener" data-tags="${T(x.tags)}" data-cat="${x.cat}"><b>${esc(x.n)}</b><p>${esc(x.d)}</p><span class="lang" style="--lc:${LC[x.lang]||"#888"}">${esc(x.lang)} · View ↗</span></a>`).join("");
let pc="all";
const drawPBar=()=>$("pbar").innerHTML=pcats.map(([k,l])=>`<button class="chip" data-c="${k}" aria-pressed="${k===pc}">${l}<em>${k==="all"?projects.length:projects.filter(x=>x.cat===k).length}</em></button>`).join("");
const setCat=c=>{pc=c;drawPBar();document.querySelectorAll("[data-cat]").forEach(el=>el.classList.toggle("hide",pc!=="all"&&el.dataset.cat!==pc))};
$("pbar").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b)setCat(b.dataset.c)});
drawPBar();

// ---- gallery
$("gal").innerHTML=gallery.map((g,i)=>`<button class="${g.size||""}" data-g="${i}" id="gal-${i}" data-tags="${T(g.tags)}" aria-label="Open photo: ${esc(g.t)}"><img src="${g.src}" alt="${esc(g.t)} — ${esc(g.s)}" loading="lazy" style="object-position:${g.pos||"50% 50%"}"><span class="gc"><b>${esc(g.t)}</b><small>${esc(g.s)}</small></span></button>`).join("");

// ---- Google Developer badges
const BM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const bdate=s=>{const[y,m,d]=s.split("-").map(Number);return `${BM[m-1]} ${d}, ${y}`};
const latest=badges.reduce((a,b)=>a.d>b.d?a:b).d;
let bs="new";
const drawBadges=()=>{
  const list=[...badges].sort((a,b)=>bs==="az"?a.t.localeCompare(b.t):bs==="old"?a.d.localeCompare(b.d):b.d.localeCompare(a.d));
  $("blist").innerHTML=list.map(b=>`<div class="badge tilt" id="badge-${badges.indexOf(b)}" style="--bc:${b.c}">${b.d===latest?'<span class="new">Latest</span>':""}<div class="med"><svg viewBox="0 0 48 48" aria-hidden="true">${ICON[b.i]}</svg></div><b>${esc(b.t)}</b><small>${bdate(b.d)}</small></div>`).join("");
  document.querySelectorAll("#bsort .chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.s===bs));
};
$("bsort").addEventListener("click",e=>{const c=e.target.closest(".chip");if(!c)return;bs=c.dataset.s;drawBadges()});
drawBadges();
const years={};badges.forEach(b=>{const y=b.d.slice(0,4);years[y]=(years[y]||0)+1});
const ymax=Math.max(...Object.values(years)),ycol=["#4285f4","#34a853","#fbbc04","#ea4335"];
$("byears").innerHTML=Object.keys(years).sort().map((y,i)=>`<div><span>${y}</span><i data-w="${years[y]/ymax*100}" style="--yc:${ycol[i%4]}"></i><span>${years[y]}</span></div>`).join("");
const grow=()=>document.querySelectorAll("#byears i").forEach(i=>i.style.width=i.dataset.w+"%");
const yo=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){grow();yo.disconnect()}});yo.observe($("byears"));setTimeout(grow,2500);

// ---- certificates: search + issuer chips
const issuerOf=c=>c.short||c.iss;
const issuers=["All",...new Set(certs.map(issuerOf))];
let iss="All",shown=certs;
const drawIBar=()=>$("ibar").innerHTML=issuers.map(n=>`<button class="chip" data-i="${esc(n)}" aria-pressed="${n===iss}">${esc(n)}<em>${n==="All"?certs.length:certs.filter(c=>issuerOf(c)===n).length}</em></button>`).join("");
const drawCerts=()=>{
  const q=$("q").value.trim().toLowerCase();
  shown=certs.filter(c=>(iss==="All"||issuerOf(c)===iss)&&(!q||[c.t,c.iss,c.kind,c.d,c.note||""].join(" ").toLowerCase().includes(q)));
  $("empty").hidden=shown.length>0;
  $("grid").innerHTML=shown.map((c,k)=>{
    const lbl=esc(issuerOf(c));
    const pic=c.img
      ?`<button class="pic" data-k="${k}" aria-label="View ${esc(c.t)} certificate"><img src="${c.img}" alt="${esc(c.t)} certificate" loading="lazy"><span class="lg">${lbl}</span></button>`
      :`<div class="pic"><div class="cover"><b>${esc(c.t)}</b><span>${esc(c.iss)}</span></div><span class="lg">${lbl}</span></div>`;
    return `<article class="card spot" id="cert-${certs.indexOf(c)}" data-tags="${T(c.tags)}">${pic}
    <div class="body"><span class="iss">${esc(c.iss)}</span><h3>${esc(c.t)}</h3>${c.note?`<p class="note">${esc(c.note)}</p>`:""}
    <dl><dt>Type</dt><dd>${esc(c.kind)}</dd><dt>Issued</dt><dd>${esc(c.d)}</dd>${c.id?`<dt>ID</dt><dd>${esc(c.id)}</dd>`:""}</dl>
    <div class="acts">${c.img?`<button class="btn p" data-k="${k}">View</button>`:""}${c.url?`<a class="btn" href="${esc(c.url)}" target="_blank" rel="noopener">Verify ↗</a>`:""}</div></div></article>`}).join("");
  applyLens();
};
$("ibar").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;iss=b.dataset.i;drawIBar();drawCerts()});
drawIBar();

// ---- focus lens: dims everything not tagged with the chosen area
let lens=null;
function applyLens(){
  document.querySelectorAll("[data-tags]").forEach(el=>{
    const hit=lens&&el.dataset.tags.split(" ").includes(lens);
    el.classList.toggle("dim",!!lens&&!hit);
    el.classList.toggle("lit",!!hit);
  });
  document.querySelectorAll(".tile").forEach(t=>t.setAttribute("aria-pressed",t.dataset.k===lens));
  $("lensbar").hidden=!lens;
  if(lens)$("lensName").textContent=focus.find(f=>f.k===lens).t;
}
const setLens=k=>{lens=k;applyLens()};
$("tiles").addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t)return;setLens(lens===t.dataset.k?null:t.dataset.k);if(lens)$("experience").scrollIntoView()});
$("lensClear").addEventListener("click",()=>setLens(null));
$("q").addEventListener("input",drawCerts);
drawCerts();

// ---- lightbox, shared by certificates and gallery photos
const dlg=$("dlg");let pics=[],cur=0;
const show=i=>{cur=(i+pics.length)%pics.length;const p=pics[cur];$("dimg").src=p.src;$("dimg").alt=p.alt;$("dt").textContent=p.t;$("ds").textContent=p.s;$("dc").textContent=pics.length>1?`${cur+1} / ${pics.length}`:"";$("dp").hidden=$("dn").hidden=pics.length<2};
const openBox=(list,i)=>{pics=list;show(i);try{dlg.showModal()}catch(_){dlg.setAttribute("open","")}};
$("grid").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;const withImg=shown.filter(c=>c.img);openBox(withImg.map(c=>({src:c.img,alt:c.t+" certificate",t:c.t,s:c.iss+" · "+c.d})),withImg.indexOf(shown[+b.dataset.k]))});
const galBox=e=>{const b=e.target.closest("[data-g]");if(!b)return;openBox(gallery.map(g=>({src:g.src,alt:g.t+" — "+g.s,t:g.t,s:g.s})),+b.dataset.g)};
$("gal").addEventListener("click",galBox);
$("feat").addEventListener("click",e=>{const b=e.target.closest("[data-shot]");if(!b)return;const list=projects.filter(x=>x.shot);openBox(list.map(x=>({src:x.shot,alt:x.n+" screenshot",t:x.n,s:x.kind})),list.findIndex(x=>x.shot===b.dataset.shot))});$("tl").addEventListener("click",galBox);
$("dx").onclick=()=>dlg.close();$("dp").onclick=()=>show(cur-1);$("dn").onclick=()=>show(cur+1);
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});

// ---- rotating focus word in the hero
const words=["cybersecurity","networking","AI & data","cloud computing","medical technology"];
if(!reduce){let w=0,i=words[0].length,del=true;const rot=$("rot");
  const tick=()=>{if(del){i--;if(i<=0){del=false;w=(w+1)%words.length}}else{i++;if(i>=words[w].length){del=true;rot.textContent=words[w];return setTimeout(tick,1800)}}rot.textContent=words[w].slice(0,Math.max(i,0));setTimeout(tick,del?40:70)};
  setTimeout(tick,1800)}

// ---- hero numbers count up once on load
if(!reduce)document.querySelectorAll(".figs strong[id]").forEach(el=>{const n=parseInt(el.textContent),suf=el.textContent.replace(/^\d+/,""),t0=performance.now();
  const step=t=>{const p=Math.min((t-t0)/900,1);el.textContent=Math.round(n*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});

// ---- hero parallax: cards drift with the pointer
const stage=$("stage");
if(fine&&!reduce){stage.addEventListener("pointermove",e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  stage.querySelectorAll("[data-depth]").forEach(el=>{const d=+el.dataset.depth;el.style.transform=`translate(${x*d}px,${y*d}px)`})});
  stage.addEventListener("pointerleave",()=>stage.querySelectorAll("[data-depth]").forEach(el=>el.style.transform=""))}

// ---- spotlight follows the pointer; badges tilt
if(fine){document.addEventListener("pointermove",e=>{const s=e.target.closest(".spot,.tilt");if(!s)return;const r=s.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  s.style.setProperty("--mx",x+"px");s.style.setProperty("--my",y+"px");
  if(!reduce&&s.classList.contains("tilt"))s.style.transform=`perspective(700px) rotateX(${(.5-y/r.height)*14}deg) rotateY(${(x/r.width-.5)*14}deg) translateY(-6px)`});
  document.addEventListener("pointerout",e=>{const s=e.target.closest(".tilt");if(s&&!s.contains(e.relatedTarget))s.style.transform=""})}

// ---- scroll progress + back to top
const prog=$("prog"),totop=$("totop");
const onScroll=()=>{const h=document.documentElement,p=h.scrollTop/((h.scrollHeight-h.clientHeight)||1);prog.style.transform=`scaleX(${p})`;totop.classList.toggle("on",h.scrollTop>700);totop.style.setProperty("--off",100-p*100)};
addEventListener("scroll",onScroll,{passive:true});onScroll();
totop.onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});

// ---- copy profile link + toast
const toast=m=>{const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),2200)};
const copy=async(txt,msg)=>{try{await navigator.clipboard.writeText(txt);toast(msg)}catch(_){toast(txt)}};
$("copyLink").addEventListener("click",()=>copy(LINKEDIN,"LinkedIn link copied"));

// ---- jump to an element and flash it
const jump=id=>{const el=$(id);if(!el)return;if(el.classList.contains("hide"))setCat("all");if(lens&&el.classList.contains("dim"))setLens(null);
  el.scrollIntoView({behavior:reduce?"auto":"smooth",block:id.includes("-")?"center":"start"});el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash")};

// ---- command palette (Ctrl/⌘ K or /)
const SECT=[["about","About me"],["focus","What I focus on"],["experience","Experience"],["projects","Projects"],["gallery","In the field"],["skills","Skills"],["certs","Licenses & certifications"],["badges","Google Developer badges"],["education","Education & training"]];
const kitems=[
  ...SECT.map(([id,t])=>({t,s:"Section",ic:"§",go:()=>jump(id)})),
  ...experience.map((x,i)=>({t:x.role,s:x.org+" · "+x.when,ic:"XP",go:()=>jump("exp-"+i)})),
  ...projects.map(x=>({t:x.n,s:"Project · "+(x.kind||x.lang),ic:"PR",go:()=>jump(pid(x))})),
  ...certs.map((c,i)=>({t:c.t,s:"Certificate · "+c.iss+" · "+c.d,ic:"CE",go:()=>{iss="All";$("q").value="";drawIBar();drawCerts();jump("cert-"+i)}})),
  ...badges.map((b,i)=>({t:b.t,s:"Google Developer badge · "+bdate(b.d),ic:"G",go:()=>jump("badge-"+i)})),
  ...gallery.map((g,i)=>({t:g.t,s:"Photo · "+g.s,ic:"PH",go:()=>jump("gal-"+i)})),
  ...focus.map(f=>({t:"Highlight "+f.t,s:"Focus lens",ic:"◎",go:()=>{setLens(f.k);jump("experience")}})),
  {t:"Open GitHub",s:"github.com/Dipta-tech",ic:"↗",go:()=>open("https://github.com/Dipta-tech","_blank","noopener")},
  {t:"Open LinkedIn",s:"linkedin.com/in/pradipta-pramatya",ic:"↗",go:()=>open(LINKEDIN,"_blank","noopener")},
  {t:"Open Google Developer profile",s:"g.dev/Pradiptaa",ic:"↗",go:()=>open("https://g.dev/Pradiptaa","_blank","noopener")},
  {t:"Copy LinkedIn link",s:"Copies the profile URL",ic:"⧉",go:()=>copy(LINKEDIN,"LinkedIn link copied")}
];
const cmdk=$("cmdk"),kq=$("kq"),kl=$("kl");let kres=[],ksel=0;
const drawK=()=>{const q=kq.value.trim().toLowerCase();
  kres=(q?kitems.filter(it=>(it.t+" "+it.s).toLowerCase().includes(q)):kitems.slice(0,9)).slice(0,40);ksel=Math.min(ksel,Math.max(kres.length-1,0));
  kl.innerHTML=kres.length?kres.map((it,i)=>`<li role="option" id="ko-${i}" data-i="${i}" aria-selected="${i===ksel}"><span class="ki">${esc(it.ic)}</span><span><b>${esc(it.t)}</b><small>${esc(it.s)}</small></span>${i===ksel?"<em>Enter ↵</em>":""}</li>`).join(""):`<li class="none">Nothing found for “${esc(kq.value)}”</li>`;
  kq.setAttribute("aria-activedescendant","ko-"+ksel);$("ko-"+ksel)?.scrollIntoView({block:"nearest"})};
const openK=()=>{kq.value="";ksel=0;drawK();try{cmdk.showModal()}catch(_){cmdk.setAttribute("open","")}kq.focus()};
const runK=i=>{const it=kres[i];if(!it)return;cmdk.close();it.go()};
$("openK").onclick=openK;
kq.addEventListener("input",()=>{ksel=0;drawK()});
kq.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();ksel=(ksel+1)%Math.max(kres.length,1);drawK()}
  else if(e.key==="ArrowUp"){e.preventDefault();ksel=(ksel-1+kres.length)%Math.max(kres.length,1);drawK()}
  else if(e.key==="Enter"){e.preventDefault();runK(ksel)}});
kl.addEventListener("click",e=>{const li=e.target.closest("[data-i]");if(li)runK(+li.dataset.i)});
cmdk.addEventListener("click",e=>{if(e.target===cmdk)cmdk.close()});
addEventListener("keydown",e=>{const typing=/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"");
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();cmdk.open?cmdk.close():openK()}
  else if(e.key==="/"&&!typing&&!cmdk.open){e.preventDefault();openK()}});

// ---- terminal
const tout=$("tout"),tin=$("tin");const hist=[];let hi=0;
const say=h=>{tout.insertAdjacentHTML("beforeend",h+"\n");tout.scrollTop=tout.scrollHeight};
const CMD={
  help:()=>`<span class="m">commands:</span> whoami · focus · experience · projects · certs · badges · skills · contact · goto &lt;section&gt; · clear`,
  whoami:()=>`Pradipta Pramatya Panhar (Dipta)\nInformatics student @ Universitas Islam Indonesia, Yogyakarta\n<span class="m">cybersecurity · networking · AI · cloud · medical tech</span>`,
  focus:()=>focus.map(f=>`<span class="c">${f.k.padEnd(6)}</span>${esc(f.t)}`).join("\n")+`\n<span class="m">try: focus sec</span>`,
  experience:()=>experience.map(x=>`<span class="c">${esc(x.when.padEnd(20))}</span>${esc(x.role.split(" (")[0])} <span class="m">@ ${esc(x.org)}</span>`).join("\n"),
  projects:()=>projects.map(x=>`<span class="c">▸</span> ${esc(x.n)} <span class="m">— ${esc(x.kind||x.lang)}</span>`).join("\n"),
  certs:()=>`<span class="g">${certs.length} certificates</span>\n`+certs.map(c=>`  ${esc(c.t)} <span class="m">· ${esc(issuerOf(c))}</span>`).join("\n"),
  badges:()=>`<span class="g">${badges.length} Google Developer badges</span> <span class="m">· latest: ${esc(badges.find(b=>b.d===latest).t)}</span>`,
  skills:()=>skills.map(s=>`<span class="c">${esc(s.g)}</span>: ${s.items.map(i=>esc(i[0])).join(", ")}`).join("\n"),
  contact:()=>`linkedin  <a href="${LINKEDIN}" target="_blank" rel="noopener">pradipta-pramatya</a>\ngithub    <a href="https://github.com/Dipta-tech" target="_blank" rel="noopener">Dipta-tech</a>\ng.dev     <a href="https://g.dev/Pradiptaa" target="_blank" rel="noopener">Pradiptaa</a>`,
  sudo:()=>`<span class="c">permission denied:</span> nice try 😉 — but I do report bugs responsibly.`,
  ls:()=>SECT.map(s=>s[0]).join("  ")
};
const run=raw=>{const line=raw.trim();if(!line)return;hist.push(line);hi=hist.length;
  say(`<span class="c">$</span> ${esc(line)}`);const [c,...a]=line.toLowerCase().split(/\s+/);
  if(c==="clear"){tout.innerHTML="";return}
  if(c==="goto"||c==="cd"){const id=SECT.find(s=>s[0]===a[0]||s[1].toLowerCase().startsWith(a[0]||"-"))?.[0];if(id){say(`<span class="m">→ jumping to ${id}</span>`);jump(id)}else say(`<span class="m">sections:</span> `+CMD.ls());return}
  if(c==="focus"&&a[0]){const f=focus.find(f=>f.k===a[0]);if(f){setLens(f.k);say(`<span class="g">✓</span> highlighting ${esc(f.t)} across the page`)}else say("unknown area — try: "+focus.map(f=>f.k).join(", "));return}
  say(CMD[c]?CMD[c]():`command not found: ${esc(c)} <span class="m">— type help</span>`)};
$("tform").addEventListener("submit",e=>{e.preventDefault();run(tin.value);tin.value=""});
tin.addEventListener("keydown",e=>{if(e.key==="ArrowUp"&&hist.length){e.preventDefault();hi=Math.max(hi-1,0);tin.value=hist[hi]}if(e.key==="ArrowDown"&&hist.length){e.preventDefault();hi=Math.min(hi+1,hist.length);tin.value=hist[hi]||""}});
$("tchips").innerHTML=["whoami","projects","certs","focus sec","contact"].map(c=>`<button type="button">${c}</button>`).join("");
$("tchips").addEventListener("click",e=>{const b=e.target.closest("button");if(b)run(b.textContent)});
say(`<span class="g">Welcome!</span> This terminal answers questions about me.\n<span class="m">Type</span> help <span class="m">or tap a command below.</span>`);
run("whoami");

// ---- highlight current section in the nav
const navs=[...document.querySelectorAll("nav .links a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navs.forEach(a=>{const on=a.getAttribute("href")==="#"+e.target.id;a.classList.toggle("on",on);if(on){const L=a.parentElement;L.scrollTo({left:a.offsetLeft-L.offsetLeft-L.clientWidth/2+a.offsetWidth/2})}})}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("section[id]").forEach(s=>spy.observe(s));

addEventListener("claude:export",e=>e.detail.setRows("#grid",certs.map(c=>({Certificate:c.t,Issuer:c.iss,Type:c.kind,Issued:c.d,ID:c.id||"",Verify:c.url||""}))));
}
