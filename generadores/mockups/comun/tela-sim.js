// Simulación de la tela (XPBD con pasos chicos) sobre un cuerpo invisible: de aquí salen los pliegues.
import { MEDIDAS, azar } from './tela-molde.js';

const suave = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const tramos = (t, y) => { let i = 0; while (i < t.length - 2 && y > t[i + 1][0]) i++; const [a, b] = [t[i], t[i + 1]], f = suave(a[0], b[0], y); return a.map((v, k) => v + (b[k] - v) * f); };

// Torso en una grilla: valor y gradiente por interpolación
function torso(perfil) {
  const D = 1, o = [-32, -84, -15], n = [65, 100, 31], g = new Float32Array(n[0] * n[1] * n[2]);
  const smax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * 0.25; };
  for (let k = 0, q = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++, q++) {
    const x = o[0] + i * D, y = o[1] + j * D, z = o[2] + k * D, ax = Math.abs(x);
    const [, a, bF, bE, e] = tramos(perfil, y), b = z > 0 ? bF : bE;
    const f = (Math.pow(ax / a, e) + Math.pow(Math.abs(z) / b, e)) ** (1 / e);
    const lados = (f - 1) * Math.min(a, b) * (1 + 0.4 * (ax / a));
    const techo = (y - (0.9 - 0.4 * Math.max(0, Math.sqrt((ax - 6) ** 2 * (ax > 6) + 1) - 1) - 0.05 * Math.max(0, ax - 15) ** 2)) * 0.94 + Math.abs(z) * 0.12;
    g[q] = smax(lados, techo, 4.5);
  }
  return (p, i, out) => {
    const X = p[i] - o[0], Y = p[i + 1] - o[1], Z = p[i + 2] - o[2], a = Math.floor(X), b = Math.floor(Y), c = Math.floor(Z);
    if (a < 0 || b < 0 || c < 0 || a >= n[0] - 1 || b >= n[1] - 1 || c >= n[2] - 1) return 9;
    const x = X - a, y = Y - b, z = Z - c, q = a + n[0] * (b + n[1] * c), sy = n[0], sz = n[0] * n[1];
    const v0 = g[q], v1 = g[q + 1], v2 = g[q + sy], v3 = g[q + sy + 1], v4 = g[q + sz], v5 = g[q + sz + 1], v6 = g[q + sz + sy], v7 = g[q + sz + sy + 1];
    const x0 = v0 + (v1 - v0) * x, x1 = v2 + (v3 - v2) * x, x2 = v4 + (v5 - v4) * x, x3 = v6 + (v7 - v6) * x, y0 = x0 + (x1 - x0) * y, y1 = x2 + (x3 - x2) * y;
    out[0] = ((v1 - v0) * (1 - y) + (v3 - v2) * y) * (1 - z) + ((v5 - v4) * (1 - y) + (v7 - v6) * y) * z;
    out[1] = (x1 - x0) * (1 - z) + (x3 - x2) * z; out[2] = y1 - y0;
    const L = Math.hypot(out[0], out[1], out[2]) || 1;
    out[0] /= L; out[1] /= L; out[2] /= L;
    return (y0 + (y1 - y0) * z) / L;
  };
}

// Aristas con sus triángulos: base de las restricciones y de la subdivisión
export function aristas(tri) {
  const mapa = new Map(), ar = [];
  for (let t = 0; t < tri.length / 3; t++) for (let k = 0; k < 3; k++) {
    const a = tri[3 * t + k], b = tri[3 * t + ((k + 1) % 3)], key = a < b ? a * 2097152 + b : b * 2097152 + a;
    let e = mapa.get(key);
    if (e === undefined) { mapa.set(key, (e = ar.length)); ar.push([Math.min(a, b), Math.max(a, b), []]); }
    ar[e][2].push(3 * t + k);   // esquina donde empieza la arista
  }
  return { ar, mapa };
}

export function telaSimular(mo, h, o) {
  const M = MEDIDAS, { tri, uv, pieza } = mo, nV = mo.pos.length / 3, rnd = azar(o.semilla);
  const x = Float64Array.from(mo.pos), prev = new Float64Array(3 * nV), vel = new Float64Array(3 * nV);
  for (let i = 0; i < 3 * nV; i++) x[i] += (rnd() - 0.5) * 0.12;
  const { ar } = aristas(tri), lados = mo.lado;
  const tab = Array.from({ length: 4096 }, () => rnd() * 2 - 1), val = (i, j) => tab[((i + 31) * 57 + (j + 77) * 131) & 4095];
  const onda = (a, b) => { const i = Math.floor(a), j = Math.floor(b), f = suave(0, 1, a - i), g = suave(0, 1, b - j); return (val(i, j) * (1 - f) + val(i + 1, j) * f) * (1 - g) + (val(i, j + 1) * (1 - f) + val(i + 1, j + 1) * f) * g; };
  const pLoc = (c) => { const t = (c / 3) | 0; return pieza[t] === 3 ? [uv[2 * c] * mo.encoge(uv[2 * c], uv[2 * c + 1]), uv[2 * c + 1]] : [uv[2 * c], uv[2 * c + 1]]; };
  const lado = (a, b) => { let p = pLoc(a), q = pLoc(b); return Math.hypot(p[0] - q[0], p[1] - q[1]); };
  const sig = (c) => c - (c % 3) + ((c + 1) % 3), otra = (c) => c - (c % 3) + ((c + 2) % 3);
  const largoR = (c) => { // en el cuello, el largo se mide con el encogido del centro de la arista
    const t = (c / 3) | 0, d = sig(c);
    if (pieza[t] !== 3) return lado(c, d);
    const v = (uv[2 * c + 1] + uv[2 * d + 1]) / 2, s = (uv[2 * c] + uv[2 * d]) / 2;
    return Math.hypot((uv[2 * c] - uv[2 * d]) * mo.encoge(s, v), uv[2 * c + 1] - uv[2 * d + 1]);
  };
  const m0 = 0.866 * h * h, w = new Float64Array(nV).fill(1 / m0);
  const orden = ar.map((_, i) => i);
  for (let i = orden.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [orden[i], orden[j]] = [orden[j], orden[i]]; }
  // estirado
  const nE = ar.length, eA = new Int32Array(nE), eB = new Int32Array(nE), eL = new Float64Array(nE);
  const bI = [], bK = [], bC = [];
  orden.forEach((id, q) => {
    const [a, b, cs] = ar[id], borde = cs.length < 2, costura = !borde && (pieza[(cs[0] / 3) | 0] !== pieza[(cs[1] / 3) | 0] || Math.abs(uv[2 * cs[0]] - uv[2 * sig(cs[1])]) + Math.abs(uv[2 * cs[0] + 1] - uv[2 * sig(cs[1]) + 1]) > 1e-3 && pieza[(cs[0] / 3) | 0] !== 3);
    // la tela usada no es perfecta: zonas un poco más largas que arman arrugas suaves, menos en el pecho (ahí va el diseño)
    const px = uv[2 * cs[0]], py = uv[2 * cs[0] + 1], pq = pieza[(cs[0] / 3) | 0], calma = pq < 2 ? 1 - 0.8 * Math.exp(-((px / 14) ** 4) - (((py + 30) / 19) ** 4)) : suave(-5, -12, py);
    let L = (pq === 3 ? 1 : 1 + o.holgura * calma * (pq === 2 ? 1.2 : 1) * Math.max(-0.3, onda(px / 5.5 + 40 * pq + 90 * lados[(cs[0] / 3) | 0], py / 4.5))) * cs.reduce((s, c) => s + largoR(c), 0) / cs.length;
    // costuras y bastas recogen un poco la tela: frunce real
    const p = pieza[(cs[0] / 3) | 0], yy = uv[2 * cs[0] + 1], bajo = p < 2 ? yy + M.largo : p === 2 ? yy + M.mangaLargo : 9;
    const cu = cs.some((c) => pieza[(c / 3) | 0] === 3);
    if (costura) L *= cu ? 1 : pq < 2 && py < M.axila[1] + 0.5 ? 1 - (1 - o.frunce) * 0.3 : 1 - (1 - o.frunce) * 0.4; else if (bajo < M.dobladillo + 0.4) L *= 1 - (1 - o.frunce) * 0.7;
    eA[q] = a; eB[q] = b; eL[q] = L;
    if (borde) return;
    const l = (c) => largoR(c), cot = (op, u, v) => { const c = (u * u + v * v - op * op) / (2 * u * v); return c / Math.sqrt(Math.max(1e-4, 1 - c * c)); };
    const area = (u, v, t) => { const s = (u + v + t) / 2; return Math.sqrt(Math.max(1e-6, s * (s - u) * (s - v) * (s - t))); };
    const ca = cs[0], cb = cs[1], fija = (c) => { // ángulos en a y b dentro de ese triángulo
      const e = l(c), f = l(sig(c)), g = l(otra(c)), inicio = cot(f, e, g), final = cot(g, e, f);
      return { a: tri[c] === a ? inicio : final, b: tri[c] === a ? final : inicio, A: area(e, f, g), op: tri[otra(c)] };
    };
    const t0 = fija(ca), t1 = fija(cb), K = [t0.b + t1.b, t0.a + t1.a, -t0.a - t0.b, -t1.a - t1.b];
    const rig = p === 3 ? o.rigCuello : bajo < M.dobladillo ? 3 : costura ? 3 : 1;
    bI.push(a, b, t0.op, t1.op); bK.push(...K); bC.push((t0.A + t1.A) / (3 * o.flexion * rig));
  });
  const nB = bC.length, BI = Int32Array.from(bI), BK = Float64Array.from(bK), BC = Float64Array.from(bC), BD = new Float64Array(nB);
  const cuerpo = torso(o.perfil), gr = [0, 0, 0], dt = o.dt;
  for (let b = 0; b < nB; b++) { let s = 0; for (let k = 0; k < 4; k++) s += BK[4 * b + k] ** 2 * w[BI[4 * b + k]]; BD[b] = 1 / (s + BC[b] / (dt * dt)); }

  function paso(cos, sen, g, amort, quieto) {
    const f = Math.max(0, 1 - amort * dt), tope = 250;
    for (let i = 0; i < nV; i++) for (let k = 0, q = 3 * i; k < 3; k++, q++) {
      let v = quieto ? 0 : (vel[q] + g[k] * dt) * f;
      v = v > tope ? tope : v < -tope ? -tope : v;
      prev[q] = x[q]; x[q] += v * dt;
    }
    for (let e = 0; e < nE; e++) {
      const a = 3 * eA[e], b = 3 * eB[e], dx = x[b] - x[a], dy = x[b + 1] - x[a + 1], dz = x[b + 2] - x[a + 2], L = Math.sqrt(dx * dx + dy * dy + dz * dz), c = (0.5 * (L - eL[e]) * (L < eL[e] ? 0.9 : 1)) / L;
      x[a] += dx * c; x[a + 1] += dy * c; x[a + 2] += dz * c; x[b] -= dx * c; x[b + 1] -= dy * c; x[b + 2] -= dz * c;
    }
    for (let b = 0, q = 0; b < nB; b++, q += 4) {
      const i0 = 3 * BI[q], i1 = 3 * BI[q + 1], i2 = 3 * BI[q + 2], i3 = 3 * BI[q + 3], k0 = BK[q], k1 = BK[q + 1], k2 = BK[q + 2], k3 = BK[q + 3], d = -BD[b] / m0;
      for (let k = 0; k < 3; k++) {
        const l = (k0 * x[i0 + k] + k1 * x[i1 + k] + k2 * x[i2 + k] + k3 * x[i3 + k]) * d;
        x[i0 + k] += k0 * l; x[i1 + k] += k1 * l; x[i2 + k] += k2 * l; x[i3 + k] += k3 * l;
      }
    }
    const roce = o.roce;
    for (let i = 0; i < nV; i++) {
      const q = 3 * i, px = x[q], s = px > 0 ? 0 : 1;
      let toca = false;
      const d = cuerpo(x, q, gr);
      if (d < 0.15) { const c = 0.15 - d; x[q] += gr[0] * c; x[q + 1] += gr[1] * c; x[q + 2] += gr[2] * c; toca = true; }
      // brazo: tubo ovalado que nace en el hombro
      const sx = s ? -1 : 1, rx = sx * x[q] - o.brazo.x, ry = x[q + 1] - o.brazo.y, t = rx * cos[s] - ry * sen[s];
      if (t > -4) {
        const r = rx * sen[s] + ry * cos[s], z = x[q + 2], e = t < 0 ? Math.sqrt(1 - (t / 5) ** 2) : 1, a = (o.brazo.a - 0.05 * t) * e, b = (o.brazo.b - 0.03 * t) * e, F = Math.sqrt((r / a) ** 2 + (z / b) ** 2);
        if (F < 1 && F > 1e-3) {
          const m = Math.min(1 / F - 1, 0.5), dr = r * m, dz = z * m;
          x[q] += sx * dr * sen[s]; x[q + 1] += dr * cos[s]; x[q + 2] += dz; toca = true;
        }
      }
      if (x[q + 2] < o.pared) { x[q + 2] = o.pared; toca = true; }
      if (toca) for (let k = 0; k < 3; k++) prev[q + k] += (x[q + k] - prev[q + k]) * roce;
    }
    for (let i = 0; i < 3 * nV; i++) vel[i] = (x[i] - prev[i]) / dt;
  }
  const T = o.tiempo, n = Math.round(T / dt), cero = [0, 0, 0];
  for (let i = 0; i < 250; i++) paso([Math.cos(o.brazo.de), Math.cos(o.brazo.de)], [Math.sin(o.brazo.de), Math.sin(o.brazo.de)], cero, 0, true);
  for (let i = 0; i < n; i++) {
    const t = i / n, b = suave(0.02, 0.4, t), an = [0, 1].map((s) => o.brazo.de + (o.brazo.hasta[s] - o.brazo.de) * b);
    const g = o.gravedad, giro = o.mecer * Math.exp(-t * 5) * Math.sin(t * 40);
    paso(an.map(Math.cos), an.map(Math.sin), [g * (o.tiro[0] + giro), -g, g * o.tiro[1]], t > 0.8 ? 14 : 3);
  }
  let est = 0; for (let e = 0; e < nE; e++) { const a = 3 * eA[e], b = 3 * eB[e]; est += Math.hypot(x[a] - x[b], x[a + 1] - x[b + 1], x[a + 2] - x[b + 2]) / eL[e]; }
  console.log(`tela: ${nV} vértices, ${nE} aristas, estirado medio ${((est / nE - 1) * 100).toFixed(2)} %, rapidez ${Math.hypot(...vel.subarray(0, 3000)).toFixed(1)}`);
  return x;
}

// Quita el zigzag de la triangulación: alisa a lo largo de las costuras y un Taubin corto en toda la tela
export function alisar(x, tri, cadenas, cerca) {
  const seguir = () => { for (const { ids, cierra, veces } of cadenas) for (let it = 0; it < veces; it++) {
    const n = ids.length, c = ids.map((i) => [x[3 * i], x[3 * i + 1], x[3 * i + 2]]);
    for (let i = cierra ? 0 : 1; i < (cierra ? n : n - 1); i++) for (let k = 0; k < 3; k++) x[3 * ids[i] + k] = 0.5 * c[i][k] + 0.25 * (c[(i + 1) % n][k] + c[(i + n - 1) % n][k]);
  } };
  seguir();
  const { ar } = aristas(tri), n = x.length / 3, borde = new Uint8Array(n);
  for (const [a, b, cs] of ar) if (cs.length < 2) borde[a] = borde[b] = 1;
  // pasadas fuertes solo junto a las costuras (`cerca`), luego las generales
  for (const f of [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.4, -0.42, 0.4, -0.42]) {
    const s = new Float64Array(x.length), v = new Int32Array(n);
    for (const [a, b] of ar) { v[a]++; v[b]++; for (let k = 0; k < 3; k++) { s[3 * a + k] += x[3 * b + k]; s[3 * b + k] += x[3 * a + k]; } }
    for (let i = 0; i < n; i++) if (!borde[i]) for (let k = 0, g = f === 0.5 ? f * cerca[i] : f; k < 3; k++) x[3 * i + k] += g * (s[3 * i + k] / v[i] - x[3 * i + k]);
  }
  seguir();
  return x;
}

// Subdivisión de Loop (las uv van por esquina, lineales)
export function subdividir({ pos, tri, uv, pieza, lado }) {
  const nV = pos.length / 3, { ar, mapa } = aristas(tri), nE = ar.length, nT = tri.length / 3, out = new Float64Array(3 * (nV + nE));
  const sum = new Float64Array(3 * nV), val = new Int32Array(nV), bs = new Float64Array(3 * nV), bn = new Int32Array(nV);
  ar.forEach(([a, b, cs], e) => {
    const borde = cs.length < 2, o0 = tri[cs[0] - (cs[0] % 3) + ((cs[0] + 2) % 3)], o1 = borde ? 0 : tri[cs[1] - (cs[1] % 3) + ((cs[1] + 2) % 3)];
    for (let k = 0; k < 3; k++) {
      const A = pos[3 * a + k], B = pos[3 * b + k];
      out[3 * (nV + e) + k] = borde ? (A + B) / 2 : 0.375 * (A + B) + 0.125 * (pos[3 * o0 + k] + pos[3 * o1 + k]);
      sum[3 * a + k] += B; sum[3 * b + k] += A;
      if (borde) { bs[3 * a + k] += B; bs[3 * b + k] += A; }
    }
    val[a]++; val[b]++; if (borde) { bn[a]++; bn[b]++; }
  });
  for (let i = 0; i < nV; i++) {
    const n = val[i], be = n === 3 ? 3 / 16 : 3 / (8 * n);
    for (let k = 0; k < 3; k++) out[3 * i + k] = bn[i] ? 0.75 * pos[3 * i + k] + (0.25 * bs[3 * i + k]) / bn[i] : (1 - n * be) * pos[3 * i + k] + be * sum[3 * i + k];
  }
  const T = new Int32Array(12 * nT), U = new Float64Array(24 * nT), P = new Uint8Array(4 * nT), L = new Uint8Array(4 * nT);
  const med = (a, b) => nV + mapa.get(a < b ? a * 2097152 + b : b * 2097152 + a);
  for (let t = 0; t < nT; t++) {
    const v = [0, 1, 2].map((k) => tri[3 * t + k]), m = [med(v[0], v[1]), med(v[1], v[2]), med(v[2], v[0])];
    const u = [0, 1, 2].map((k) => [uv[6 * t + 2 * k], uv[6 * t + 2 * k + 1]]), mu = [0, 1, 2].map((k) => [0, 1].map((c) => (u[k][c] + u[(k + 1) % 3][c]) / 2));
    [[v[0], m[0], m[2]], [m[0], v[1], m[1]], [m[2], m[1], v[2]], [m[0], m[1], m[2]]].forEach((q, i) => { T.set(q, 12 * t + 3 * i); P[4 * t + i] = pieza[t]; L[4 * t + i] = lado[t]; });
    [[u[0], mu[0], mu[2]], [mu[0], u[1], mu[1]], [mu[2], mu[1], u[2]], [mu[0], mu[1], mu[2]]].forEach((q, i) => U.set(q.flat(), 24 * t + 6 * i));
  }
  return { pos: out, tri: T, uv: U, pieza: P, lado: L };
}
