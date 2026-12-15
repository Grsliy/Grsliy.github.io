import React, { useState, useEffect, useRef, useContext, createContext, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useSpring, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Printer, X, Github, Linkedin, Mail, MapPin, Play, Square } from 'lucide-react';
import T from './content.js';
import './styles.css';

const MotionOn = createContext(true);
const EASE = [0.2, 0.8, 0.2, 1];

function Reveal({ children, className = '', delay = 0, as = 'div', ...rest }) {
  const on = useContext(MotionOn);
  const C = motion[as];
  return <C className={className} initial={on ? { opacity: 0, y: 24 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: on ? 0.6 : 0, delay, ease: EASE }} {...rest}>{children}</C>;
}

function SectionHead({ id, eyebrow, title, note }) {
  return <Reveal className="sec-head">
    <span className="sec-num mono">{eyebrow}</span>
    <h2 id={`${id}-title`}>{title}</h2>
    {note && <p className="sec-note">{note}</p>}
  </Reveal>;
}

/* ---------- top bar ---------- */
function TopBar({ on, toggle }) {
  const [active, setActive] = useState('top');
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('main > section[id]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  return <header className="topbar">
    <a href="#top" className="brand" aria-label={`${T.fullName}, back to top`}><span className="brand-box mono">GS</span><span className="brand-name">{T.fullName}</span><span className="brand-rev mono">{T.partNo} · {T.rev}</span></a>
    <nav className="topnav" aria-label="Sections">{T.nav.map(([id, label], i) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}><span className="mono">0{i + 1}</span>{label}</a>)}</nav>
    <div className="top-actions">
      <button className="key" onClick={toggle} aria-pressed={!on} aria-label={on ? 'Stop animation' : 'Run animation'}>{on ? <Square size={11} fill="currentColor" /> : <Play size={11} fill="currentColor" />}<span>{on ? 'RUN' : 'STOP'}</span></button>
      <button className="key key-print" onClick={() => window.print()}><Printer size={14} /><span>{T.hero.ctaPrint}</span></button>
    </div>
  </header>;
}

/* ---------- oscilloscope ---------- */
const W = 1000, H = 600;
function tri(x) { const p = ((x % 1) + 1) % 1; return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; }
function Scope() {
  const on = useContext(MotionOn);
  const wrap = useRef(null);
  const paths = useRef([]);
  const visible = useInView(wrap, { amount: 0.1 });
  const t0 = useRef(0);
  useEffect(() => {
    const period = 400, amp = 150, mid = 260;
    const draw = t => {
      for (let k = 0; k < 3; k++) {
        let d = '';
        for (let x = 0; x <= W; x += 6) {
          const y = mid - amp * Math.sin(2 * Math.PI * (x / period) - t - k * 2 * Math.PI / 3);
          d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
        }
        paths.current[k]?.setAttribute('d', d);
      }
      // CH4: SPWM of phase a, sine against a triangle carrier
      let d = '', prev = null;
      const hi = 470, lo = 540;
      for (let x = 0; x <= W; x += 2) {
        const ref = 0.85 * Math.sin(2 * Math.PI * (x / period) - t);
        const lvl = ref > tri(x / 26) ? hi : lo;
        if (prev === null) d = `M0 ${lvl}`;
        else if (lvl !== prev) d += `L${x} ${prev}L${x} ${lvl}`;
        prev = lvl;
      }
      d += `L${W} ${prev}`;
      paths.current[3]?.setAttribute('d', d);
    };
    if (!on || !visible) { draw(t0.current); return; }
    let raf, last = performance.now();
    const loop = now => { t0.current += (now - last) / 1000 * 2.4; last = now; draw(t0.current); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [on, visible]);
  const s = T.hero.scope;
  return <div className="scope" ref={wrap} aria-hidden="true">
    <div className="scope-bar mono"><span className={on ? 'run' : 'stop'}>{on ? 'RUN' : 'STOP'}</span><span>{s.title}</span><span>{s.timebase}</span></div>
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="scope-svg">
      {Array.from({ length: 11 }, (_, i) => <line key={'v' + i} x1={i * 100} y1="0" x2={i * 100} y2={H} className={i === 5 ? 'g-axis' : 'g'} />)}
      {Array.from({ length: 7 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 100} x2={W} y2={i * 100} className={i === 3 ? 'g-axis' : 'g'} />)}
      {[0, 1, 2, 3].map(k => <path key={k} ref={el => (paths.current[k] = el)} className={`tr ch${k + 1}`} />)}
    </svg>
    <div className="scope-ch mono">{s.channels.map(([ch, name], i) => <span key={ch} className={`ch${i + 1}`}>{ch} <b>{name}</b></span>)}</div>
  </div>;
}

function Hero() {
  return <section id="top" className="hero" aria-labelledby="hero-name">
    <div className="hero-meta mono">{T.hero.meta.map(m => <span key={m}>{m}</span>)}<span className="badge">PRODUCTION DATA</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <p className="part mono">{T.partNo}</p>
        <motion.h1 id="hero-name" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}><span>{T.name[0]}</span><span>{T.name[1]}</span></motion.h1>
        <p className="lead">{T.hero.lead}</p>
        <div className="features"><h3 className="mono">FEATURES</h3><ul>{T.hero.features.map(f => <li key={f}>{f}</li>)}</ul></div>
        <div className="cta-row"><a className="btn btn-solid" href="#applications">{T.hero.ctaPrimary}<ArrowDown size={16} /></a><button className="btn btn-line" onClick={() => window.print()}><Printer size={15} />{T.hero.ctaPrint}</button></div>
      </div>
      <div className="hero-visual">
        <Scope />
        <motion.img className="portrait" src={T.portrait} alt={T.portraitAlt} width="900" height="1451" fetchPriority="high" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: EASE }} />
        <span className="fig-label mono">Fig. 1 Typical application</span>
      </div>
    </div>
  </section>;
}

/* ---------- overview ---------- */
function Overview() {
  const O = T.overview;
  return <section id="overview" className="sec" aria-labelledby="overview-title">
    <SectionHead id="overview" eyebrow={O.eyebrow} title={O.title} />
    <div className="overview-grid">
      <Reveal className="overview-text">{O.text.map(p => <p key={p.slice(0, 20)}>{p}</p>)}</Reveal>
      <Reveal className="facts" delay={0.1}>
        <dl>{O.facts.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="edu"><p className="mono edu-label">{O.education.label}</p><p className="edu-degree">{O.education.degree}</p><p className="edu-school">{O.education.school} <span className="mono">{O.education.years}</span></p><p className="edu-thesis">{O.education.thesis}</p></div>
      </Reveal>
    </div>
  </section>;
}

/* ---------- pinout ---------- */
function Pinout() {
  const P = T.pinout;
  const [hot, setHot] = useState(null);
  const n = P.pins.length / 2, pitch = 52, top = 70, bodyX = 300, bodyW = 400;
  const bodyH = n * pitch + 40;
  const pinPos = i => i < n ? { side: 'L', y: top + 40 + i * pitch } : { side: 'R', y: top + 40 + (P.pins.length - 1 - i) * pitch };
  return <section id="pinout" className="sec" aria-labelledby="pinout-title">
    <SectionHead id="pinout" eyebrow={P.eyebrow} title={P.title} note={P.note} />
    <div className="pin-grid">
      <Reveal className="chip-wrap">
        <svg viewBox={`0 0 1000 ${top + bodyH + 60}`} className="chip" role="img" aria-label="Skills drawn as a 14-pin chip. The table lists each pin.">
          <text x={bodyX - 20} y={top - 22} className="side-label" textAnchor="end">{P.sides[0]}</text>
          <text x={bodyX + bodyW + 20} y={top - 22} className="side-label">{P.sides[1]}</text>
          <rect x={bodyX} y={top} width={bodyW} height={bodyH} rx="10" className="chip-body" />
          <path d={`M${bodyX + bodyW / 2 - 26} ${top} a26 26 0 0 0 52 0`} className="chip-notch" />
          <circle cx={bodyX + 28} cy={top + 30} r="7" className="chip-dot" />
          <text x={bodyX + bodyW / 2} y={top + bodyH / 2 - 8} className="chip-name" textAnchor="middle">{P.chip[0]}</text>
          <text x={bodyX + bodyW / 2} y={top + bodyH / 2 + 24} className="chip-sub" textAnchor="middle">{P.chip[1]}</text>
          {P.pins.map(([name], i) => {
            const { side, y } = pinPos(i);
            const L = side === 'L';
            const x0 = L ? bodyX - 70 : bodyX + bodyW;
            return <g key={name} className={`pin ${hot === i ? 'hot' : ''}`} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
              <rect x={x0} y={y - 9} width="70" height="18" className="pin-leg" />
              <text x={L ? bodyX + 16 : bodyX + bodyW - 16} y={y + 5} className="pin-num" textAnchor={L ? 'start' : 'end'}>{i + 1}</text>
              <text x={L ? x0 - 14 : x0 + 84} y={y + 6} className="pin-name" textAnchor={L ? 'end' : 'start'}>{name}</text>
            </g>;
          })}
        </svg>
      </Reveal>
      <p className="print-only print-skills">{P.sides.map((side, k) => <span key={side}><b>{side}:</b> {P.pins.slice(k * n, (k + 1) * n).map(p => p[0]).join(', ')}{k === 0 ? '. ' : '.'}</span>)}</p>
      <Reveal className="pin-table-wrap" delay={0.1}>
        <table className="dtable pin-table">
          <caption className="mono">PIN FUNCTIONS</caption>
          <thead><tr><th>Pin</th><th>Name</th><th>Type</th><th>Description</th></tr></thead>
          <tbody>{P.pins.map(([name, type, desc], i) => <tr key={name} tabIndex={0} className={hot === i ? 'hot' : ''} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(i)} onBlur={() => setHot(null)}><td className="mono">{i + 1}</td><td className="mono strong">{name}</td><td className="mono">{type}</td><td>{desc}</td></tr>)}</tbody>
        </table>
      </Reveal>
    </div>
  </section>;
}

/* ---------- timing diagram ---------- */
const mIndex = ([y, m]) => y * 12 + (m - 1);
function Timing() {
  const D = T.timing;
  const on = useContext(MotionOn);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [hot, setHot] = useState(null);
  const s = mIndex(D.start), e = mIndex(D.end), span = e - s + 1;
  const left = 130, right = 1180, laneH = 64, top = 50;
  const x = m => left + (m - s) * (right - left) / span;
  const months = Array.from({ length: span }, (_, i) => s + i);
  const mName = m => ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][m % 12];
  const wave = lane => {
    const evs = D.events.filter(ev => ev.lane === lane).map(ev => [x(mIndex(ev.from)) + 6, ev.to ? x(mIndex(ev.to) + 1) - 2 : x(mIndex(ev.from)) + 34]).sort((a, b) => a[0] - b[0]);
    const li = D.lanes.indexOf(lane), yl = top + li * laneH + 44, yh = yl - 30;
    let d = `M${left} ${yl}`;
    evs.forEach(([a, b]) => { d += `L${a} ${yl}L${a + 4} ${yh}L${b - 4} ${yh}L${b} ${yl}`; });
    return d + `L${right} ${yl}`;
  };
  const height = top + D.lanes.length * laneH + 20;
  return <section id="timing" className="sec" aria-labelledby="timing-title">
    <SectionHead id="timing" eyebrow={D.eyebrow} title={D.title} note={D.note} />
    <div className="roles">{D.roles.map((r, i) => <Reveal key={r.title} className="role" delay={i * 0.05}>
      <div className="role-head"><h3>{r.title}</h3><span className="mono role-when">{r.when}</span></div>
      <p className="role-place">{r.place}</p>
      <ul>{r.points.map(p => <li key={p.slice(0, 24)}>{p}</li>)}</ul>
    </Reveal>)}</div>
    <Reveal className="timing-wrap">
      <div className="timing-scroll" tabIndex={0} aria-label="Timing diagram, scroll sideways on small screens">
        <svg ref={ref} viewBox={`0 0 1200 ${height}`} className="timing" role="img" aria-label="Milestones from December 2025 to December 2026. The list below has the same events.">
          {months.map(m => <g key={m}><line x1={x(m)} y1={top - 18} x2={x(m)} y2={height - 10} className="t-grid" /><text x={x(m) + 4} y={top - 24} className="t-month">{mName(m)}{m % 12 === 0 || m === s ? ` ${Math.floor(m / 12)}` : ''}</text></g>)}
          {D.lanes.map((lane, li) => <g key={lane}>
            <text x={left - 14} y={top + li * laneH + 30} className="t-lane" textAnchor="end">{lane}</text>
            <motion.path d={wave(lane)} className="t-wave" initial={on ? { pathLength: 0 } : false} animate={inView || !on ? { pathLength: 1 } : {}} transition={{ duration: 1.6, delay: li * 0.12, ease: 'easeInOut' }} />
          </g>)}
          {D.events.map((ev, i) => {
            const li = D.lanes.indexOf(ev.lane), x0 = x(mIndex(ev.from)) + 6, y = top + li * laneH + 14;
            const w = ev.to ? x(mIndex(ev.to) + 1) - 2 - x0 : 28;
            return <g key={i} className={`t-ev ${hot === i ? 'hot' : ''}`} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
              <rect x={x0} y={y} width={w} height="30" className="t-hit" />
              <text x={x0 + 2} y={y - 6} className="t-num">{String(i + 1).padStart(2, '0')}</text>
            </g>;
          })}
        </svg>
      </div>
      <ol className="events">{D.events.map((ev, i) => <li key={i} className={hot === i ? 'hot' : ''} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}><span className="mono ev-num">{String(i + 1).padStart(2, '0')}</span><span className="mono ev-date">{mName(mIndex(ev.from))} {ev.from[0]}{ev.to ? ` – ${mName(mIndex(ev.to))} ${ev.to[0]}` : ''}</span><span className="mono ev-lane">{ev.lane}</span><span>{ev.label}</span></li>)}</ol>
    </Reveal>
  </section>;
}

/* ---------- applications ---------- */
function StatusBadge({ status, small }) {
  const [label, hint] = T.applications.status[status];
  return <span className={`status st-${status} ${small ? 'small' : ''}`} title={hint}>{label}</span>;
}
function MiniDiagram({ blocks }) {
  return <div className="mini-diagram mono" aria-hidden="true">{blocks.map((b, i) => <React.Fragment key={b}>{i > 0 && <span className="wire" />}<span className="blk">{b}</span></React.Fragment>)}</div>;
}
function Applications({ onOpen }) {
  const A = T.applications;
  const tags = [A.all, ...new Set(A.projects.flatMap(p => p.tags))];
  const [tag, setTag] = useState(A.all);
  const list = A.projects.filter(p => tag === A.all || p.tags.includes(tag));
  return <section id="applications" className="sec" aria-labelledby="applications-title">
    <SectionHead id="applications" eyebrow={A.eyebrow} title={A.title} note={A.note} />
    <Reveal className="legend">{Object.keys(A.status).map(k => <span key={k}><StatusBadge status={k} small /><span className="legend-hint">{A.status[k][1]}</span></span>)}</Reveal>
    <div className="filters" role="group" aria-label="Filter projects">{tags.map(t => <button key={t} aria-pressed={tag === t} className={tag === t ? 'on' : ''} onClick={() => setTag(t)}>{t}</button>)}</div>
    <motion.div className="cards" layout>
      <AnimatePresence mode="popLayout">{list.map((p, i) => <motion.article key={p.id} layout className="card" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3, ease: EASE }}>
        <button className="card-btn" onClick={e => onOpen(p, e.currentTarget)} aria-label={`${A.open}: ${p.title}`}>
          <div className="card-fig">{p.figures[0] ? <img src={p.figures[0][0]} alt="" loading="lazy" /> : <MiniDiagram blocks={p.diagram || []} />}<StatusBadge status={p.status} small /></div>
          <div className="card-body">
            <p className="card-kind mono">{p.kind} · {p.year}</p>
            <h3>{p.title}</h3>
            <p className="card-sum">{p.summary}</p>
            <div className="card-foot"><span className="mono tags">{p.tags.join(' / ')}</span><span className="card-more mono">{A.open}<ArrowUpRight size={14} /></span></div>
          </div>
        </button>
        <div className="print-only print-points">{p.points.length > 0 && <ul>{p.points.map(pt => <li key={pt.slice(0, 24)}>{pt}</li>)}</ul>}</div>
      </motion.article>)}</AnimatePresence>
    </motion.div>
  </section>;
}

function Dialog({ project: p, onClose }) {
  const ref = useRef(null);
  const A = T.applications;
  useEffect(() => {
    const old = document.body.style.overflow; document.body.style.overflow = 'hidden';
    ref.current?.querySelector('.dlg-close')?.focus();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = [...ref.current.querySelectorAll('button, a[href]')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', key); };
  }, [onClose]);
  return <motion.div className="dlg-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={ref} className="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }}>
      <div className="dlg-head"><div><StatusBadge status={p.status} /><p className="mono dlg-kind">{p.kind} · {p.year}</p></div><button className="dlg-close key" onClick={onClose} aria-label={A.close}><X size={18} /></button></div>
      <h2 id="dlg-title">{p.title}</h2>
      <p className="dlg-sum">{p.summary}</p>
      <div className="dlg-grid">
        <div>{p.points.length > 0 && <ul className="dlg-points">{p.points.map(pt => <li key={pt.slice(0, 24)}>{pt}</li>)}</ul>}
          {p.links.length > 0 && <div className="dlg-links">{p.links.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="btn btn-line">{l}<ArrowUpRight size={15} /></a>)}</div>}</div>
        <table className="dtable spec"><caption className="mono">{A.specs.toUpperCase()}</caption><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
      </div>
      {p.figures.length > 0 && <div className="dlg-figs">{p.figures.map(([src, cap], i) => <figure key={src}><img src={src} alt={cap} loading="lazy" /><figcaption><span className="mono">Fig. {i + 2}</span> {cap}</figcaption></figure>)}</div>}
      {p.figures.length === 0 && p.diagram && <MiniDiagram blocks={p.diagram} />}
    </motion.div>
  </motion.div>;
}

/* ---------- characteristics ---------- */
function Characteristics({ onOpen }) {
  const C = T.characteristics;
  const byId = id => T.applications.projects.find(p => p.id === id);
  return <section id="characteristics" className="sec" aria-labelledby="characteristics-title">
    <SectionHead id="characteristics" eyebrow={C.eyebrow} title={C.title} note={C.note} />
    <Reveal className="ec-wrap" tabIndex={0} aria-label="Electrical characteristics table, scroll sideways on small screens">
      <table className="dtable ec">
        <thead><tr>{C.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{C.rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td className="mono sym">{r[1]}</td><td className="cond">{r[2]}</td><td className="mono val">{r[3]}</td><td className="mono">{r[4]}</td><td><button className="ref mono" onClick={e => onOpen(byId(r[5]), e.currentTarget)}>{r[5]}</button></td></tr>)}</tbody>
      </table>
    </Reveal>
  </section>;
}

/* ---------- ordering / contact ---------- */
function Ordering() {
  const O = T.ordering, C = T.contact;
  return <section id="ordering" className="sec" aria-labelledby="ordering-title">
    <SectionHead id="ordering" eyebrow={O.eyebrow} title={O.title} />
    <div className="order-grid">
      <Reveal className="code">
        <div className="code-line mono">{O.code.map(([c], i) => <React.Fragment key={c}>{i > 0 && <span className="dash">–</span>}<span className="seg">{c}</span></React.Fragment>)}</div>
        <ul className="code-key">{O.code.map(([c, m]) => <li key={c}><span className="mono">{c}</span>{m}</li>)}</ul>
      </Reveal>
      <Reveal className="contact" delay={0.1}>
        <p className="contact-text">{O.text}</p>
        <div className="contact-links">
          {C.email && <a href={`mailto:${C.email}`}><Mail size={18} /><span>{C.email}</span><ArrowUpRight size={15} /></a>}
          {C.linkedin.url && <a href={C.linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /><span>{C.linkedin.label}</span><ArrowUpRight size={15} /></a>}
          {C.github.url && <a href={C.github.url} target="_blank" rel="noopener noreferrer"><Github size={18} /><span>{C.github.label}</span><ArrowUpRight size={15} /></a>}
          <div><MapPin size={18} /><span>{T.location}</span></div>
        </div>
        <button className="btn btn-solid" onClick={() => window.print()}><Printer size={15} />{O.print}</button>
      </Reveal>
    </div>
  </section>;
}

function Footer() {
  const R = T.revisions;
  return <footer className="footer">
    <table className="dtable rev"><caption className="mono">{R.title.toUpperCase()}</caption><thead><tr><th>Rev</th><th>Date</th><th>Description</th></tr></thead><tbody>{R.rows.map(r => <tr key={r[0]}><td className="mono">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
    <div className="foot-line mono"><span>© {new Date().getFullYear()} {T.fullName.toUpperCase()}</span><span>{T.partNo} · {T.rev}</span><a href="#top">BACK TO TOP ↑</a></div>
  </footer>;
}

function PrintHeader() {
  const C = T.contact;
  return <div className="print-only print-head">
    <img src={T.portrait} alt="" />
    <div><h1>{T.fullName}</h1><p>{T.role}</p><p>{T.location}{C.email ? ` · ${C.email}` : ''} · {C.linkedin.label} · {C.github.label}</p></div>
  </div>;
}

function App() {
  const reduced = useReducedMotion();
  const [run, setRun] = useState(() => { try { return localStorage.getItem('gs-motion') !== 'off'; } catch { return true; } });
  const on = run && !reduced;
  const [open, setOpen] = useState(null);
  const opener = useRef(null);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  useEffect(() => { document.documentElement.dataset.motion = on ? 'on' : 'off'; }, [on]);
  const toggle = () => { const next = !run; setRun(next); try { localStorage.setItem('gs-motion', next ? 'on' : 'off'); } catch {} };
  const openProject = useCallback((p, el) => { opener.current = el; setOpen(p); }, []);
  const close = useCallback(() => { setOpen(null); requestAnimationFrame(() => opener.current?.focus()); }, []);
  return <MotionOn.Provider value={on}>
    <MotionConfig reducedMotion={on ? 'never' : 'always'}>
      <a className="skip" href="#overview">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: on ? bar : scrollYProgress }} />
      <TopBar on={on} toggle={toggle} />
      <PrintHeader />
      <main>
        <Hero />
        <Overview />
        <Pinout />
        <Timing />
        <Applications onOpen={openProject} />
        <Characteristics onOpen={openProject} />
        <Ordering />
      </main>
      <Footer />
      <AnimatePresence>{open && <Dialog key={open.id} project={open} onClose={close} />}</AnimatePresence>
    </MotionConfig>
  </MotionOn.Provider>;
}

createRoot(document.getElementById('root')).render(<App />);
