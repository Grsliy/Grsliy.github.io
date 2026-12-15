import React, { useState, useEffect, useRef, useContext, createContext } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useSpring, useReducedMotion, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ArrowRight, Play, X, Menu, Mail, MapPin, Linkedin, Github, Download, Pause, Search, Plus, Minus, ChevronLeft, ChevronRight, ExternalLink, Copyright, LayoutGrid, GalleryHorizontal } from 'lucide-react';
import data from './content.js';
import './styles.css';
import './extra.css';
import './print.css';

const T = data.site;
const linkedin = data.contact.linkedin, github = data.contact.github, email = data.contact.email;
const isDiagram = src => /cover-|chart/.test(src);

// Content entries in the shape the template components expect
const archive = data.projects.items.map(p => {
  const shots = p.figures.map(([image, caption]) => ({ image, caption }));
  return { ...p, type: shots.length > 1 ? 'render' : 'image', role: p.formal, description: p.summary, renders: shots, media: shots[0]?.image || p.image };
});
archive.sort((x, y) => (y.featured ? 1 : 0) - (x.featured ? 1 : 0));
const byId = id => archive.find(p => p.id === id);
const featured = archive.filter(p => p.featured);
const experiences = data.experience.roles;
const guidebooks = data.publications.items.filter(p => p.kind === 'Guidebook');

const MotionContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];
// Items above the screen count as visible. Otherwise an item at the top edge moves in and out without end.
const FROM_BELOW = '100000px 0px 0px 0px';
const categories = [T.work.all, ...new Set(archive.map(p => p.category))];

function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const enabled = useContext(MotionContext);
  const Component = motion[as];
  return <Component className={className} initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.12, margin: FROM_BELOW }} transition={{ duration: enabled ? 0.75 : 0, delay, ease: EASE }}>{children}</Component>;
}

function MediaImage({ src, alt, className = '', priority = false, ...props }) {
  const [state, setState] = useState('loading');
  const imgRef = useRef(null);
  useEffect(() => {
    const img = imgRef.current;
    // Cached images can finish before React attaches onLoad.
    setState(img?.complete ? (img.naturalWidth ? 'loaded' : 'error') : 'loading');
  }, [src]);
  return <span className={`media-image ${state} ${className}`}>
    {state === 'error' && <span className="image-fallback"><span className="display">{T.fallback.mark}</span><span>{T.fallback.text}</span></span>}
    <img ref={imgRef} src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="960" height="600" onLoad={() => setState('loaded')} onError={e => {
      if (e.currentTarget.src.includes('maxresdefault.jpg')) e.currentTarget.src = e.currentTarget.src.replace('maxresdefault.jpg', 'hqdefault.jpg');
      else setState('error');
    }} {...props} />
  </span>;
}

function Magnetic({ children, className = '', ...props }) {
  const enabled = useContext(MotionContext);
  const x = useSpring(0, { stiffness: 220, damping: 20 });
  const y = useSpring(0, { stiffness: 220, damping: 20 });
  return <motion.a className={className} style={{ x, y }} onPointerMove={e => {
    if (!enabled || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.12); y.set((e.clientY - r.top - r.height / 2) * 0.2);
  }} onPointerLeave={() => { x.set(0); y.set(0); }} {...props}>{children}</motion.a>;
}

function Header({ enabled, onToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    // The last section can be too short to reach the top, so the page end counts as reaching it.
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      const passed = sections.filter(el => el.getBoundingClientRect().top < window.innerHeight * 0.35);
      setActive((atEnd ? sections.at(-1) : passed.at(-1) || sections[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label={T.homeAria}>{T.wordmark}<span>.</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{T.nav.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>{label}</a>)}</nav>
    <div className="header-actions"><button className="motion-toggle" onClick={onToggle} aria-label={enabled ? 'Pause animation' : 'Turn animation on'} aria-pressed={!enabled}>{enabled ? <Pause size={13} /> : <Play size={13} />}<span>Motion {enabled ? 'on' : 'off'}</span></button><a className="header-contact" href="#contact">{T.letsTalk} <ArrowUpRight size={16} /></a><button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button></div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{[['home', T.home], ...T.nav].map(([id, label], i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i + 1}</span>{label}<ArrowUpRight size={18} /></a>)}</motion.nav>}</AnimatePresence>
  </header>;
}

function Hero({ onProject }) {
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const H = T.hero;
  return <section id="home" className="hero" ref={ref}>
    <div className="hero-top"><span>{H.topline[0]}<br/><span className="muted">{H.topline[1]}</span></span><span className="availability"><i />{H.status}</span></div>
    <motion.div className="hero-title display" aria-hidden="true" style={enabled ? { y: titleY } : {}} initial={enabled ? { clipPath: 'inset(0 0 100% 0)' } : false} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.4, ease: EASE }}>{H.title}</motion.div>
    <motion.div className="hero-portrait" style={enabled ? { y: portraitY, scale: portraitScale } : {}} initial={enabled ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}><img src={data.portrait} alt={data.portraitAlt} width="900" height="1451" fetchPriority="high" /></motion.div>
    <motion.div className="hero-intro" style={enabled ? { y: copyY } : {}} initial={enabled ? { opacity: 0, x: -35 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.35, ease: EASE }}>
      <p className="handwriting">{H.hello}</p><h1 className="display">{H.name}<span>.</span></h1><p className="hero-role">{H.roleLines[0]} <br />{H.roleLines[1]}</p><p className="hero-description">{H.description}</p>
      <Magnetic href="#portfolio" className="primary-link">{H.cta} <ArrowDown size={17}/></Magnetic>
      <span className="hero-location"><MapPin size={12} /> {H.location}</span>
    </motion.div>
    <motion.div className="hero-side" initial={enabled ? { opacity: 0, x: 30 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.55, ease: EASE }}>
      <div className="hero-manifesto"><span className="crosshair" aria-hidden="true">✳</span><p>{H.manifesto[0]}<br />{H.manifesto[1]}</p></div>
      <div className="hero-stats"><div><span className="display">{archive.length}</span><p>{H.stats.projects[0]}<br/>{H.stats.projects[1]}</p></div><div><span className="display">{experiences.length}</span><p>{H.stats.roles[0]}<br/>{H.stats.roles[1]}</p></div><div className="hero-award-stat"><span className="display">{guidebooks.length}</span><a href="#publications">{H.stats.guidebooks}<ArrowUpRight size={12}/></a></div><a href={data.cv} download aria-label={H.cv}><Download size={16}/><span>{H.cv}</span></a></div>
    </motion.div>
    <div className="hero-bottom"><button className="reel-button" onClick={() => onProject(featured[0])}><span className="play-circle"><ArrowUpRight size={12} /></span>{H.reel[0]}<span className="muted">{H.reel[1]}</span></button><span className="hero-scroll">{H.scroll} <ArrowDown size={13}/></span><span className="edition">{H.edition}</span></div>
  </section>;
}

function ProjectCard({ project, index, onOpen }) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-12, 12]);
  return <motion.article ref={ref} className="project-card" layout initial={enabled ? { opacity: 0, y: 32 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.08, margin: FROM_BELOW }} transition={{ duration: enabled ? 0.6 : 0, delay: (index % 3) * 0.06, ease: EASE }} exit={{ opacity: 0, scale: 0.96 }}>
    <button className="project-open" onClick={() => onOpen(project)} aria-label={`View ${project.title}`}><motion.div className="project-picture" style={enabled ? { y } : {}}><MediaImage src={project.image} alt=""/></motion.div><span className="project-type">{project.type === 'render' ? T.work.types.set : isDiagram(project.image) ? T.work.types.diagram : T.work.types.image}</span><span className="project-hover"><ArrowUpRight size={22}/></span><span className="project-frame" aria-hidden="true" /></button>
    <button className="project-caption" onClick={() => onOpen(project)}><span className="project-number display">{String(index + 1).padStart(2, '0')}</span><span><h3>{project.title}</h3><span className="project-category">{project.category}{project.year ? ` / ${project.year}` : ''}</span></span><ArrowUpRight size={20}/></button>
  </motion.article>;
}

// One row that slides sideways (swipe, mouse drag, arrows, or keyboard), or a grid with every item.
function useRail(count) {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const [all, setAll] = useState(false);
  const [pos, setPos] = useState({ left: 0, size: 1 });
  const measure = React.useCallback(() => {
    const el = ref.current; if (!el) return;
    // scrollWidth also counts cards that are still animating, so the width comes from the layout itself.
    const first = el.firstElementChild, last = el.lastElementChild;
    const content = first ? last.offsetLeft + last.offsetWidth - first.offsetLeft + parseFloat(getComputedStyle(el).paddingRight) : 0;
    const width = Math.max(content, el.clientWidth);
    setPos({ left: el.scrollLeft / width, size: el.clientWidth / width });
  }, []);
  useEffect(() => {
    if (all || !ref.current) return;
    ref.current.scrollLeft = 0; measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current);
    // Filtered cards leave after their exit animation, so measure again once they are gone.
    const cards = new MutationObserver(measure);
    cards.observe(ref.current, { childList: true });
    return () => { observer.disconnect(); cards.disconnect(); };
  }, [all, count, measure]);
  const move = direction => ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.8, behavior: enabled ? 'smooth' : 'instant' });
  const onPointerDown = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = ref.current, startX = e.clientX, startLeft = el.scrollLeft;
    let dragged = false;
    const onMove = ev => {
      if (!dragged && Math.abs(ev.clientX - startX) < 6) return;
      dragged = true; el.classList.add('dragging'); el.scrollLeft = startLeft - (ev.clientX - startX);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
      el.classList.remove('dragging');
      if (!dragged) return;
      // A drag that ends on a card must not open it
      const stop = ev => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', stop, { capture: true, once: true });
      setTimeout(() => window.removeEventListener('click', stop, { capture: true }), 0);
    };
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  };
  const props = all ? {} : { onScroll: measure, onPointerDown, onDragStart: e => e.preventDefault() };
  return { ref, all, setAll, pos, move, props };
}

function RailControls({ rail, name }) {
  const R = T.rail, { all, setAll, pos, move } = rail, fits = pos.size > 0.995;
  return <div className="rail-controls">
    {!all && !fits && <><button className="icon-button" onClick={() => move(-1)} disabled={pos.left < 0.005} aria-label={`Previous ${name}`}><ChevronLeft size={18}/></button><button className="icon-button" onClick={() => move(1)} disabled={pos.left + pos.size > 0.995} aria-label={`Next ${name}`}><ChevronRight size={18}/></button></>}
    {(all || !fits) && <button className="text-link rail-toggle" onClick={() => setAll(!all)} aria-pressed={all} aria-label={`${all ? R.slide : R.all}, ${name}`}>{all ? R.slide : R.all}{all ? <GalleryHorizontal size={17}/> : <LayoutGrid size={17}/>}</button>}
  </div>;
}

function RailProgress({ rail }) {
  if (rail.all || rail.pos.size > 0.995) return null;
  return <div className="rail-progress" aria-hidden="true"><span style={{ width: `${rail.pos.size * 100}%`, left: `${rail.pos.left * 100}%` }}/></div>;
}

function Tabs({ id, label, items, value, onChange }) {
  return <div className="filters" role="group" aria-label={label}>
    {items.map(c => <button key={c} className={value === c ? 'selected' : ''} aria-pressed={value === c} onClick={() => onChange(c)}>{c}{c === value && <motion.span className="filter-line" layoutId={`filter-line-${id}`}/>}</button>)}
  </div>;
}

function Portfolio({ onProject }) {
  const [category, setCategory] = useState(T.work.all);
  const [query, setQuery] = useState('');
  const results = archive.filter(p => (category === T.work.all || p.category === category) && `${p.title} ${p.category} ${p.role} ${p.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  const rail = useRail(category + query + results.length);
  return <section id="portfolio" className="portfolio section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">{T.work.eyebrow}</span><h2>{T.work.title}<span className="accent">.</span></h2></div><RailControls rail={rail} name="projects"/></Reveal>
    <Reveal className="portfolio-toolbar">
      <Tabs id="work" label="Work categories" items={categories} value={category} onChange={setCategory}/>
      <label className="search-box"><Search size={15}/><span>{T.work.search}</span><input aria-label="Search work" type="search" placeholder={T.work.placeholder} value={query} onChange={e => setQuery(e.target.value)}/></label>
    </Reveal>
    <motion.div ref={rail.ref} className={rail.all ? 'project-grid' : 'project-grid rail'} layout layoutScroll {...rail.props}><AnimatePresence mode="popLayout">{results.map((p, i) => <ProjectCard key={p.category + p.title + p.media} project={p} index={i} onOpen={onProject}/>)}</AnimatePresence></motion.div>
    <RailProgress rail={rail}/>
    {results.length === 0 && <div className="empty-state"><p>Nothing found for “{query}”.</p><button className="text-link" onClick={() => { setQuery(''); setCategory(T.work.all); }}>{T.work.reset} <X size={15}/></button></div>}
  </section>;
}

function Breakdown() {
  const B = T.breakdown;
  const ref = useRef(null);
  const enabled = useContext(MotionContext);
  const [manual, setManual] = useState(false);
  const [cut, setCut] = useState(65);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  useMotionValueEvent(scrollYProgress, 'change', v => { if (!manual && enabled) setCut(Math.round(90 - v * 80)); });
  const titleX = useTransform(scrollYProgress, [0, 1], [30, -30]);
  return <section className="breakdown section-wrap" ref={ref} aria-labelledby="breakdown-title">
    <Reveal className="breakdown-copy"><span className="eyebrow">{B.eyebrow}</span><motion.h2 id="breakdown-title" className="display" style={enabled ? { x: titleX } : {}}>{B.title[0]}<br/><span className="accent">{B.title[1]}</span></motion.h2><p>{B.text}</p><span className="breakdown-credit">{B.credit[0]}<br/>{B.credit[1]}</span></Reveal>
    <Reveal className="comparison"><div className="comparison-stage" style={{ '--cut': `${enabled || manual ? cut : 50}%` }}><MediaImage src={B.before[1]} alt={B.before[2]}/><div className="comparison-final"><MediaImage src={B.after[1]} alt={B.after[2]}/></div><span className="comparison-label raw-label">{B.before[0]}</span><span className="comparison-label final-label">{B.after[0]}</span><div className="comparison-divider"><span><ChevronLeft size={14}/><ChevronRight size={14}/></span></div><input aria-label="Compare before and after the filter" aria-valuetext={`${cut}% before, ${100 - cut}% after the filter`} type="range" min="0" max="100" value={enabled || manual ? cut : 50} onChange={e => { setManual(true); setCut(Number(e.target.value)); }}/></div><div className="comparison-caption"><span>{B.caption[0]}</span><span>{B.caption[1]}</span></div></Reveal>
  </section>;
}

// Filter inductance against current, with the distortion measured at six simulated currents.
function Saturation({ onProject }) {
  const S = T.saturation, { points, model } = S;
  const enabled = useContext(MotionContext);
  const [step, setStep] = useState(S.start);
  const [amps, open, closed, note] = points[step];
  const AXIS = { amps: 24, henry: 5, bar: 6 };
  const inductance = a => model.inductance / (1 + (a / model.current) ** 2);
  const x = a => a / AXIS.amps * 100, y = a => 100 - inductance(a) / AXIS.henry * 100;
  const curve = 'M' + Array.from({ length: 97 }, (_, i) => i / 4).map(a => `${x(a).toFixed(2)} ${y(a).toFixed(2)}`).join('L');
  const moving = useSpring(amps, { stiffness: 120, damping: 24 });
  useEffect(() => { enabled ? moving.set(amps) : moving.jump(amps); }, [amps, enabled, moving]);
  const left = useTransform(moving, a => `${x(a)}%`), top = useTransform(moving, a => `${y(a)}%`);
  const clipPath = useTransform(moving, a => `inset(-10% ${100 - x(a)}% -10% 0)`);
  const removed = Math.round((1 - closed / open) * 100);
  const drawing = (className, style) => <motion.svg className={className} style={style} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={curve} vectorEffect="non-scaling-stroke"/></motion.svg>;
  return <section className="saturation section-wrap" aria-labelledby="saturation-title">
    <Reveal className="saturation-copy"><span className="eyebrow">{S.eyebrow}</span><h2 id="saturation-title" className="display">{S.title[0]}<br/><span className="accent">{S.title[1]}</span></h2><p>{S.text}</p><button className="text-link" onClick={() => onProject(byId('thesis'))}>{S.button}<ArrowUpRight size={18}/></button><span className="saturation-credit">{S.credit[0]}<br/>{S.credit[1]}</span></Reveal>
    <Reveal className="saturation-panel">
      <div className="saturation-head"><span>{S.curve}</span><span>{inductance(amps).toFixed(1)} of {model.inductance.toFixed(1)} mH</span></div>
      <div className="saturation-chart" role="img" aria-label={`${S.curve} falls from ${model.inductance.toFixed(1)} mH at low current to ${inductance(amps).toFixed(1)} mH at ${amps.toFixed(2)} A`}>
        {drawing('curve-rest')}{drawing('curve-done', { clipPath })}
        <span className="saturation-limit" style={{ left: `${x(model.current)}%` }}><span>{model.current.toFixed(1)} A, {S.limit}</span></span>
        {points.map(([a]) => <span key={a} className="saturation-mark" style={{ left: `${x(a)}%`, top: `${y(a)}%` }}/>)}
        <span className="saturation-axis"><span>0 A</span><span>{AXIS.amps} A</span></span>
        <motion.span className="saturation-dot" style={{ left, top }}/>
      </div>
      <label className="saturation-slider"><span>{S.slider}</span><output>{amps.toFixed(2)} A</output>
        <input type="range" min="0" max={points.length - 1} step="1" value={step} onChange={e => setStep(Number(e.target.value))} style={{ '--fill': `${step / (points.length - 1) * 100}%` }} aria-valuetext={`${amps.toFixed(2)} A. ${S.bars[0]} ${open.toFixed(2)}%, ${S.bars[1].toLowerCase()} ${closed.toFixed(2)}%`}/>
      </label>
      <div className="saturation-ticks" aria-hidden="true">{points.map(([a], i) => <span key={a} className={i === step ? 'current' : ''} onClick={() => setStep(i)}>{a.toFixed(1)}</span>)}</div>
      <div className="saturation-result">
        <div className="saturation-bars">{[open, closed].map((value, i) => <div key={S.bars[i]} className={i ? 'controlled' : ''}><span>{S.bars[i]}</span><strong>{value.toFixed(2)}%</strong><i><b style={{ width: `${value / AXIS.bar * 100}%` }}/></i></div>)}</div>
        <p className="saturation-removed"><span className="display">{removed}%</span>{S.removed}</p>
      </div>
      <p className="saturation-note">{note}</p>
    </Reveal>
  </section>;
}

function Publications({ onProject }) {
  const P = T.publications;
  const { items, groups, all } = data.publications;
  const [group, setGroup] = useState(all);
  const tabs = [all, ...groups.filter(([id]) => items.some(p => p.group === id)).map(([, name]) => name)];
  const shown = items.filter(p => group === all || groups.find(([id]) => id === p.group)[1] === group);
  const rail = useRail(group);
  return <section id="publications" className="publications section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">{P.eyebrow}</span><h2>{P.title}<span className="accent">.</span></h2></div><RailControls rail={rail} name="publications"/></Reveal>
    {tabs.length > 2 && <Reveal className="portfolio-toolbar"><Tabs id="publications" label="Publication groups" items={tabs} value={group} onChange={setGroup}/></Reveal>}
    <ol ref={rail.ref} className={rail.all ? 'publication-grid' : 'publication-grid rail'} {...rail.props}>{shown.map((p, i) => {
      const cover = <span className={`publication-cover ${p.cover ? '' : 'original'}`} aria-hidden="true"><MediaImage src={p.image} alt=""/>{p.cover && <><span className="publication-kind">{p.kind}</span><span className="publication-name display">{p.cover[0]}<br/><span className="accent">{p.cover[1]}</span></span></>}{p.project && <span className="project-hover"><ArrowUpRight size={22}/></span>}</span>;
      const label = data.publications.copyright[p.copyright];
      return <Reveal as="li" className="publication" key={p.title} delay={i * .06}>
        {p.project ? <button onClick={() => onProject(byId(p.project))} aria-label={`${P.view}: ${p.title}`}>{cover}</button> : cover}
        {label && <p className={`publication-copyright ${p.copyright}`}><Copyright size={13} aria-hidden="true"/>{label}</p>}
        <p className="publication-status"><span>{p.status}</span>{p.cover ? p.year : `${p.kind}, ${p.year}`}</p><h3>{p.title}</h3><p className="publication-text">{p.text}</p>
      </Reveal>; })}</ol>
    <RailProgress rail={rail}/>
  </section>;
}

const processSteps = T.about.process;
function About() {
  const enabled = useContext(MotionContext);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 75%'] });
  return <section id="about" className="about section-wrap" ref={ref}>
    <Reveal className="about-lead"><div><span className="eyebrow">{T.about.eyebrow}</span><h2 className="display">{T.about.title[0]}<br/>{T.about.title[1]}<span className="accent">{T.about.title[2]}</span></h2></div><p>{T.about.text}</p></Reveal>
    <div className="studio-grid">
      <Reveal className="education-panel"><h3 className="panel-heading">{T.about.panelHeading}</h3><p className="eyebrow accent">{T.about.eduLabel}</p><div className="education-row"><strong>{data.education.school}</strong><span>{data.education.years}</span><p>{data.education.degree}</p><p>{data.education.thesis}</p></div><p className="eyebrow accent skills-heading">{T.about.toolkitLabel}</p><div className="skill-tags">{data.skills.groups.flatMap(([, items]) => items).map(s => <span key={s}>{s}</span>)}</div></Reveal>
      <div className="process-panel"><Reveal><h3 className="panel-heading">{T.about.processHeading}</h3></Reveal><div className="process-list"><div className="process-track"><motion.div style={{ scaleY: enabled ? scrollYProgress : 1 }}/></div>{processSteps.map(([num, title, text], i) => <Reveal key={num} className="process-row" delay={i * 0.035}><span className="process-num display">{num}</span><span className="process-node"/><div><h4>{title}</h4><p>{text}</p></div></Reveal>)}</div></div>
      <Reveal className="quote-panel"><span className="quote-mark display">“</span><blockquote>{T.about.quote.lines[0]} <br/>{T.about.quote.lines[1]} <br/><em>{T.about.quote.em[0]} <br/>{T.about.quote.em[1]}</em></blockquote><span className="handwriting">{T.about.quote.sign}</span><div className="quote-bottom">{T.about.quote.bottom[0]}<br/>{T.about.quote.bottom[1]}<span className="quote-symbol" aria-hidden="true">✳</span></div></Reveal>
    </div>
  </section>;
}

function Journey({ onProject }) {
  const [open, setOpen] = useState(0);
  return <section id="experience" className="journey section-wrap">
    <Reveal className="section-heading"><div><span className="eyebrow">{T.journey.eyebrow}</span><h2>{T.journey.title}<span className="accent">.</span></h2></div><a className="text-link" href={data.cv} download>{T.journey.resume}<Download size={16}/></a></Reveal>
    <div className="journey-grid"><div className="experience-list">{experiences.map((job, i) => <Reveal className={`experience-row ${open === i ? 'is-open' : ''}`} key={job.title}><button aria-expanded={open === i} aria-controls={`job-${i}`} onClick={() => setOpen(open === i ? null : i)}><span className="experience-date">{job.when}</span><span><h3>{job.title}</h3><span className="experience-place">{job.place}</span></span>{open === i ? <Minus size={18}/> : <Plus size={18}/>}</button><AnimatePresence initial={false}>{open === i && <motion.div id={`job-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}><p>{job.points.join(' ')}</p></motion.div>}</AnimatePresence></Reveal>)}</div>
    <Reveal className="awards-panel"><p className="eyebrow">{T.journey.milestonesEyebrow}</p><h3 className="display">{T.journey.milestonesTitle[0]}<br/><span className="accent">{T.journey.milestonesTitle[1]}</span></h3><div className="award-list">{T.journey.milestones.map(([title, year, id], i) => <button key={title} onClick={() => onProject(byId(id))}><span>{String(i + 1).padStart(2, '0')}</span><span>{title}<small>{year}</small></span><ArrowUpRight size={19}/></button>)}</div></Reveal></div>
  </section>;
}

function Contact({ onProject }) {
  const C = T.contact;
  const external = { target: '_blank', rel: 'noopener noreferrer' };
  return <section id="contact" className="contact section-wrap">
    <div className="contact-grid"><Reveal className="contact-intro"><span className="eyebrow">{C.eyebrow}</span><h2 className="display">{C.title[0]}<br/>{C.title[1]}<span className="accent">.</span></h2><p>{C.text}</p>{email ? <Magnetic href={`mailto:${email}`} className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>{C.ctaEmail}</Magnetic> : <Magnetic href={linkedin.url} {...external} className="contact-cta"><span className="round-arrow"><ArrowUpRight size={21}/></span>{C.ctaLinkedin}</Magnetic>}</Reveal>
    <Reveal className="contact-links" delay={0.1}>{email && <a href={`mailto:${email}`}><Mail/><span><small>EMAIL</small>{email}</span><ArrowUpRight size={16}/></a>}<a href={linkedin.url} {...external}><Linkedin/><span><small>LINKEDIN</small>{linkedin.label.replace('linkedin.com', '')}</span><ArrowUpRight size={16}/></a><a href={github.url} {...external}><Github/><span><small>GITHUB</small>{github.label}</span><ArrowUpRight size={16}/></a><a href={data.cv} download><Download/><span><small>CV</small>PDF, two pages</span><ArrowDown size={16}/></a><div><MapPin/><span><small>BASED IN</small>{data.location}</span></div></Reveal>
    <Reveal className="contact-reel" delay={0.2}><button onClick={() => onProject(byId(C.card.project))} aria-label={C.card.aria}><div className="reel-screen"><span className="reel-screen-top">{C.card.top[0]}<span>{C.card.top[1]}</span></span><MediaImage src={byId(C.card.project).image} alt=""/><span className="reel-screen-title display">{C.card.title[0]}<br/><span>{C.card.title[1]}</span></span><span className="play-circle"><ArrowUpRight size={18}/></span></div><span className="reel-caption">{C.card.caption}</span></button></Reveal></div>
  </section>;
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const [shot, setShot] = useState(0);
  const enabled = useContext(MotionContext);
  const shots = project.renders.length ? project.renders : [{ image: project.image }];
  const current = shots[shot];
  useEffect(() => {
    const previous = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ref.current?.focus();
    const listener = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = [...ref.current.querySelectorAll('button, a[href]')].filter(n => n.getClientRects().length);
        const first = nodes[0], last = nodes.at(-1);
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', listener);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', listener); previous?.focus(); };
  }, [onClose]);
  const change = d => setShot((shot + d + shots.length) % shots.length);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" tabIndex="-1" initial={enabled ? { y: 45, scale: 0.97 } : false} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dialog-heading"><span className="eyebrow">{project.category} / {project.year} / {data.projects.status[project.status]}</span><button onClick={onClose} className="icon-button" aria-label="Close"><X/></button></div>
      <div className="dialog-media still"><MediaImage src={current.image} alt={current.caption || `Diagram for ${project.title}`} priority/></div>
      {(shots.length > 1 || current.caption) && <div className="render-controls"><span className="shot-caption">{current.caption}</span>{shots.length > 1 && <div className="shot-controls"><button className="icon-button" aria-label="Previous image" onClick={() => change(-1)}><ChevronLeft/></button><span>IMAGE {shot + 1} / {shots.length}</span><button className="icon-button" aria-label="Next image" onClick={() => change(1)}><ChevronRight/></button></div>}</div>}
      <div className="dialog-description"><div><h2 id="dialog-title">{project.title}</h2><span className="accent">{project.role}</span><p>{project.description}</p>{project.result && <p className="dialog-result"><strong>{data.projects.result}: </strong>{project.result}</p>}</div>{project.links.map(([label, url]) => <a key={url} className="outline-button" href={url} target="_blank" rel="noopener noreferrer">{label}<ExternalLink size={15}/></a>)}</div>
      {project.points.length > 0 && <div className="dialog-tech"><div><h3 className="eyebrow accent">{data.projects.technical}</h3><ul>{project.points.map(p => <li key={p}>{p}</li>)}</ul></div><dl>{project.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>}
    </motion.div>
  </motion.div>;
}

/* ---------- PDF version, shown only when printing ---------- */
function PrintCV() {
  const C = data.contact, E = data.education, P = data.projects;
  const picked = data.pdf.projects.map(id => P.items.find(p => p.id === id));
  return <div className="cv">
    <header><h1>{data.name}</h1><p>{data.headline}</p>
      <p className="cv-contact">{data.location}{C.email && <> | <a href={`mailto:${C.email}`}>{C.email}</a></>} | <a href={C.linkedin.url}>{C.linkedin.label}</a> | <a href={C.github.url}>{C.github.label}</a></p></header>
    <h2>Summary</h2><p>{data.pdf.summary}</p>
    <h2>{E.title}</h2>
    <div className="cv-item"><div className="cv-row"><h3>{E.degree}</h3><span>{E.years}</span></div><p className="cv-place">{E.school}</p><p>{E.thesis}</p></div>
    <h2>{data.experience.title}</h2>
    {data.experience.roles.map(r => <div className="cv-item" key={r.title}><div className="cv-row"><h3>{r.title}</h3><span>{r.when}</span></div><p className="cv-place">{r.place}</p><ul>{r.points.map(p => <li key={p}>{p}</li>)}</ul></div>)}
    <h2>{P.title}</h2>
    {picked.map(p => <div className="cv-item" key={p.id}><div className="cv-row"><h3>{p.title}</h3><span>{P.status[p.status]}, {p.year}</span></div><p className="cv-place">{p.kind} | {p.skills.join(', ')}</p><p>{p.summary} {p.result}</p></div>)}
    <h2>{data.publications.title}</h2>
    {data.publications.items.filter(p => p.pdf).map(p => <div className="cv-item" key={p.title}><div className="cv-row"><h3>{p.title}</h3><span>{p.year}</span></div><p>{p.pdf}</p></div>)}
    <h2>{data.skills.title}</h2>
    {data.skills.groups.map(([g, s]) => <p key={g}><b>{g}:</b> {s.join(', ')}</p>)}
    <p><b>Languages:</b> {data.glance.find(g => g[0] === 'Languages')[1]}</p>
    <h2>{E.recognition}</h2>
    {E.items.map(([h, p, y]) => <div className="cv-item" key={h}><div className="cv-row"><h3>{h}</h3><span>{y}</span></div><p>{p}</p></div>)}
  </div>;
}

function App() {
  const reduced = useReducedMotion();
  const [motionOn, setMotionOn] = useState(() => { try { return localStorage.getItem(T.motionKey) !== 'off'; } catch { return true; } });
  const enabled = motionOn && !reduced;
  const [project, setProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = enabled ? 'on' : 'off'; }, [enabled]);
  const toggle = () => { setMotionOn(!motionOn); try { localStorage.setItem(T.motionKey, motionOn ? 'off' : 'on'); } catch {} };
  const close = React.useCallback(() => setProject(null), []);
  return <MotionContext.Provider value={enabled}>
    <MotionConfig reducedMotion={enabled ? 'user' : 'always'} transition={{ ease: EASE }}>
      <div className="site">
      <a className="skip-link" href="#portfolio">Skip to work</a>
      <motion.div className="reading-progress" style={{ scaleX: enabled ? progress : scrollYProgress }}/>
      <Header enabled={enabled} onToggle={toggle}/>
      <main>
        <Hero onProject={setProject}/>
        <Portfolio onProject={setProject}/>
        <Publications onProject={setProject}/>
        <Breakdown/>
        <Saturation onProject={setProject}/>
        <About/>
        <Journey onProject={setProject}/>
        <Contact onProject={setProject}/>
      </main>
      <footer className="footer">
        <a className="wordmark" href="#home">{T.wordmark}<span>.</span></a>
        <span>© {new Date().getFullYear()} {data.name.toUpperCase()}.</span>
        <div>
          <a href={linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
          <a href={github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17}/></a>
          <a href="#home" aria-label="Back to top"><ArrowUpRight size={18}/></a>
        </div>
      </footer>
      <AnimatePresence>{project && <ProjectDialog key={project.id} project={project} onClose={close}/>}</AnimatePresence>
      </div>
      <PrintCV/>
    </MotionConfig>
  </MotionContext.Provider>;
}

createRoot(document.getElementById('root')).render(<App/>);
