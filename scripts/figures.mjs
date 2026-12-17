// Draws the SVG figures in Asset/img/. Run "npm run figures" after changing a number here.
// Waveforms come from the inverter calculation in inverter.mjs.
import { writeFile } from 'node:fs/promises';
import { simulate, VDC } from './inverter.mjs';

const BG = '#0d0c0c', LINE = '#2c2626', INK = '#f2efeb', MUTED = '#a09c9a', RED = '#e32b3c';
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Arial, Helvetica, sans-serif"><rect width="${w}" height="${h}" fill="${BG}"/>${body}</svg>\n`;
const save = (name, s) => writeFile(`Asset/img/${name}`, s);
const path = (d, c, w = 5, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const text = (x, y, s, size = 34, c = MUTED, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" ${extra}>${s}</text>`;
const grid = (w, h, step) => { let s = ''; for (let x = step; x < w; x += step) s += `M${x} 0V${h}`; for (let y = step; y < h; y += step) s += `M0 ${y}H${w}`; return path(s, '#1a1717', 2); };
const poly = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

// Before and after the filter, same time axis
{
  const w = 1600, h = 1000, { v, c, thd } = simulate(3000, 0.010), n = v.length;
  const step = (data, max, half) => { let d = '', last = null; for (let k = 0; k < n; k++) { const y = (h / 2 - data[k] / max * half).toFixed(1), x = (k / n * w).toFixed(1); if (last === null) d = `M0 ${y}`; else if (y !== last) d += `H${x}V${y}`; last = y; } return d + `H${w}`; };
  const smooth = []; for (let k = 0; k <= n; k += 10) smooth.push([k / n * w, h / 2 - c[Math.min(n - 1, k)] / 17 * 330]);
  await save('inverter-voltage.svg', svg(w, h, grid(w, h, 100) + path(`M0 ${h / 2}H${w}`, LINE, 3) + path(step(v, VDC * 2 / 3, 330), MUTED, 3)));
  await save('inverter-current.svg', svg(w, h, grid(w, h, 100) + path(`M0 ${h / 2}H${w}`, LINE, 3) + path(poly(smooth), RED, 9)));
  console.log(`Inverter figures: current THD ${thd.toFixed(1)}%`);
}

// Thesis result: low-order THD in percent, open loop and closed loop
{
  const rows = [[5.32, 0.97, 0.04], [8.48, 0.78, 0.12], [10.70, 1.34, 0.22], [14.96, 2.64, 0.90], [18.31, 4.27, 1.33], [21.38, 5.42, 2.76]];
  const X = a => 170 + (a - 4) / 18 * 1180, Y = p => 830 - p / 6 * 600;
  let b = text(90, 105, 'Distortion in the current sent to the grid', 46, INK, 'font-weight="700"');
  for (const p of [0, 2, 4, 6]) b += path(`M170 ${Y(p)}H1350`, LINE, 2) + text(145, Y(p) + 12, `${p}%`, 34, MUTED, 'text-anchor="end"');
  for (const a of [5, 10, 15, 20]) b += text(X(a), 890, a, 34, MUTED, 'text-anchor="middle"');
  b += text(1350, 945, 'Current (A)', 34, MUTED, 'text-anchor="end"');
  b += path(`M${X(9.08)} 230V830`, MUTED, 3, 'stroke-dasharray="10 12"') + text(X(9.08) + 18, 262, 'Saturation point', 32);
  for (const [k, c, label] of [[1, RED, 'Without control'], [2, INK, 'With control']]) {
    b += path(poly(rows.map(r => [X(r[0]), Y(r[k])])), c, 6) + rows.map(r => `<circle cx="${X(r[0])}" cy="${Y(r[k])}" r="11" fill="${c}" stroke="${BG}" stroke-width="4"/>`).join('');
    b += text(1325, Y(rows[5][k]) - 34, label, 34, INK, 'text-anchor="end"');
  }
  await save('thesis-chart.svg', svg(1440, 1000, b));

  // Card version: same points, no title, room for the card label
  const CX = a => 110 + (a - 4) / 18 * 1220, CY = p => 760 - p / 6 * 560;
  let c = grid(1440, 900, 90) + path('M110 760H1330', '#5a5250', 3) + path(`M${CX(9.08)} 200V760`, MUTED, 4, 'stroke-dasharray="12 14"');
  for (const [k, color, label] of [[1, RED, 'Without control'], [2, INK, 'With control']]) {
    c += path(poly(rows.map(r => [CX(r[0]), CY(r[k])])), color, 10) + rows.map(r => `<circle cx="${CX(r[0]).toFixed(1)}" cy="${CY(r[k]).toFixed(1)}" r="15" fill="${color}"/>`).join('');
    c += text(1310, CY(rows[5][k]) - 45, label, 46, INK, 'text-anchor="end" font-weight="700"');
  }
  await save('cover-thesis.svg', svg(1440, 900, c));
}

// Sine-triangle PWM: reference, carrier, and the resulting pulses
{
  const w = 1440, h = 900, N = 21, tri = x => { const p = x - Math.floor(x); return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; }, sine = x => 0.85 * Math.sin(2 * Math.PI * x / w);
  const ref = [], car = []; let d = `M0 ${sine(0) > tri(0) ? 620 : 760}`, on = sine(0) > tri(0);
  for (let x = 0; x <= w; x += 0.5) { ref.push([x, 300 - 190 * sine(x)]); const s = sine(x) > tri(x * N / w); if (s !== on) { d += `H${x}V${s ? 620 : 760}`; on = s; } }
  for (let k = 0; k <= 2 * N; k++) car.push([k * w / (2 * N), 300 - 190 * (k % 2 ? 1 : -1)]);
  await save('cover-spwm.svg', svg(w, h, grid(w, h, 90) + path(poly(car), '#6d6664', 3) + path(poly(ref), INK, 7) + path(d + `H${w}`, RED, 6)));
}

// Illustration of a B-H loop
{
  const w = 1440, h = 900, X = H => w / 2 + H * 190, Y = B => h / 2 - B * 300, up = [], dn = [];
  for (let H = -3; H <= 3.001; H += 0.05) { up.push([X(H), Y(Math.tanh(1.25 * (H - 0.7)) + (Math.tanh(1.25 * 3.7) - Math.tanh(1.25 * 2.3)) * (H + 3) / 12)]); }
  for (const [x, y] of up) dn.push([w - x, h - y]);
  await save('cover-bh.svg', svg(w, h, grid(w, h, 90) + path(`M90 450H1350M720 70V830`, '#5a5250', 3) + path(poly(up), RED, 8) + path(poly(dn), RED, 8) + text(1300, 425, 'H', 46, INK) + text(745, 115, 'B', 46, INK)));
}

const box = (x, y, w, h, label, { c = INK, fill = 'none', tc = INK, size = 40 } = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${c}" stroke-width="4"/>` + text(x + w / 2, y + h / 2 + size * 0.35, label, size, tc, 'text-anchor="middle" font-weight="700"');
const arrow = (x1, y1, x2, y2, c = MUTED) => { const a = Math.atan2(y2 - y1, x2 - x1), p = r => `${(x2 - 24 * Math.cos(a + r)).toFixed(1)} ${(y2 - 24 * Math.sin(a + r)).toFixed(1)}`; return path(`M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}`, c, 5); };

// Signed samples: an edited sample fails the check
{
  let b = grid(1440, 900, 90);
  ['SAMPLE 1', 'SAMPLE 2', 'SAMPLE 3'].forEach((s, i) => {
    const x = 120 + i * 430, bad = i === 1, c = bad ? RED : INK;
    b += box(x, 230, 340, 130, s, { c, tc: c }) + box(x, 360, 340, 110, 'SIGNATURE', { c, tc: MUTED, size: 32 }) + arrow(x + 170, 480, x + 170, 590, c);
    b += text(x + 170, 660, bad ? 'EDITED' : 'VALID', 46, c, 'text-anchor="middle" font-weight="700"');
    if (i < 2) b += arrow(x + 344, 350, x + 424, 350);
  });
  await save('cover-sebatt.svg', svg(1440, 900, b));
}

// Covers for publications without their own cover design. The page sets the title on top, so the art stays in the lower half.
{
  const w = 600, h = 800, cover = (name, b) => save(name, svg(w, h, grid(w, h, 60) + b));
  const curve = (fn, x0 = 0, x1 = w) => { const p = []; for (let x = x0; x <= x1; x += 2) p.push([x, fn(x)]); return poly(p); };
  const wave = (k, amp = 105) => curve(x => 570 - amp * Math.sin(2 * Math.PI * x / 400 - k * 2 * Math.PI / 3));
  await cover('pub-textbook.svg', path(wave(0), RED, 6) + path(wave(1), INK, 6) + path(wave(2), '#7b7371', 6));
  // Discrete model: a sine computed in fixed steps
  {
    const y = x => 570 - 110 * Math.sin(2 * Math.PI * x / 400); let s = `M0 ${y(0)}`, dots = '';
    for (let x = 25; x <= w; x += 25) { s += `H${x}V${y(x).toFixed(1)}`; dots += `<circle cx="${x}" cy="${y(x).toFixed(1)}" r="6" fill="${INK}"/>`; }
    await cover('pub-model.svg', path('M0 570H600', '#5a5250', 3) + path(curve(y), '#7b7371', 4) + path(s, RED, 5) + dots);
  }
  // Illustration of saturation: flux linkage flattens, the ideal inductor stays straight
  await cover('pub-thesis.svg', path('M60 420V710H560', '#5a5250', 3) + path('M60 710L420 430', INK, 5, 'stroke-dasharray="12 12"') + path(curve(x => 710 - 215 * Math.tanh((x - 60) * 280 / 360 / 215), 60, 560), RED, 7));
}
console.log('Built figures in Asset/img/');
