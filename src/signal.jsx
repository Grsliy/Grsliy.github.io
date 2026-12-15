import React, { useEffect, useRef, useState, useContext } from 'react';
import { useInView, useScroll, useMotionValueEvent } from 'framer-motion';
import { MotionOn } from './motion.js';
import T from './content.js';

const TAU = 2 * Math.PI;
const tri = x => { const p = x - Math.floor(x); return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; };

/*
  One line runs down the page: DC, equal pulses, PWM, filtered, then three-phase AC.
  The PWM part is a sine-triangle comparison and the filtered part is the same
  pulses through a first-order low-pass filter whose time constant grows downward.
*/
function buildRail(page, narrow) {
  const top = page.getBoundingClientRect().top + window.scrollY;
  const y = id => { const e = document.getElementById(id); return e.getBoundingClientRect().top + window.scrollY - top; };
  const lane = parseFloat(getComputedStyle(page).getPropertyValue('--lane'));
  const cx = lane / 2, amp = narrow ? 8 : 22, r = narrow ? 14 : 30;
  const line = document.getElementById('hero-line').getBoundingClientRect();
  const y0 = line.top + window.scrollY - top;
  const ySwitch = y('simulator'), yPwm = y('projects'), yFilter = y('experience');
  const wave = document.getElementById('finale').getBoundingClientRect();
  const yEnd = wave.top + window.scrollY - top + wave.height / 2, yCalm = yEnd - 150;
  const carrier = narrow ? 26 : 34, period = narrow ? 420 : 560;

  const xs = [], start = Math.floor(y0 + r) - 1, step = 1;
  let d = `M${cx} ${start}`, prev = 0, f = 0;
  for (let yy = start; yy <= yEnd; yy += step) {
    let v = 0;
    if (yy >= ySwitch) {
      const ref = yy < yPwm ? 0 : 0.85 * Math.sin(TAU * (yy - yPwm) / period);
      v = yy > yCalm ? 0 : ref > tri((yy - ySwitch) / carrier) ? 1 : -1;
    }
    let out = v;
    if (yy >= yFilter) {
      const k = Math.min(1, (yy - yFilter) / Math.max(1, (yCalm - yFilter) * 0.7)), tau = 2 + k * period * 0.24;
      f += (v - f) * (1 - Math.exp(-step / tau)); out = f * Math.hypot(1, TAU * tau / period);
      if (yy > yCalm) out *= 1 - (yy - yCalm) / (yEnd - yCalm);
    } else f = v;
    const x = cx + amp * out;
    if (yy < yFilter) { if (out !== prev) d += `V${yy}H${x.toFixed(1)}`; } else if ((yy - start) % 2 === 0) d += `L${x.toFixed(1)} ${yy}`;
    prev = out; xs.push(x);
  }
  d += `L${cx} ${yEnd}`;
  return { d, hero: `M${page.clientWidth + 900} ${y0}H${cx + r}Q${cx} ${y0} ${cx} ${y0 + r}`, xs, start, yEnd, top, height: page.offsetHeight, width: page.clientWidth };
}

export function SignalRail({ page }) {
  const on = useContext(MotionOn);
  const [rail, setRail] = useState(null);
  const clip = useRef(null), dot = useRef(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    let raf;
    const build = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setRail(buildRail(page.current, window.innerWidth <= 820))); };
    build();
    const ro = new ResizeObserver(build); ro.observe(page.current);
    document.fonts?.ready.then(build);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [page]);

  const place = sy => {
    if (!rail || !clip.current) return;
    const vh = window.innerHeight, max = Math.max(1, document.documentElement.scrollHeight - vh);
    const py = on ? Math.min(rail.yEnd, Math.max(rail.start, sy - rail.top + vh * (0.6 + 0.4 * sy / max))) : rail.yEnd;
    clip.current.setAttribute('height', Math.max(0, py));
    dot.current.setAttribute('cy', py);
    dot.current.setAttribute('cx', rail.xs[Math.min(rail.xs.length - 1, Math.round(py - rail.start))] ?? 0);
  };
  useMotionValueEvent(scrollY, 'change', place);
  useEffect(() => { place(window.scrollY); });

  if (!rail) return null;
  return <svg className="rail" width={rail.width} height={rail.height} aria-hidden="true">
    <defs><clipPath id="rail-clip"><rect ref={clip} x="-10" y="0" width={rail.width + 20} height="0" /></clipPath></defs>
    <path d={rail.hero} className={`rail-hero ${on ? 'draw' : ''}`} pathLength="1" />
    <path d={rail.d} className="rail-base" />
    <path d={rail.d} className="rail-live" clipPath="url(#rail-clip)" />
    <circle ref={dot} r="5" className="rail-dot" style={{ opacity: on ? 1 : 0 }} />
  </svg>;
}

export const Stage = ({ id }) => <span className="stage" aria-hidden="true">{T.stages[id]}</span>;

/* The line ends here and opens into three phases. */
export function Finale() {
  const on = useContext(MotionOn);
  const svg = useRef(null), paths = useRef([]), phase = useRef(0);
  const visible = useInView(svg, { amount: 0.05 });
  const [w, setW] = useState(1200);
  useEffect(() => { const ro = new ResizeObserver(([e]) => setW(e.contentRect.width)); ro.observe(svg.current); return () => ro.disconnect(); }, []);
  useEffect(() => {
    const H = svg.current.clientHeight, lane = parseFloat(getComputedStyle(svg.current).getPropertyValue('--lane')) / 2;
    const period = Math.max(300, w / 3);
    const draw = t => [0, 1, 2].forEach(k => {
      let d = '';
      for (let x = lane; x <= w; x += 6) {
        const env = 1 - Math.exp(-(x - lane) / (period * 0.35));
        d += (d ? 'L' : 'M') + x + ' ' + (H / 2 - H * 0.42 * env * Math.sin(TAU * (x - lane) / period - t - k * TAU / 3)).toFixed(1);
      }
      paths.current[k]?.setAttribute('d', d);
    });
    draw(phase.current);
    if (!on || !visible) return;
    let raf, last = performance.now();
    const loop = now => { phase.current += Math.min(50, now - last) / 1000 * 1.3; last = now; draw(phase.current); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [on, visible, w]);
  return <svg id="finale" ref={svg} className="finale" aria-hidden="true">{[0, 1, 2].map(k => <path key={k} ref={el => (paths.current[k] = el)} className={`p${k}`} />)}</svg>;
}
