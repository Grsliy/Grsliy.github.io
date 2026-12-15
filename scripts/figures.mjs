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

// One model exported as an FMU and used in other tools
await save('cover-fmu.svg', svg(1440, 900, grid(1440, 900, 90)
  + box(110, 230, 340, 150, 'PLECS') + box(110, 520, 340, 150, 'OpenModelica') + box(590, 360, 260, 180, 'FMU', { c: RED, fill: RED, size: 64 })
  + box(990, 230, 340, 150, 'Simulink') + box(990, 520, 340, 150, 'PLECS')
  + arrow(450, 305, 582, 410) + arrow(450, 595, 582, 490) + arrow(850, 410, 982, 305) + arrow(850, 490, 982, 595)));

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

// Publication covers. The page sets the title on top, so the art stays in the lower half.
{
  const w = 600, h = 800, cover = (name, b) => save(name, svg(w, h, grid(w, h, 60) + b));
  const curve = (fn, x0 = 0, x1 = w) => { const p = []; for (let x = x0; x <= x1; x += 2) p.push([x, fn(x)]); return poly(p); };
  const wave = (k, amp = 105) => curve(x => 570 - amp * Math.sin(2 * Math.PI * x / 400 - k * 2 * Math.PI / 3));
  await cover('pub-textbook.svg', path(wave(0), RED, 6) + path(wave(1), INK, 6) + path(wave(2), '#7b7371', 6));
  // Current: one phase with switching ripple
  const tri = x => { const p = x / 22 - Math.floor(x / 22); return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; };
  await cover('pub-current.svg', path('M0 570H600', '#5a5250', 3) + path(curve(x => 570 - 115 * Math.sin(2 * Math.PI * x / 400) - 13 * tri(x)), RED, 6));
  // Voltage: SPWM pulses with the voltage they average to
  const v = x => 0.85 * Math.sin(2 * Math.PI * x / 400); let d = `M0 ${v(0) > tri(0) ? 450 : 690}`, on = v(0) > tri(0);
  for (let x = 0; x <= w; x += 0.5) { const s = v(x) > tri(x); if (s !== on) { d += `H${x}V${s ? 450 : 690}`; on = s; } }
  await cover('pub-voltage.svg', path(d + `H${w}`, '#5f5856', 3) + path(curve(x => 570 - 120 * v(x)), RED, 7));
  // Discrete model: a sine computed in fixed steps
  {
    const y = x => 570 - 110 * Math.sin(2 * Math.PI * x / 400); let s = `M0 ${y(0)}`, dots = '';
    for (let x = 25; x <= w; x += 25) { s += `H${x}V${y(x).toFixed(1)}`; dots += `<circle cx="${x}" cy="${y(x).toFixed(1)}" r="6" fill="${INK}"/>`; }
    await cover('pub-model.svg', path('M0 570H600', '#5a5250', 3) + path(curve(y), '#7b7371', 4) + path(s, RED, 5) + dots);
  }
  // Patent: only the general test loop, nothing about the invention
  {
    const tag = (x, y, t, c) => `<rect x="${x}" y="${y}" width="210" height="110" fill="${BG}" stroke="${c}" stroke-width="5"/>` + text(x + 105, y + 67, t, 34, INK, 'text-anchor="middle" font-weight="700"');
    await cover('pub-patent.svg', path('M165 500V440H435V500M435 610V670H165V610', RED, 6) + path('M421 478L435 502L449 478M151 632L165 608L179 632', RED, 6) + tag(60, 500, 'MODEL', INK) + tag(330, 500, 'CONTROL', INK));
  }
  // CORDIC: the vector turns toward the 60 degree target in smaller and smaller steps
  {
    const ox = 90, oy = 720, L = 330, target = 60, at = (deg, l = L) => `${(ox + l * Math.cos(deg * Math.PI / 180)).toFixed(1)} ${(oy - l * Math.sin(deg * Math.PI / 180)).toFixed(1)}`;
    let z = 0, b = path(`M${ox} ${oy - L - 30}V${oy}H${ox + L + 60}`, '#5a5250', 3) + path(`M${at(0)}A${L} ${L} 0 0 0 ${at(90)}`, '#5f5856', 3, 'stroke-dasharray="8 10"');
    for (let k = 0; k < 6; k++) { z += (z < target ? 1 : -1) * Math.atan(2 ** -k) * 180 / Math.PI; b += path(`M${ox} ${oy}L${at(z)}`, k < 5 ? '#8b8381' : RED, k < 5 ? 3 : 8); }
    await cover('pub-cordic.svg', b);
  }
  // Illustration of saturation: flux linkage flattens, the ideal inductor stays straight
  await cover('pub-thesis.svg', path('M60 420V710H560', '#5a5250', 3) + path('M60 710L420 430', INK, 5, 'stroke-dasharray="12 12"') + path(curve(x => 710 - 215 * Math.tanh((x - 60) * 280 / 360 / 215), 60, 560), RED, 7));
}
console.log('Built figures in Asset/img/');
