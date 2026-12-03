import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowDown, Github, Linkedin, Mail, Download, Menu, X,
  Code2, BrainCircuit, ChartNoAxesCombined, GraduationCap, ExternalLink,
  MapPin, Sparkles, Layers3, Terminal, Database, Cpu, Globe2
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

const skills = [
  { title: "Programming", items: ["Python", "C", "C++", "JavaScript", "SQL"], icon: Terminal },
  { title: "Frontend & Backend", items: ["React.js", "HTML", "CSS", "Node.js", "Express.js", "REST APIs"], icon: Code2 },
  { title: "Data & AI", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Deep Learning", "LLMs", "VLMs"], icon: BrainCircuit },
  { title: "Databases & Tools", items: ["MongoDB", "MySQL", "Git", "GitHub", "Postman", "Figma"], icon: Database }
];

const projects = [
  {
    number: "01",
    name: "SafetyWatch",
    type: "Full-stack · Crime analytics · Navigation",
    description: "A crime intelligence and safer-navigation platform with interactive heatmaps, danger-zone detection, and route safety scoring.",
    stack: ["React", "Node.js", "MongoDB", "K-Means", "Leaflet", "OSRM"],
    accent: "violet",
    visual: "map",
    link: "https://crime-map-prt5.vercel.app",
    linkLabel: "Live project"
  },
  {
    number: "02",
    name: "ScreenSense",
    type: "Full-stack · Digital wellbeing · Analytics",
    description: "A digital wellbeing platform designed to track screen habits and turn usage patterns into practical productivity insights.",
    stack: ["React", "Vite", "Node.js", "MongoDB", "JWT", "Recharts"],
    accent: "blue",
    visual: "screen",
    link: "https://github.com/mauryarimjhim/ScreenSense-AI",
    linkLabel: "GitHub repository"
  }
];

const timeline = [
  { date: "JUL 2026", title: "Backend Engineer Intern", org: "CodTech IT Solutions Private Limited", detail: "Developed REST APIs using Node.js and Express.js, worked with MongoDB, and contributed to backend debugging and feature delivery." },
  { date: "2024", title: "Smart India Hackathon", org: "Top 10 of 75+ teams", detail: "Built a cybersecurity solution through rapid prototyping, debugging, and collaborative software development." },
  { date: "2024", title: "Code Cubicles 3.0", org: "Top 150 of 1,000+ teams", detail: "Delivered a working software prototype in a deadline-driven hackathon." },
  { date: "2023 — PRESENT", title: "Core Member, Aakriti", org: "JIIT Noida", detail: "Supported technical workshops and campus events, team coordination, and student engagement." }
];

function OrbitalArt() {
  return (
    <div className="orbital-art" aria-hidden="true">
      <div className="orbital-halo halo-one" />
      <div className="orbital-halo halo-two" />
      <div className="orbit orbit-one"><span /></div>
      <div className="orbit orbit-two"><span /></div>
      <div className="orbit orbit-three"><span /></div>
      <div className="core-sphere"><div className="sphere-shine" /></div>
      <div className="orbit-label label-top">CREATIVE<br/>ENGINEERING</div>
      <div className="orbit-label label-bottom">BUILD · LEARN · REPEAT</div>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === "map") return (
    <div className="project-visual map-visual">
      <div className="map-grid" />
      <div className="map-route route-a" /><div className="map-route route-b" />
      <span className="map-pin pin-a" /><span className="map-pin pin-b" /><span className="map-pin pin-c" />
      <div className="visual-chip"><span className="pulse-dot"/> LIVE RISK OVERVIEW</div>
      <div className="map-stats"><b>01</b><small>SAFE ROUTE</small><b>02</b><small>RISK ZONES</small></div>
    </div>
  );
  return (
    <div className="project-visual screen-visual">
      <div className="screen-window">
        <div className="window-top"><i/><i/><i/><span>SCREEN TIME OVERVIEW</span></div>
        <div className="screen-content">
          <div className="screen-number"><small>DAILY ACTIVITY</small><strong>06<span>h</span> 24<span>m</span></strong></div>
          <div className="mini-bars">{[34, 55, 42, 78, 60, 92, 48, 68, 38, 76, 52, 86].map((h, i) => <i key={i} style={{height: `${h}%`}} />)}</div>
          <div className="screen-legend"><i/> PRODUCTIVE <i/> DISTRACTIVE</div>
        </div>
      </div>
      <div className="floating-orb"/>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"]];

  return (
    <main>
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="site-header">
        <a className="brand portfolio-brand" href="#home" onClick={closeMenu}>PERSONAL <span>PORTFOLIO</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></motion.div>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="hero-kicker">HELLO, I'M RIMJHIM</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>Building ideas<br/>into <em>experiences.</em></motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="hero-description">Computer Science student and developer exploring the space between full-stack engineering, data, and AI.</motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
            <a className="button button-quiet" href="/Rimjhim_Maurya_Resume.pdf" download>Resume <Download size={15}/></a>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="hero-meta"><span><MapPin size={14}/> NOIDA, INDIA</span><span>JUNE 2027 · GRADUATING</span></motion.div>
        </div>
        <motion.div className="hero-art-wrap" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:1, delay:.2}}>
          <div className="portrait-frame"><img src="/rimjhim.webp" alt="Rimjhim Maurya" /></div>
          <OrbitalArt/>
          <div className="floating-note note-top"><Sparkles size={14}/> Curious by nature</div>
          <div className="floating-note note-bottom"><span className="note-number">03</span><span>AREAS OF INTEREST<br/><b>WEB · AI · DATA</b></span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="section-wrap about-section" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT</span><span className="heading-rule"/></div>
        <div className="about-grid">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <p className="overline">A LITTLE ABOUT ME</p>
            <h2>Curiosity is where<br/>good work <em>begins.</em></h2>
          </motion.div>
          <motion.div className="about-text" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <p>I'm a Computer Science student at Jaypee Institute of Information Technology, with hands-on experience building full-stack applications.</p>
            <p>I enjoy exploring data, experimenting with AI, and turning practical problems into thoughtful digital solutions. I'm always looking to learn, build, and contribute to products that make a difference.</p>
            <div className="about-photo-card"><img src="/rimjhim.webp" alt="Rimjhim Maurya" /><span><b>Rimjhim Maurya</b><small>Curious mind. Practical builder.</small></span></div>
            <div className="about-facts">
              <div><GraduationCap/><b>JIIT Noida</b><span>B.Tech · CSE</span></div>
              <div><Layers3/><b>2023 — 2027</b><span>Undergraduate</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><span className="heading-rule"/></div>
        <div className="section-intro"><div><p className="overline">TOOLS OF THE TRADE</p><h2>A growing <em>toolkit.</em></h2></div><p className="intro-aside">The technologies I use to shape ideas into useful, working products.</p></div>
        <div className="skills-grid">
          {skills.map(({title,items,icon:Icon},i) => <motion.article className="skill-card" key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}} transition={{delay:i*.08}}>
            <div className="skill-card-top"><span>0{i+1}</span><Icon size={20}/></div><h3>{title}</h3><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><span className="heading-rule"/></div>
        <div className="section-intro"><div><p className="overline">THINGS I'VE BUILT</p><h2>Selected <em>projects.</em></h2></div><p className="intro-aside">A few ideas brought to life through code, experimentation, and problem-solving.</p></div>
        <div className="projects-list">
          {projects.map((project,i)=><motion.article className={`project-card ${project.accent}`} key={project.name} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}>
            <div className="project-info"><span className="project-number">{project.number} — FEATURED PROJECT</span><h3>{project.name}</h3><p className="project-type">{project.type}</p><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14}/></a></div>
            <ProjectVisual type={project.visual}/>
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap journey-section" id="journey">
        <div className="section-heading"><span className="section-index">04 / THE JOURNEY</span><span className="heading-rule"/></div>
        <div className="section-intro"><div><p className="overline">EXPERIENCE & MILESTONES</p><h2>Learning by <em>doing.</em></h2></div><p className="intro-aside">Every project, collaboration, and challenge adds a new perspective.</p></div>
        <div className="timeline">{timeline.map((item,i)=><motion.div className="timeline-item" key={item.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}><div className="timeline-date">{item.date}</div><div className="timeline-marker"/><div className="timeline-content"><h3>{item.title}</h3><span>{item.org}</span><p>{item.detail}</p></div></motion.div>)}</div>
        <div className="cert-strip"><div><span className="overline">CERTIFICATIONS</span><p>Deloitte Australia · Data Analytics Simulation</p><p>Deep Learning for NLP · NPTEL, IIT Kharagpur</p><p>Figma Bootcamp · LetsUpgrade</p></div><div className="cert-icon"><Sparkles/></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orb" aria-hidden="true">
          <div className="connect-mark">
            <span className="connect-node node-email"><Mail/></span>
            <span className="connect-node node-linkedin"><Linkedin/></span>
            <span className="connect-node node-github"><Github/></span>
            <span className="connect-core"><ArrowUpRight/></span>
          </div>
        </div>
        <div className="section-wrap contact-inner">
          <span className="section-index">05 / LET'S CONNECT</span>
          <p className="overline">HAVE A ROLE OR AN IDEA IN MIND?</p>
          <h2>Let's make<br/><em>something matter.</em></h2>
          <a className="button button-primary contact-button" href="mailto:rimjhimmaurya71@gmail.com">Get in touch <ArrowUpRight size={16}/></a>
          <div className="contact-links">
            <a href="mailto:rimjhimmaurya71@gmail.com"><Mail size={16}/> Email</a>
            <a href="https://linkedin.com/in/rimjhim-maurya" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
            <a href="https://github.com/mauryarimjhim" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
            <a href="https://leetcode.com/u/maurya_rimjhim" target="_blank" rel="noreferrer"><Code2 size={16}/> LeetCode</a>
          </div>
        </div>
      </section>
      <footer className="site-footer"><a className="brand portfolio-brand" href="#home">PERSONAL <span>PORTFOLIO</span></a><span>DESIGNED & BUILT BY RIMJHIM MAURYA</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
