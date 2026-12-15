import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Download, X, Github, Linkedin, Mail, MapPin, Play, Pause } from 'lucide-react';
import T from './content.js';
import './styles.css';

const EASE = [0.2, 0.8, 0.2, 1];

function Section({ id, title, note, wide, children }) {
  return <section id={id} className={`sec ${wide ? 'sec-wide' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="sec-head"><h2 id={`${id}-title`}>{title}</h2>{note && <p>{note}</p>}</div>
    <div className="sec-body">{children}</div>
  </section>;
}

function CvButton({ className = 'btn btn-solid' }) {
  return <a className={className} href={T.cv} download><Download size={17} />{T.hero.cv}</a>;
}

/* ---------- top bar ---------- */
function TopBar() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('main > section[id]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return <header className="topbar"><div className="topbar-in">
    <a href="#top" className="brand">{T.name}</a>
    <nav className="topnav" aria-label="Sections">{T.nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>)}</nav>
  </div></header>;
}

/* ---------- hero ---------- */
const W = 1000, H = 1000;
const tri = x => { const p = ((x % 1) + 1) % 1; return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; };

// Three phase currents, and the SPWM signal of phase a from a sine-triangle comparison.
function Waves({ run }) {
  const wrap = useRef(null), paths = useRef([]), phase = useRef(0.6);
  const visible = useInView(wrap, { amount: 0.1 });
  useEffect(() => {
    const period = 560, amp = 190, mid = 400;
    const draw = t => {
      for (let k = 0; k < 3; k++) {
        let d = '';
        for (let x = 0; x <= W; x += 8) d += (x ? 'L' : 'M') + x + ' ' + (mid - amp * Math.sin(2 * Math.PI * (x / period) - t - k * 2 * Math.PI / 3)).toFixed(1);
        paths.current[k]?.setAttribute('d', d);
      }
      let d = '', prev = null;
      for (let x = 0; x <= W; x += 2) {
        const y = 0.85 * Math.sin(2 * Math.PI * (x / period) - t) > tri(x / 40) ? 760 : 860;
        if (prev === null) d = `M0 ${y}`; else if (y !== prev) d += `L${x} ${prev}L${x} ${y}`;
        prev = y;
      }
      paths.current[3]?.setAttribute('d', d + `L${W} ${prev}`);
    };
    draw(phase.current);
    if (!run || !visible) return;
    let raf, last = performance.now();
    const loop = now => { phase.current += (now - last) / 1000 * 1.2; last = now; draw(phase.current); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [run, visible]);
  return <svg ref={wrap} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="waves" aria-hidden="true">
    {Array.from({ length: 9 }, (_, i) => <React.Fragment key={i}><line x1={(i + 1) * 100} y1="0" x2={(i + 1) * 100} y2={H} /><line x1="0" y1={(i + 1) * 100} x2={W} y2={(i + 1) * 100} /></React.Fragment>)}
    {[1, 2, 3, 4].map((c, k) => <path key={c} ref={el => (paths.current[k] = el)} className={`ch${c}`} />)}
  </svg>;
}

function Hero({ run, toggle, canRun }) {
  const C = T.contact;
  return <section id="top" className="hero" aria-labelledby="hero-name">
    <div className="hero-copy">
      <h1 id="hero-name">{T.name}</h1>
      <p className="headline">{T.headline}</p>
      <p className="lead">{T.hero.lead}</p>
      <div className="cta-row"><CvButton /><a className="btn btn-line" href="#projects">{T.hero.projects}<ArrowRight size={17} /></a></div>
      <ul className="hero-links">
        {C.email && <li><a href={`mailto:${C.email}`}><Mail size={17} />{C.email}</a></li>}
        <li><a href={C.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a></li>
        <li><a href={C.github.url} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a></li>
        <li><MapPin size={17} />{T.location}</li>
      </ul>
    </div>
    <figure className="hero-visual">
      <div className="screen">
        <Waves run={run} />
        <img className="portrait" src={T.portrait} alt={T.portraitAlt} width="900" height="1451" fetchPriority="high" />
        {canRun && <button className="pause" onClick={toggle} aria-label={run ? 'Pause animation' : 'Play animation'}>{run ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}</button>}
      </div>
      <figcaption>{T.hero.caption}</figcaption>
    </figure>
    <dl className="glance">{T.glance.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </section>;
}

/* ---------- sections ---------- */
function About() {
  const A = T.about;
  return <Section id="about" title={A.title}>
    <p className="about-text">{A.text}</p>
    <div className="strengths">{A.strengths.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
  </Section>;
}

function Experience() {
  const E = T.experience;
  return <Section id="experience" title={E.title}>
    <ol className="roles">{E.roles.map(r => <li key={r.title}>
      <p className="role-when">{r.when}</p>
      <div><h3>{r.title}</h3><p className="role-place">{r.place}</p><ul className="bullets">{r.points.map(p => <li key={p}>{p}</li>)}</ul></div>
    </li>)}</ol>
  </Section>;
}

const Status = ({ s }) => <span className={`status st-${s}`}>{T.projects.status[s]}</span>;

function Projects({ onOpen }) {
  const P = T.projects;
  return <Section id="projects" title={P.title} note={P.note} wide>
    <div className="cards">{P.items.filter(p => p.featured).map(p => <article key={p.id} className="card">
      <div className="card-fig"><img src={p.cover || p.figures[0][0]} alt="" loading="lazy" className={`fit-${p.id}`} /></div>
      <div className="card-body">
        <p className="card-meta"><Status s={p.status} /><span>{p.kind}, {p.year}</span></p>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <p className="result"><b>{P.result}</b>{p.result}</p>
        <p className="card-skills">{p.skills.join(' · ')}</p>
        <button className="card-open" onClick={e => onOpen(p, e.currentTarget)} aria-label={`${P.open}: ${p.title}`}>{P.open}<ArrowRight size={16} /></button>
      </div>
    </article>)}</div>
    <h3 className="more-title">{P.more}</h3>
    <ul className="more">{P.items.filter(p => !p.featured).map(p => <li key={p.id}>
      <button onClick={e => onOpen(p, e.currentTarget)}>
        <span className="more-main"><b>{p.title}</b><span>{p.summary}{p.result && ` ${p.result}`}</span></span>
        <span className="more-side"><Status s={p.status} /><span>{p.kind}, {p.year}</span></span>
        <ArrowRight size={18} />
      </button>
    </li>)}</ul>
  </Section>;
}

function Dialog({ project: p, onClose }) {
  const ref = useRef(null), P = T.projects;
  useEffect(() => {
    const old = document.body.style.overflow; document.body.style.overflow = 'hidden';
    ref.current.querySelector('.dlg-close').focus();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('button, a[href]')];
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', key); };
  }, [onClose]);
  return <motion.div className="dlg-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title" initial={{ y: 24 }} animate={{ y: 0 }} exit={{ y: 12 }} transition={{ duration: 0.3, ease: EASE }}>
      <div className="dlg-head"><p className="card-meta"><Status s={p.status} /><span>{p.kind}, {p.year}</span></p><button className="dlg-close" onClick={onClose} aria-label={P.close}><X size={20} /></button></div>
      <h2 id="dlg-title">{p.title}</h2>
      <p className="dlg-formal">{p.formal}</p>
      <p className="dlg-sum">{p.summary}</p>
      {p.result && <p className="result"><b>{P.result}</b>{p.result}</p>}
      {p.figures.length > 0 && <div className="dlg-figs">{p.figures.map(([src, cap]) => <figure key={src}><img src={src} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>}
      {p.points.length > 0 && <div className="dlg-grid">
        <div><h3>{P.technical}</h3><ul className="bullets">{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul></div>
        <div><h3>{P.specs}</h3><dl className="spec">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </div>}
      {p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l}<ArrowUpRight size={16} /></a>)}
    </motion.div>
  </motion.div>;
}

function Skills() {
  return <Section id="skills" title={T.skills.title}>
    <dl className="skills">{T.skills.groups.map(([g, items]) => <div key={g}><dt>{g}</dt><dd><ul>{items.map(s => <li key={s}>{s}</li>)}</ul></dd></div>)}</dl>
  </Section>;
}

function Education() {
  const E = T.education;
  return <Section id="education" title={E.title}>
    <ol className="roles">
      <li><p className="role-when">{E.years}</p><div><h3>{E.degree}</h3><p className="role-place">{E.school}</p><p>{E.thesis}</p></div></li>
    </ol>
    <h3 className="sub-title">{E.recognition}</h3>
    <ol className="roles">{E.items.map(([h, p, y]) => <li key={h}><p className="role-when">{y}</p><div><h4>{h}</h4><p>{p}</p></div></li>)}</ol>
  </Section>;
}

function Contact() {
  const C = T.contact;
  return <Section id="contact" title={T.contactSection.title}>
    <p className="about-text">{T.contactSection.text}</p>
    <div className="contact-links">
      {C.email && <a href={`mailto:${C.email}`}><Mail size={19} />{C.email}</a>}
      <a href={C.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={19} />{C.linkedin.label}</a>
      <a href={C.github.url} target="_blank" rel="noopener noreferrer"><Github size={19} />{C.github.label}</a>
    </div>
    <CvButton />
  </Section>;
}

/* ---------- PDF version, shown only when printing ---------- */
function PrintCV() {
  const C = T.contact, E = T.education, P = T.projects;
  const picked = T.pdf.projects.map(id => P.items.find(p => p.id === id));
  return <div className="cv">
    <header><h1>{T.name}</h1><p>{T.headline}</p>
      <p className="cv-contact">{T.location}{C.email && <> | <a href={`mailto:${C.email}`}>{C.email}</a></>} | <a href={C.linkedin.url}>{C.linkedin.label}</a> | <a href={C.github.url}>{C.github.label}</a></p></header>
    <h2>Summary</h2><p>{T.pdf.summary}</p>
    <h2>{E.title}</h2>
    <div className="cv-item"><div className="cv-row"><h3>{E.degree}</h3><span>{E.years}</span></div><p className="cv-place">{E.school}</p><p>{E.thesis}</p></div>
    <h2>{T.experience.title}</h2>
    {T.experience.roles.map(r => <div className="cv-item" key={r.title}><div className="cv-row"><h3>{r.title}</h3><span>{r.when}</span></div><p className="cv-place">{r.place}</p><ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul></div>)}
    <h2>{P.title}</h2>
    {picked.map(p => <div className="cv-item" key={p.id}><div className="cv-row"><h3>{p.title}</h3><span>{P.status[p.status]}, {p.year}</span></div><p className="cv-place">{p.kind} | {p.skills.join(', ')}</p><p>{p.summary} {p.result}</p></div>)}
    <h2>{T.skills.title}</h2>
    {T.skills.groups.map(([g, s]) => <p key={g}><b>{g}:</b> {s.join(', ')}</p>)}
    <p><b>Languages:</b> {T.glance.find(g => g[0] === 'Languages')[1]}</p>
    <h2>{E.recognition}</h2>
    {E.items.map(([h, p, y]) => <div className="cv-item" key={h}><div className="cv-row"><h3>{h}</h3><span>{y}</span></div><p>{p}</p></div>)}
  </div>;
}

function App() {
  const reduced = useReducedMotion();
  const [play, setPlay] = useState(true);
  const [open, setOpen] = useState(null);
  const opener = useRef(null);
  const openProject = useCallback((p, el) => { opener.current = el; setOpen(p); }, []);
  const close = useCallback(() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }, []);
  return <MotionConfig reducedMotion="user">
    <div className="site">
      <a className="skip" href="#about">Skip to content</a>
      <TopBar />
      <main>
        <Hero run={play && !reduced} toggle={() => setPlay(p => !p)} canRun={!reduced} />
        <About />
        <Experience />
        <Projects onOpen={openProject} />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer"><span>© {new Date().getFullYear()} {T.name}</span><a href="#top">Back to top</a></footer>
      <AnimatePresence>{open && <Dialog key={open.id} project={open} onClose={close} />}</AnimatePresence>
    </div>
    <PrintCV />
  </MotionConfig>;
}

createRoot(document.getElementById('root')).render(<App />);
