import React, { useEffect, useMemo, useRef, useState } from 'react';
import { simulate, VDC } from './inverter.js';
import { Stage } from './signal.jsx';
import T from './content.js';

export function Simulator() {
  const S = T.simulator;
  const [khz, setKhz] = useState(1.5), [mh, setMh] = useState(3);
  const canvas = useRef(null), [size, setSize] = useState([900, 420]);
  const out = useMemo(() => simulate(khz * 1000, mh / 1000), [khz, mh]);
  const good = out.thd <= 5;

  useEffect(() => { const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height])); ro.observe(canvas.current); return () => ro.disconnect(); }, []);
  useEffect(() => {
    const c = canvas.current, [w, h] = size, dpr = Math.min(2, window.devicePixelRatio || 1), g = c.getContext('2d');
    c.width = w * dpr; c.height = h * dpr; g.scale(dpr, dpr); g.clearRect(0, 0, w, h);
    const css = getComputedStyle(c), n = out.c.length;
    // each pixel column shows the full range of samples it covers, so narrow pulses are not lost
    const trace = (data, mid, half, max, color, width) => {
      g.strokeStyle = color; g.lineWidth = width; g.lineJoin = 'round'; g.beginPath();
      for (let x = 0; x < w; x += 0.5) {
        let lo = Infinity, hi = -Infinity;
        const a = Math.floor(x / w * n), b = Math.min(n, Math.max(a + 1, Math.ceil((x + 0.5) / w * n)));
        for (let k = a; k < b; k++) { if (data[k] < lo) lo = data[k]; if (data[k] > hi) hi = data[k]; }
        const last = data[b - 1], first = data[a];
        const pts = first <= last ? [lo, hi] : [hi, lo];
        pts.forEach((v, j) => { const y = mid - v / max * half; x === 0 && j === 0 ? g.moveTo(x, y) : g.lineTo(x, y); });
      }
      g.stroke();
    };
    g.strokeStyle = css.getPropertyValue('--rule'); g.lineWidth = 1;
    [h * 0.19, h * 0.69].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); });
    trace(out.v, h * 0.19, h * 0.12, VDC * 2 / 3, css.getPropertyValue('--blue'), 1);
    trace(out.c, h * 0.69, h * 0.26, 22, css.getPropertyValue('--copper'), 2.5);
  }, [out, size]);

  return <section id="simulator" className="sec sim" aria-labelledby="simulator-title">
    <Stage id="simulator" />
    <div className="sim-head"><h2 id="simulator-title">{S.title}</h2><p>{S.text}</p></div>
    <div className="sim-plot"><canvas ref={canvas} role="img" aria-label={`${S.voltage}, ${S.current}. ${S.distortion} ${out.thd.toFixed(1)}%.`} /><span className="key key-v">{S.voltage}</span><span className="key key-i">{S.current}</span></div>
    <div className="sim-controls">
      <label><span>{S.frequency}<b>{khz} kHz</b></span><input type="range" min="1.5" max="15" step="1.5" value={khz} onChange={e => setKhz(+e.target.value)} aria-valuetext={`${khz} kilohertz`} /></label>
      <label><span>{S.filter}<b>{mh} mH</b></span><input type="range" min="1" max="20" step="1" value={mh} onChange={e => setMh(+e.target.value)} aria-valuetext={`${mh} millihenry`} /></label>
      <output className={good ? 'good' : 'bad'}><span>{S.distortion}</span><b>{out.thd.toFixed(1)}%</b><span className="verdict">{good ? S.good : S.bad}</span></output>
    </div>
    <p className="sim-note">{S.note}</p>
  </section>;
}
