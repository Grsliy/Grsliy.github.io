import React, { useEffect, useRef, useState } from 'react';

// Two-series line chart with a crosshair readout. The same numbers are in the dialog table.
export function ThesisChart({ data }) {
  const box = useRef(null), [[w, h], setSize] = useState([640, 440]), [hot, setHot] = useState(null);
  useEffect(() => { const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height])); ro.observe(box.current); return () => ro.disconnect(); }, []);
  const m = { l: 46, r: 18, t: 20, b: 50 }, X = v => m.l + (v - 4) / (22 - 4) * (w - m.l - m.r), Y = v => h - m.b - v / 6 * (h - m.t - m.b);
  const path = k => data.rows.map((r, i) => `${i ? 'L' : 'M'}${X(r[0]).toFixed(1)} ${Y(r[k]).toFixed(1)}`).join('');
  const pick = e => { const x = e.clientX - box.current.getBoundingClientRect().left; setHot(data.rows.reduce((b, r, i) => Math.abs(X(r[0]) - x) < Math.abs(X(data.rows[b][0]) - x) ? i : b, 0)); };
  const row = hot === null ? null : data.rows[hot];
  return <div className="chart"><p className="chart-title">{data.title}</p>
    <ul className="chart-legend">{data.series.map((s, i) => <li key={s} className={`s${i + 1}`}>{s}</li>)}</ul>
    <div className="chart-plot" ref={box} onPointerMove={pick} onPointerDown={pick} onPointerLeave={() => setHot(null)}>
      <svg width={w} height={h} role="img" aria-label={`${data.title}. At ${data.rows.at(-1)[0]} A it is ${data.rows.at(-1)[1]}% without control and ${data.rows.at(-1)[2]}% with control.`}>
        {[0, 2, 4, 6].map(v => <g key={v}><line x1={m.l} x2={w - m.r} y1={Y(v)} y2={Y(v)} className="grid" /><text x={m.l - 10} y={Y(v) + 5} textAnchor="end">{v}%</text></g>)}
        {[5, 10, 15, 20].map(v => <text key={v} x={X(v)} y={h - m.b + 22} textAnchor="middle">{v}</text>)}
        <text x={w - m.r} y={h - 6} textAnchor="end">{data.x}</text>
        <line x1={X(data.limit[0])} x2={X(data.limit[0])} y1={m.t} y2={h - m.b} className="limit" /><text x={X(data.limit[0]) + 8} y={m.t + 12}>{data.limit[1]}</text>
        {row && <line x1={X(row[0])} x2={X(row[0])} y1={m.t} y2={h - m.b} className="cross" />}
        {[1, 2].map(k => <g key={k} className={`s${k}`}><path d={path(k)} />{data.rows.map((r, i) => <circle key={i} cx={X(r[0])} cy={Y(r[k])} r={hot === i ? 6 : 4.5} />)}</g>)}
      </svg>
      {row && <div className="tip" style={X(row[0]) > w / 2 ? { right: w - X(row[0]) + 12 } : { left: X(row[0]) + 12 }}><span>{row[0]} A</span>{data.series.map((s, i) => <span key={s} className={`s${i + 1}`}><b>{row[i + 1]}%</b> {s}</span>)}</div>}
    </div>
  </div>;
}
