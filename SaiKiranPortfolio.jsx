import { useState, useEffect, useRef } from "react";

/* ============================================================
   CUSTOM CURSOR
============================================================ */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + "px";
        dot.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    let raf;
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.13;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.13;
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + "px";
        ring.current.style.top = ringPos.current.y + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dot} style={{ position:"fixed", width:6, height:6, background:"#00ff88", borderRadius:"50%", pointerEvents:"none", zIndex:99999, transform:"translate(-50%,-50%)", transition:"background 0.2s" }} />
      <div ref={ring} style={{ position:"fixed", width:28, height:28, border:"1.5px solid #00ff8877", borderRadius:"50%", pointerEvents:"none", zIndex:99998, transform:"translate(-50%,-50%)" }} />
    </>
  );
}

/* ============================================================
   TERMINAL INTRO
============================================================ */
const BOOT_LINES = [
  { text: "Initializing portfolio.sh...", delay: 0,    color: "#666" },
  { text: "$ whoami", delay: 600,  color: "#00ff88" },
  { text: "V Sai Kiran", delay: 1100, color: "#ffffff", big: true },
  { text: "$ cat role.txt", delay: 1900, color: "#00ff88" },
  { text: "Senior Technical Executive @ SGBS Unnati Foundation", delay: 2400, color: "#a0c4ff" },
  { text: "$ cat education.log", delay: 3200, color: "#00ff88" },
  { text: "├── MCA — Computer Software Engineering", delay: 3700, color: "#e2e8f0" },
  { text: "│       Roland Institute of Technology · 2021–2023", delay: 4000, color: "#64748b" },
  { text: "└── BCA — Data Entry & Computing", delay: 4400, color: "#e2e8f0" },
  { text: "        Roland Institute of Comp. & Mgmt. · 2018–2021", delay: 4700, color: "#64748b" },
  { text: "$ ls certifications/", delay: 5400, color: "#00ff88" },
  { text: "AWS_Architect.cert  BigQuery_ML.cert  GCP_Digital_Leader.cert", delay: 5900, color: "#fbbf24" },
  { text: "GCP_DataTransform.cert  SQL_BigQuery.cert  Azure_Storage.cert", delay: 6100, color: "#fbbf24" },
  { text: "$ ./launch_portfolio.sh", delay: 6900, color: "#00ff88" },
  { text: "▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 100% — Portfolio loaded.", delay: 7400, color: "#00ff88", last: true },
];

function TerminalLine({ text, color, big, last, started }) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const speed = big ? 35 : last ? 18 : 22;
    const iv = setInterval(() => {
      if (i <= text.length) { setShown(text.slice(0, i)); i++; }
      else { setDone(true); clearInterval(iv); }
    }, speed);
    return () => clearInterval(iv);
  }, [started, text, big, last]);

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      fontSize: big ? 22 : 13,
      fontWeight: big ? 700 : 400,
      color,
      lineHeight: big ? 1.3 : 1.9,
      letterSpacing: big ? "0.06em" : "0.02em",
      textShadow: big ? "0 0 30px #00ff8866" : "none",
      minHeight: big ? 30 : 24,
    }}>
      {shown}
      {!done && started && (
        <span style={{ borderRight: "2px solid " + color, marginLeft: 1, animation: "blink 0.7s step-end infinite" }} />
      )}
    </div>
  );
}

function TerminalIntro({ onDone }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, line.delay);
    });
  }, []);

  const handleEnter = () => {
    setEntered(true);
    setExiting(true);
    setTimeout(onDone, 900);
  };

  const lastDone = visibleLines.includes(BOOT_LINES.length - 1);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#080c0f",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 9999, opacity: exiting ? 0 : 1, transition: "opacity 0.9s ease",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes blink { 50% { opacity: 0 } }
        @keyframes termFadeIn { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }
        @keyframes scanline { 0% { top: -10% } 100% { top: 110% } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 #00ff8844 } 50% { box-shadow: 0 0 0 10px #00ff8800 } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { cursor: none; }
      `}</style>

      {/* Scanline effect */}
      <div style={{ position:"absolute", left:0, right:0, height:"2px", background:"linear-gradient(transparent, #00ff8811, transparent)", animation:"scanline 3s linear infinite", pointerEvents:"none" }} />

      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(#00ff8806 1px,transparent 1px),linear-gradient(90deg,#00ff8806 1px,transparent 1px)", backgroundSize:"32px 32px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 50%, #0d1f1500 40%, #080c0fcc 100%)", pointerEvents:"none" }} />

      {/* Terminal window */}
      <div style={{
        width: "min(780px, 93vw)",
        background: "#0b0f12",
        border: "1px solid #1e2d22",
        borderRadius: 10,
        boxShadow: "0 0 80px #00ff8812, 0 40px 100px #00000099",
        overflow: "hidden",
        animation: "termFadeIn 0.6s ease forwards",
      }}>
        {/* Title bar */}
        <div style={{ background:"#111518", padding:"10px 16px", display:"flex", alignItems:"center", gap:8, borderBottom:"1px solid #1e2d22" }}>
          {["#ff5f57","#febc2e","#28c840"].map((c,i) => (
            <div key={i} style={{ width:12, height:12, borderRadius:"50%", background:c, opacity:0.85 }} />
          ))}
          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#3a5a40", marginLeft:8, letterSpacing:"0.1em" }}>saikiran@portfolio ~ bash</span>
        </div>

        {/* Terminal body */}
        <div style={{ padding:"24px 28px", minHeight:380, maxHeight:"62vh", overflowY:"auto", scrollbarWidth:"none" }}>
          {BOOT_LINES.map((line, i) => (
            <div key={i} style={{ opacity: visibleLines.includes(i) ? 1 : 0, animation: visibleLines.includes(i) ? "termFadeIn 0.3s ease forwards" : "none" }}>
              <TerminalLine {...line} started={visibleLines.includes(i)} />
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Enter button */}
        {lastDone && !entered && (
          <div style={{ padding:"16px 28px 24px", borderTop:"1px solid #1e2d22", display:"flex", justifyContent:"flex-end" }}>
            <button onClick={handleEnter} style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:13, fontWeight:700,
              color:"#080c0f", background:"#00ff88", border:"none",
              padding:"10px 28px", borderRadius:4, cursor:"none",
              letterSpacing:"0.12em", textTransform:"uppercase",
              animation:"pulse 1.5s infinite",
              transition:"transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.target.style.transform = "translateY(0)"}
            >
              ./enter_portfolio →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SCROLL FADE HOOK
============================================================ */
function useFade(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

function Fade({ children, delay = 0, style = {} }) {
  const [ref, vis] = useFade();
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.75s ${delay}s ease, transform 0.75s ${delay}s ease`,
      ...style
    }}>{children}</div>
  );
}

/* ============================================================
   SECTION LABEL
============================================================ */
function SectionLabel({ children }) {
  return (
    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#00ff88", letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:10, display:"flex", alignItems:"center", gap:10 }}>
      <span style={{ color:"#1e3a28" }}>▶</span> {children}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(32px,4vw,46px)", fontWeight:800, color:"#f0f4f8", lineHeight:1.1, marginBottom:6 }}>{children}</h2>
  );
}

function GreenLine() {
  return <div style={{ width:48, height:3, background:"linear-gradient(90deg,#00ff88,#00cc66)", borderRadius:2, margin:"14px 0 28px", boxShadow:"0 0 12px #00ff8844" }} />;
}

/* ============================================================
   NAV
============================================================ */
const NAV_ITEMS = ["About","Experience","Projects","Skills","Certifications","Contact"];

function Nav({ active }) {
  const go = id => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior:"smooth" });
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, background:"rgba(8,12,15,0.88)", backdropFilter:"blur(18px)", borderBottom:"1px solid #1a2820" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 32px", height:62, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:14, color:"#00ff88", letterSpacing:"0.08em", cursor:"none" }} onClick={() => window.scrollTo({top:0,behavior:"smooth"})}>
          &gt;_ saikiran
        </div>
        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
          {NAV_ITEMS.map(n => (
            <span key={n} onClick={() => go(n)} style={{
              fontFamily:"'DM Sans',sans-serif", fontSize:12, fontWeight:500,
              letterSpacing:"0.1em", textTransform:"uppercase",
              padding:"6px 14px", borderRadius:4, cursor:"none",
              color: active === n.toLowerCase() ? "#00ff88" : "#4a6a54",
              background: active === n.toLowerCase() ? "#00ff8811" : "transparent",
              border: active === n.toLowerCase() ? "1px solid #00ff8833" : "1px solid transparent",
              transition:"all 0.25s",
            }}>{n}</span>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ============================================================
   HERO / ABOUT
============================================================ */
function Hero() {
  const [typed, setTyped] = useState("");
  const roles = ["Senior Technical Executive","Full-Stack Developer","Cloud Engineer","Data Analytics Engineer"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const tick = () => {
      const current = roles[roleIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setTyped(current.slice(0, charIdx.current));
        if (charIdx.current === current.length) {
          deleting.current = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        charIdx.current--;
        setTyped(current.slice(0, charIdx.current));
        if (charIdx.current === 0) {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting.current ? 45 : 80);
    };
    const t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="about" style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", padding:"100px 32px 60px", overflow:"hidden" }}>
      {/* bg grid */}
      <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(#00ff8805 1px,transparent 1px),linear-gradient(90deg,#00ff8805 1px,transparent 1px)", backgroundSize:"48px 48px", pointerEvents:"none" }} />
      {/* glows */}
      <div style={{ position:"absolute", top:"-20%", left:"-10%", width:600, height:600, background:"radial-gradient(circle,#00ff8808,transparent 65%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"-10%", right:"-5%", width:500, height:500, background:"radial-gradient(circle,#3b82f608,transparent 65%)", pointerEvents:"none" }} />

      <div style={{ maxWidth:1100, margin:"0 auto", width:"100%" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1.1fr 0.9fr", gap:80, alignItems:"center" }}>
          {/* Left */}
          <div>
            <Fade>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#00ff88", letterSpacing:"0.3em", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ display:"inline-block", width:8, height:8, borderRadius:"50%", background:"#00ff88", boxShadow:"0 0 8px #00ff88", animation:"blink 1.5s infinite" }} />
                AVAILABLE FOR OPPORTUNITIES
              </div>
            </Fade>
            <Fade delay={0.1}>
              <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(48px,6.5vw,82px)", fontWeight:800, color:"#f0f4f8", lineHeight:1, marginBottom:12, letterSpacing:"-0.02em" }}>
                V Sai<br /><span style={{ color:"#00ff88", textShadow:"0 0 40px #00ff8844" }}>Kiran</span>
              </h1>
            </Fade>
            <Fade delay={0.2}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:17, color:"#64748b", marginBottom:28, minHeight:28 }}>
                <span style={{ color:"#00ff88" }}>&gt;</span> {typed}<span style={{ borderRight:"2px solid #00ff88", marginLeft:2, animation:"blink 0.8s step-end infinite" }} />
              </div>
            </Fade>
            <Fade delay={0.3}>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:16, color:"#6a8a76", lineHeight:1.85, maxWidth:500, marginBottom:36 }}>
                Results-driven technologist with <span style={{ color:"#a0c4ff" }}>2+ years</span> delivering scalable web and cloud solutions at a mission-driven NGO. Certified across <span style={{ color:"#fbbf24" }}>AWS, GCP & Azure</span> — passionate about building technology that creates real-world impact.
              </p>
            </Fade>
            <Fade delay={0.4}>
              <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                <a href="#contact" onClick={e=>{e.preventDefault();document.getElementById("contact").scrollIntoView({behavior:"smooth"})}} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", padding:"13px 28px", background:"#00ff88", color:"#080c0f", borderRadius:4, textDecoration:"none", transition:"all 0.25s", cursor:"none" }}
                  onMouseEnter={e=>e.target.style.transform="translateY(-2px)"}
                  onMouseLeave={e=>e.target.style.transform="translateY(0)"}>
                  Hire Me
                </a>
                <a href="https://linkedin.com/in/unnatisaikiran-b72347202" target="_blank" rel="noreferrer" style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", padding:"12px 28px", background:"transparent", color:"#00ff88", border:"1px solid #00ff8844", borderRadius:4, textDecoration:"none", transition:"all 0.25s", cursor:"none" }}
                  onMouseEnter={e=>{e.target.style.background="#00ff8811";e.target.style.transform="translateY(-2px)"}}
                  onMouseLeave={e=>{e.target.style.background="transparent";e.target.style.transform="translateY(0)"}}>
                  LinkedIn ↗
                </a>
                <a href="#" style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase", padding:"12px 28px", background:"transparent", color:"#64748b", border:"1px solid #1e2d22", borderRadius:4, textDecoration:"none", transition:"all 0.25s", cursor:"none" }}
                  onMouseEnter={e=>{e.target.style.color="#00ff88";e.target.style.borderColor="#00ff8844";e.target.style.transform="translateY(-2px)"}}
                  onMouseLeave={e=>{e.target.style.color="#64748b";e.target.style.borderColor="#1e2d22";e.target.style.transform="translateY(0)"}}>
                  ↓ Resume
                </a>
              </div>
            </Fade>
          </div>

          {/* Right — ID card style */}
          <Fade delay={0.3}>
            <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:12, padding:32, boxShadow:"0 0 60px #00ff8808, 0 20px 60px #00000066", position:"relative", overflow:"hidden" }}>
              {/* corner accent */}
              <div style={{ position:"absolute", top:0, left:0, width:40, height:40, borderTop:"2px solid #00ff88", borderLeft:"2px solid #00ff88", borderRadius:"12px 0 0 0" }} />
              <div style={{ position:"absolute", bottom:0, right:0, width:40, height:40, borderBottom:"2px solid #00ff8833", borderRight:"2px solid #00ff8833", borderRadius:"0 0 12px 0" }} />

              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#2a4a32", letterSpacing:"0.3em", marginBottom:20 }}>PROFILE // ACTIVE</div>

              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:"#f0f4f8", marginBottom:4 }}>V Sai Kiran</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#00ff88", marginBottom:24 }}>Senior Technical Executive</div>

              <div style={{ height:1, background:"linear-gradient(90deg,#00ff8822,transparent)", marginBottom:20 }} />

              {[
                ["Location", "Bengaluru, Karnataka, IN"],
                ["Company", "SGBS Unnati Foundation"],
                ["Experience", "2+ Years"],
                ["Status", "Open to Work"],
              ].map(([k, v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:14, alignItems:"center" }}>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#2a4a32", letterSpacing:"0.15em" }}>{k.toUpperCase()}</span>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color: k === "Status" ? "#00ff88" : "#94a3b8" }}>{k === "Status" ? "● " : ""}{v}</span>
                </div>
              ))}

              <div style={{ height:1, background:"linear-gradient(90deg,#00ff8822,transparent)", marginTop:8, marginBottom:20 }} />

              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#2a4a32", letterSpacing:"0.2em", marginBottom:10 }}>CLOUD CERTIFIED</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {["AWS","GCP","AZURE","BIGQUERY"].map(t => (
                  <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:"3px 9px", border:"1px solid #1e3a28", color:"#00cc66", letterSpacing:"0.1em", borderRadius:3 }}>{t}</span>
                ))}
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   EXPERIENCE
============================================================ */
const EXP_DATA = [
  {
    role: "Senior Technical Executive",
    company: "SGBS Unnati Foundation",
    period: "June 2023 – Present",
    location: "Bengaluru, India",
    points: [
      "Designed and maintained web applications using JavaScript & AngularJS, improving reliability for 10,000+ beneficiaries.",
      "Built and optimized SQL queries and relational database schemas to support multi-program data-driven decision making.",
      "Leveraged Google BigQuery for large-scale data analysis, enabling executive-level reporting and insights.",
      "Managed cloud infrastructure on AWS & Azure ensuring 99.9% uptime aligned with GCP best practices.",
      "Led digital transformation initiatives collaborating cross-functionally with program and operations teams.",
    ],
    tags: ["JavaScript","AngularJS","SQL","BigQuery","AWS","Azure","GCP"],
  },
];

function Experience() {
  return (
    <section id="experience" style={{ padding:"100px 32px", background:"#080c0f" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <Fade><SectionLabel>Experience</SectionLabel></Fade>
        <Fade delay={0.1}><SectionTitle>Work History</SectionTitle></Fade>
        <Fade delay={0.15}><GreenLine /></Fade>

        {EXP_DATA.map((e, i) => (
          <Fade key={i} delay={0.2}>
            <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:10, padding:"36px 40px", position:"relative", overflow:"hidden" }}>
              {/* left accent */}
              <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background:"linear-gradient(180deg,#00ff88,#00ff8800)" }} />

              <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:20, marginBottom:24 }}>
                <div>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:700, color:"#f0f4f8", marginBottom:4 }}>{e.role}</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#00ff88" }}>{e.company}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#2a4a32", marginBottom:4 }}>{e.period}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#1e3a28" }}>{e.location}</div>
                </div>
              </div>

              <div style={{ marginBottom:24 }}>
                {e.points.map((pt, j) => (
                  <div key={j} style={{ display:"flex", gap:12, marginBottom:12, alignItems:"flex-start" }}>
                    <span style={{ color:"#00ff88", fontFamily:"'JetBrains Mono',monospace", fontSize:12, marginTop:2, flexShrink:0 }}>▸</span>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"#6a8a76", lineHeight:1.75 }}>{pt}</span>
                  </div>
                ))}
              </div>

              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {e.tags.map(t => (
                  <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, padding:"4px 12px", border:"1px solid #1e3a28", color:"#3a6a48", borderRadius:3, letterSpacing:"0.06em" }}>{t}</span>
                ))}
              </div>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   PROJECTS
============================================================ */
const PROJ_DATA = [
  { title:"Web Application Platform", desc:"Designed & maintained web apps for 10,000+ NGO beneficiaries using JavaScript & AngularJS, drastically improving UX and reliability.", tags:["JavaScript","AngularJS","HTML","CSS"], badge:"10K+ users" },
  { title:"BigQuery Analytics Pipeline", desc:"Built end-to-end data analytics workflows using Google BigQuery, enabling real-time executive reporting and cross-program insights.", tags:["BigQuery","SQL","GCP","Data Analytics"], badge:"Multi-program" },
  { title:"Cloud Infrastructure Suite", desc:"Architected and managed cloud services across AWS and Azure ensuring high availability, cost efficiency and GCP-aligned best practices.", tags:["AWS","Azure","GCP","Cloud Arch."], badge:"99.9% uptime" },
  { title:"Relational DB Optimization", desc:"Redesigned and optimized SQL schemas and queries supporting data-driven decision-making across multiple operational programs.", tags:["SQL","DB Design","Query Opt."], badge:"Performance++" },
];

function Projects() {
  return (
    <section id="projects" style={{ padding:"100px 32px", background:"#060a0d" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <Fade><SectionLabel>Projects</SectionLabel></Fade>
        <Fade delay={0.1}><SectionTitle>What I've Built</SectionTitle></Fade>
        <Fade delay={0.15}><GreenLine /></Fade>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>
          {PROJ_DATA.map((p, i) => (
            <Fade key={i} delay={i * 0.08}>
              <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:10, padding:28, height:"100%", transition:"all 0.3s", position:"relative", overflow:"hidden", cursor:"none" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor="#00ff8833"; e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 20px 60px #00000066, 0 0 30px #00ff8808"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="#1e2d22"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
              >
                <div style={{ position:"absolute", top:0, right:0, background:"#00ff8811", border:"1px solid #00ff8822", borderRadius:"0 10px 0 8px", padding:"4px 12px" }}>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#00ff88", letterSpacing:"0.1em" }}>{p.badge}</span>
                </div>

                <div style={{ width:36, height:36, background:"#0f1a12", border:"1px solid #1e3a28", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
                  <span style={{ color:"#00ff88", fontSize:16 }}>⬡</span>
                </div>

                <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:700, color:"#e2e8f0", marginBottom:10, lineHeight:1.3 }}>{p.title}</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#4a6a54", lineHeight:1.8, marginBottom:18 }}>{p.desc}</p>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, padding:"3px 8px", border:"1px solid #1e3a28", color:"#2a5a38", borderRadius:3 }}>{t}</span>
                  ))}
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SKILLS
============================================================ */
const SKILL_GROUPS = [
  { label:"Languages & Frameworks", icon:"{ }", skills:[{n:"JavaScript",p:85},{n:"AngularJS",p:82},{n:"SQL",p:88},{n:"HTML/CSS",p:80}] },
  { label:"Cloud Platforms", icon:"☁", skills:[{n:"Google Cloud Platform",p:88},{n:"Amazon Web Services",p:75},{n:"Microsoft Azure",p:70}] },
  { label:"Data & Analytics", icon:"◈", skills:[{n:"Google BigQuery",p:82},{n:"SQL Optimization",p:85},{n:"Data Transformation",p:78},{n:"ML Pipelines",p:72}] },
  { label:"Tools & Practices", icon:"⚙", skills:[{n:"REST APIs",p:80},{n:"Data Modeling",p:82},{n:"Cloud Architecture",p:76},{n:"Agile / Scrum",p:75}] },
];

function SkillBar({ name, percent, visible }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setW(percent), 200);
    return () => clearTimeout(t);
  }, [visible, percent]);
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#6a8a76" }}>{name}</span>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#2a5a38" }}>{w > 0 ? w : 0}%</span>
      </div>
      <div style={{ height:4, background:"#0f1a12", borderRadius:2, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${w}%`, background:"linear-gradient(90deg,#00cc66,#00ff88)", transition:"width 1.2s cubic-bezier(0.16,1,0.3,1)", borderRadius:2, boxShadow:"0 0 8px #00ff8855" }} />
      </div>
    </div>
  );
}

function Skills() {
  const [ref, vis] = useFade(0.1);
  return (
    <section id="skills" style={{ padding:"100px 32px", background:"#080c0f" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <Fade><SectionLabel>Skills</SectionLabel></Fade>
        <Fade delay={0.1}><SectionTitle>Technical Arsenal</SectionTitle></Fade>
        <Fade delay={0.15}><GreenLine /></Fade>

        <div ref={ref} style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:20 }}>
          {SKILL_GROUPS.map((g, i) => (
            <Fade key={i} delay={i * 0.08}>
              <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:10, padding:26 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                  <div style={{ width:32, height:32, background:"#0f1a12", border:"1px solid #1e3a28", borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:"#00ff88" }}>{g.icon}</div>
                  <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#2a5a38", letterSpacing:"0.12em", textTransform:"uppercase" }}>{g.label}</span>
                </div>
                {g.skills.map(s => <SkillBar key={s.n} name={s.n} percent={s.p} visible={vis} />)}
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CERTIFICATIONS
============================================================ */
const CERT_DATA = [
  { title:"AWS Essential Training for Architects", issuer:"Amazon Web Services", color:"#FF9900", icon:"☁️" },
  { title:"Complete Guide to Google BigQuery for Data & ML Engineers", issuer:"Google", color:"#4285F4", icon:"📊" },
  { title:"Google Cloud Digital Leader", issuer:"Google Cloud", color:"#34A853", icon:"🌐" },
  { title:"Cert Prep: Exploring Data Transformation with Google Cloud", issuer:"Google Cloud", color:"#FBBC05", icon:"🔄" },
  { title:"Introduction to SQL Using Google BigQuery", issuer:"Google", color:"#4285F4", icon:"🗄️" },
  { title:"Azure Storage Essential Training", issuer:"Microsoft Azure", color:"#0078D4", icon:"🔷" },
];

function Certifications() {
  return (
    <section id="certifications" style={{ padding:"100px 32px", background:"#060a0d" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <Fade><SectionLabel>Certifications</SectionLabel></Fade>
        <Fade delay={0.1}><SectionTitle>Credentials</SectionTitle></Fade>
        <Fade delay={0.15}><GreenLine /></Fade>
        <Fade delay={0.2}>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"#3a5a44", lineHeight:1.8, maxWidth:560, marginBottom:40 }}>
            Certified across the three major cloud providers — AWS, GCP, and Azure — spanning architecture, data engineering, and digital transformation.
          </p>
        </Fade>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:18 }}>
          {CERT_DATA.map((c, i) => (
            <Fade key={i} delay={i * 0.07}>
              <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:10, padding:24, display:"flex", gap:16, alignItems:"flex-start", transition:"all 0.3s", cursor:"none", position:"relative", overflow:"hidden" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor=c.color+"44"; e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 16px 48px #00000066, 0 0 20px ${c.color}11`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor="#1e2d22"; e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="none"; }}
              >
                {/* color top bar */}
                <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:`linear-gradient(90deg,${c.color},${c.color}00)` }} />
                <div style={{ fontSize:28, flexShrink:0, marginTop:2 }}>{c.icon}</div>
                <div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, color:"#c8d8d0", lineHeight:1.45, marginBottom:6 }}>{c.title}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:c.color+"99", letterSpacing:"0.08em" }}>{c.issuer}</div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT
============================================================ */
function Contact() {
  return (
    <section id="contact" style={{ padding:"100px 32px 120px", background:"#080c0f" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <Fade><SectionLabel>Contact</SectionLabel></Fade>
        <Fade delay={0.1}><SectionTitle>Let's Connect</SectionTitle></Fade>
        <Fade delay={0.15}><GreenLine /></Fade>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"start" }}>
          {/* Left */}
          <Fade delay={0.2}>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:16, color:"#3a5a44", lineHeight:1.85, marginBottom:36 }}>
              Open to new opportunities in cloud engineering, data analytics, and full-stack development. Let's build something that matters.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
              {[
                { icon:"✉", label:"EMAIL", val:"kiranvsai23@gmail.com", href:"mailto:kiranvsai23@gmail.com" },
                { icon:"📱", label:"PHONE", val:"+91 9078688492", href:"tel:+919078688492" },
                { icon:"💼", label:"LINKEDIN", val:"linkedin.com/in/unnatisaikiran-b72347202", href:"https://linkedin.com/in/unnatisaikiran-b72347202" },
                { icon:"📍", label:"LOCATION", val:"Bengaluru, Karnataka, India", href:"#" },
              ].map(({ icon, label, val, href }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : "_self"} rel="noreferrer" style={{ display:"flex", alignItems:"center", gap:16, textDecoration:"none", cursor:"none", group:"true" }}
                  onMouseEnter={e => e.currentTarget.querySelector(".cv").style.color="#00ff88"}
                  onMouseLeave={e => e.currentTarget.querySelector(".cv").style.color="#94a3b8"}
                >
                  <div style={{ width:44, height:44, background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{icon}</div>
                  <div>
                    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#1e3a28", letterSpacing:"0.25em", marginBottom:2 }}>{label}</div>
                    <div className="cv" style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#94a3b8", transition:"color 0.2s" }}>{val}</div>
                  </div>
                </a>
              ))}
            </div>
          </Fade>

          {/* Right — message form */}
          <Fade delay={0.3}>
            <div style={{ background:"#0b0f12", border:"1px solid #1e2d22", borderRadius:10, padding:36, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:0, left:0, width:40, height:40, borderTop:"2px solid #00ff88", borderLeft:"2px solid #00ff88", borderRadius:"10px 0 0 0" }} />
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:"#2a5a38", letterSpacing:"0.2em", marginBottom:24 }}>// send_message.sh</div>
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {["Your Name","Your Email"].map(ph => (
                  <input key={ph} placeholder={ph} style={{ width:"100%", background:"#080c0f", border:"1px solid #1e2d22", borderRadius:6, padding:"12px 16px", color:"#6a8a76", fontFamily:"'DM Sans',sans-serif", fontSize:14, outline:"none", transition:"border 0.2s", cursor:"none" }}
                    onFocus={e => e.target.style.borderColor="#00ff8844"}
                    onBlur={e => e.target.style.borderColor="#1e2d22"}
                  />
                ))}
                <textarea placeholder="Your Message" rows={4} style={{ width:"100%", background:"#080c0f", border:"1px solid #1e2d22", borderRadius:6, padding:"12px 16px", color:"#6a8a76", fontFamily:"'DM Sans',sans-serif", fontSize:14, outline:"none", resize:"vertical", cursor:"none" }}
                  onFocus={e => e.target.style.borderColor="#00ff8844"}
                  onBlur={e => e.target.style.borderColor="#1e2d22"}
                />
                <button style={{ width:"100%", background:"#00ff88", color:"#080c0f", border:"none", borderRadius:6, padding:"13px", fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", cursor:"none", transition:"all 0.25s" }}
                  onMouseEnter={e => { e.target.style.transform="translateY(-2px)"; e.target.style.boxShadow="0 8px 24px #00ff8833"; }}
                  onMouseLeave={e => { e.target.style.transform="translateY(0)"; e.target.style.boxShadow="none"; }}
                >
                  Send Message →
                </button>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
============================================================ */
function Footer() {
  return (
    <footer style={{ borderTop:"1px solid #1a2820", padding:"28px 32px", background:"#060a0d", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"#1e3a28" }}>
        &gt;_ <span style={{ color:"#2a5a38" }}>© 2025 V Sai Kiran</span>
      </div>
      <div style={{ display:"flex", gap:24 }}>
        {["LinkedIn","GitHub","Email"].map(l => (
          <span key={l} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#2a4a32", letterSpacing:"0.1em", cursor:"none", transition:"color 0.2s" }}
            onMouseEnter={e => e.target.style.color="#00ff88"}
            onMouseLeave={e => e.target.style.color="#2a4a32"}
          >{l}</span>
        ))}
      </div>
    </footer>
  );
}

/* ============================================================
   ROOT APP
============================================================ */
export default function App() {
  const [introOver, setIntroOver] = useState(false);
  const [fading, setFading] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  const handleIntroOver = () => {
    setFading(true);
    setTimeout(() => setIntroOver(true), 900);
  };

  useEffect(() => {
    if (!introOver) return;
    const fn = () => {
      for (const id of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(id.toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 100) { setActiveSection(id.toLowerCase()); break; }
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, [introOver]);

  return (
    <div style={{ background:"#080c0f", minHeight:"100vh" }}>
      <style>{`
        @keyframes blink { 50% { opacity: 0 } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; cursor: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #060a0d; }
        ::-webkit-scrollbar-thumb { background: #00ff8833; border-radius: 2px; }
        ::selection { background: #00ff8822; color: #00ff88; }
      `}</style>

      <Cursor />

      {/* Terminal intro */}
      {!introOver && (
        <div style={{ opacity: fading ? 0 : 1, transition: "opacity 0.9s ease" }}>
          <TerminalIntro onDone={handleIntroOver} />
        </div>
      )}

      {/* Main portfolio */}
      {introOver && (
        <div style={{ animation: "termFadeIn 0.8s ease forwards" }}>
          <style>{`@keyframes termFadeIn { from{opacity:0} to{opacity:1} }`}</style>
          <Nav active={activeSection} />
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
          <Footer />
        </div>
      )}
    </div>
  );
}
