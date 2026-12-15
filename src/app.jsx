import React, { useState, useEffect, useRef, useCallback, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Download, X, Github, Linkedin, Mail, MapPin, Play, Pause } from 'lucide-react';
import T from './content.js';
import { MotionOn } from './motion.js';
import { SignalRail, Stage, Finale } from './signal.jsx';
import { Simulator } from './simulator.jsx';
import { ThesisChart } from './chart.jsx';
import './styles.css';

const EASE = [0.2, 0.8, 0.2, 1];
const CvButton = () => <a className="btn btn-solid" href={T.cv} download><Download size={18} />{T.hero.cv}</a>;

function Section({ id, title, note, stage, children }) {
  return <section id={id} className="sec" aria-labelledby={`${id}-title`}>
    {stage && <Stage id={id} />}
    <div className="sec-head"><h2 id={`${id}-title`}>{title}</h2>{note && <p>{note}</p>}</div>
    <div className="sec-body">{children}</div>
  </section>;
}

/* ---------- top bar ---------- */
function TopBar({ on, toggle, canToggle }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return <header className="topbar">
    <a href="#top" className="brand">{T.name}</a>
    <nav className="topnav" aria-label="Sections">{T.nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>)}</nav>
    {canToggle && <button className="motion-btn" onClick={toggle} aria-pressed={on}>{on ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}{on ? T.motion.on : T.motion.off}</button>}
  </header>;
}

/* ---------- hero ---------- */
function Hero() {
  const C = T.contact, on = useContext(MotionOn), ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const py = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const [first, last] = T.name.split(' ');
  return <section id="top" className="hero" ref={ref} aria-labelledby="hero-name">
    <h1 id="hero-name"><span>{first}</span> <span>{last}</span></h1>
    <div id="hero-line" aria-hidden="true" />
    <div className="portrait-box"><motion.img className="portrait" style={on ? { y: py } : undefined} src={T.portrait} alt={T.portraitAlt} width="900" height="1451" fetchPriority="high" /></div>
    <div className="hero-copy">
      <p className="headline">{T.headline}</p>
      <p className="lead">{T.hero.lead}</p>
      <div className="cta-row"><CvButton /><a className="btn btn-line" href="#projects">{T.hero.projects}<ArrowRight size={18} /></a></div>
      <ul className="hero-links">
        {C.email && <li><a href={`mailto:${C.email}`}><Mail size={17} />{C.email}</a></li>}
        <li><a href={C.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={17} />LinkedIn</a></li>
        <li><a href={C.github.url} target="_blank" rel="noopener noreferrer"><Github size={17} />GitHub</a></li>
        <li><MapPin size={17} />{T.location}</li>
      </ul>
    </div>
  </section>;
}

function About() {
  const A = T.about;
  return <section id="about" className="sec about" aria-labelledby="about-title">
    <Stage id="about" />
    <dl className="glance">{T.glance.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <div className="about-main"><h2 id="about-title">{A.title}</h2><p className="about-text">{A.text}</p></div>
    <div className="strengths">{A.strengths.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
  </section>;
}

/* ---------- projects ---------- */
const Status = ({ s }) => <span className={`status st-${s}`}>{T.projects.status[s]}</span>;

// keeps hyphenated words such as Grid-Connected on one line
const Title = ({ text }) => text.split(/(\S+-\S+)/).map((w, i) => i % 2 ? <span key={i} className="nowrap">{w}</span> : w);

function Panel({ p, onOpen }) {
  const P = T.projects, on = useContext(MotionOn), ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return <article className="panel">
    <div className={`panel-fig ${p.chart ? 'has-chart' : ''}`} ref={ref}>{p.chart ? <ThesisChart data={p.chart} /> : <motion.img style={on ? { y, scale: 1.16 } : undefined} src={p.cover || p.figures[0][0]} alt="" loading="lazy" />}</div>
    <div className="panel-copy">
      <p className="meta"><Status s={p.status} /><span>{p.kind}, {p.year}</span></p>
      <h3><Title text={p.title} /></h3>
      <p className="panel-sum">{p.summary}</p>
      <p className="result"><b>{P.result}</b>{p.result}</p>
      <p className="panel-skills">{p.skills.join(', ')}</p>
      <button className="btn btn-line" onClick={e => onOpen(p, e.currentTarget)} aria-label={`${P.open}: ${p.title}`}>{P.open}<ArrowRight size={17} /></button>
    </div>
  </article>;
}

function Projects({ onOpen }) {
  const P = T.projects;
  return <Section id="projects" title={P.title} note={P.note} stage>
    {P.items.filter(p => p.featured).map(p => <Panel key={p.id} p={p} onOpen={onOpen} />)}
    <h3 className="more-title">{P.more}</h3>
    <ul className="more">{P.items.filter(p => !p.featured).map(p => <li key={p.id}><button onClick={e => onOpen(p, e.currentTarget)}>
      <b>{p.title}</b><span className="more-sum">{p.summary}{p.result && ` ${p.result}`}</span>
      <span className="meta"><Status s={p.status} /><span>{p.kind}, {p.year}</span></span><ArrowRight size={19} />
    </button></li>)}</ul>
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
      <div className="dlg-head"><p className="meta"><Status s={p.status} /><span>{p.kind}, {p.year}</span></p><button className="dlg-close" onClick={onClose} aria-label={P.close}><X size={20} /></button></div>
      <h2 id="dlg-title">{p.title}</h2>
      <p className="dlg-formal">{p.formal}</p>
      <p className="dlg-sum">{p.summary}</p>
      {p.result && <p className="result"><b>{P.result}</b>{p.result}</p>}
      {p.figures.length > 0 && <div className="dlg-figs">{p.figures.map(([src, cap]) => <figure key={src}><img src={src} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}</div>}
      {p.chart && <table className="dlg-table"><caption>{p.chart.title}</caption><thead><tr><th scope="col">{p.chart.x}</th>{p.chart.series.map(s => <th key={s} scope="col">{s}</th>)}</tr></thead><tbody>{p.chart.rows.map(r => <tr key={r[0]}><th scope="row">{r[0].toFixed(2)}</th><td>{r[1].toFixed(2)}%</td><td>{r[2].toFixed(2)}%</td></tr>)}</tbody></table>}
      {p.points.length > 0 && <div className="dlg-grid">
        <div><h3>{P.technical}</h3><ul className="bullets">{p.points.map(pt => <li key={pt}>{pt}</li>)}</ul></div>
        <div><h3>{P.specs}</h3><dl className="spec">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </div>}
      {p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l}<ArrowUpRight size={16} /></a>)}
    </motion.div>
  </motion.div>;
}

/* ---------- experience, education, skills ---------- */
const Row = ({ when, title, place, children }) => <li><p className="when">{when}</p><div><h3>{title}</h3>{place && <p className="place">{place}</p>}{children}</div></li>;

function Experience() {
  const E = T.experience;
  return <Section id="experience" title={E.title} stage>
    <ol className="rows">{E.roles.map(r => <Row key={r.title} when={r.when} title={r.title} place={r.place}><ul className="bullets">{r.points.map(p => <li key={p}>{p}</li>)}</ul></Row>)}</ol>
  </Section>;
}
function Skills() {
  return <Section id="skills" title={T.skills.title}>
    <dl className="skills">{T.skills.groups.map(([g, items]) => <div key={g}><dt>{g}</dt><dd>{items.join(', ')}</dd></div>)}</dl>
  </Section>;
}
function Education() {
  const E = T.education;
  return <Section id="education" title={E.title}>
    <ol className="rows"><Row when={E.years} title={E.degree} place={E.school}><p>{E.thesis}</p></Row></ol>
    <h3 className="more-title">{E.recognition}</h3>
    <ol className="rows">{E.items.map(([h, p, y]) => <Row key={h} when={y} title={h}><p>{p}</p></Row>)}</ol>
  </Section>;
}
function Contact() {
  const C = T.contact;
  return <section id="contact" className="contact" aria-labelledby="contact-title">
    <Finale />
    <div className="sec contact-in"><Stage id="contact" />
      <h2 id="contact-title">{T.contactSection.title}</h2>
      <p className="about-text">{T.contactSection.text}</p>
      <div className="contact-links">
        {C.email && <a href={`mailto:${C.email}`}><Mail size={22} />{C.email}</a>}
        <a href={C.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={22} />{C.linkedin.label}</a>
        <a href={C.github.url} target="_blank" rel="noopener noreferrer"><Github size={22} />{C.github.label}</a>
      </div>
      <CvButton />
    </div>
  </section>;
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
  const [play, setPlay] = useState(() => { try { return localStorage.getItem('gs-motion') !== 'off'; } catch { return true; } });
  const on = play && !reduced;
  const [open, setOpen] = useState(null);
  const opener = useRef(null), page = useRef(null);
  useEffect(() => { document.documentElement.dataset.motion = on ? 'on' : 'off'; }, [on]);
  const toggle = () => { setPlay(!play); try { localStorage.setItem('gs-motion', play ? 'off' : 'on'); } catch {} };
  const openProject = useCallback((p, el) => { opener.current = el; setOpen(p); }, []);
  const close = useCallback(() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }, []);
  return <MotionOn.Provider value={on}><MotionConfig reducedMotion={on ? 'never' : 'always'}>
    <div className="site">
      <a className="skip" href="#about">Skip to content</a>
      <TopBar on={on} toggle={toggle} canToggle={!reduced} />
      <div className="page" ref={page}>
        <SignalRail page={page} />
        <main>
          <Hero />
          <About />
          <Simulator />
          <Projects onOpen={openProject} />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
        <footer className="footer"><span>© {new Date().getFullYear()} {T.name}</span><a href="#top">Back to top</a></footer>
      </div>
      <AnimatePresence>{open && <Dialog key={open.id} project={open} onClose={close} />}</AnimatePresence>
    </div>
    <PrintCV />
  </MotionConfig></MotionOn.Provider>;
}

createRoot(document.getElementById('root')).render(<App />);
