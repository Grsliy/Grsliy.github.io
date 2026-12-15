// Three-phase two-level SPWM inverter with a star-connected RL load.
// Returns one 50 Hz cycle of phase-a voltage and current, and the current THD.
export const VDC = 700, R = 20, F0 = 50, M = 0.9;
const TAU = 2 * Math.PI;
const tri = x => { const p = x - Math.floor(x); return p < 0.5 ? 4 * p - 1 : 3 - 4 * p; };

export function simulate(fsw, L, n = 20000) {
  const T = 1 / F0, dt = T / n, w = TAU * F0, decay = Math.exp(-R * dt / L);
  // start on the steady-state fundamental so only the ripple has to settle
  let i = -(M * VDC / 2) / Math.hypot(R, w * L) * Math.sin(Math.atan2(w * L, R));
  const v = new Float32Array(n), c = new Float32Array(n);
  for (let k = 0; k < 2 * n; k++) {
    const t = (k + 0.5) * dt, carrier = tri(t * fsw);
    const sa = M * Math.sin(w * t) > carrier, sb = M * Math.sin(w * t - TAU / 3) > carrier, sc = M * Math.sin(w * t + TAU / 3) > carrier;
    const van = VDC * (2 * sa - sb - sc) / 3;
    i = van / R + (i - van / R) * decay;
    if (k >= n) { v[k - n] = van; c[k - n] = i; }
  }
  let a = 0, b = 0, sq = 0, mean = 0;
  for (let k = 0; k < n; k++) { const th = TAU * (k + 1) / n; a += c[k] * Math.cos(th); b += c[k] * Math.sin(th); sq += c[k] * c[k]; mean += c[k]; }
  a *= 2 / n; b *= 2 / n; mean /= n;
  const fund = (a * a + b * b) / 2;
  return { v, c, thd: 100 * Math.sqrt(Math.max(0, sq / n - mean * mean - fund) / fund) };
}
