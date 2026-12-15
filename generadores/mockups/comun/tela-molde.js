// Molde del polo: piezas planas (delantero, espalda, dos mangas, cuello de rib) trianguladas y cosidas.
// Unidades: cm. x a la derecha y hacia arriba vistos de frente; z hacia la cámara. Origen: punto alto del hombro.
export const PIEZA = { delantero: 0, espalda: 1, manga: 2, cuello: 3 };
export const MEDIDAS = {
  pecho: 50, largo: 70, cuelloX: 8.6, bajadaFrente: 10, bajadaEspalda: 2.2, hombro: [22.4, -6.1], axila: [25, -25.5], basta: [25.7, -70],
  mangaLargo: 22.5, mangaCopa: 11.5, mangaAncho: 20.6, punoAncho: 18.2, rib: 2.1, dobladillo: 2.3,
};

export function azar(semilla) {   // mulberry32
  let a = semilla >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Bézier cúbica remuestreada a pasos iguales de arco
function curva(p, n) {
  const N = 400, q = [], l = [0];
  for (let i = 0; i <= N; i++) {
    const t = i / N, m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
    q.push([a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]]);
    if (i) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  }
  const out = [];
  for (let k = 0, i = 0; k <= n; k++) {
    const s = (l[N] * k) / n;
    while (i < N - 1 && l[i + 1] < s) i++;
    const f = Math.min(1, (s - l[i]) / (l[i + 1] - l[i] || 1));
    out.push([q[i][0] + (q[i + 1][0] - q[i][0]) * f, q[i][1] + (q[i + 1][1] - q[i][1]) * f]);
  }
  return out;
}
const recta = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
const largo = (c) => c.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - c[i][0], p[1] - c[i][1]), 0);
const espejo = (c) => c.map(([x, y]) => [-x, y]);

// Distancia (y arco) de un punto a una polilínea
export function aCurva(c, x, y) {
  let mejor = 1e9, arco = 0, s = 0;
  for (let i = 1; i < c.length; i++) {
    const ax = c[i - 1][0], ay = c[i - 1][1], dx = c[i][0] - ax, dy = c[i][1] - ay, L = Math.hypot(dx, dy);
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (L * L)));
    const d = Math.hypot(x - ax - dx * t, y - ay - dy * t);
    if (d < mejor) { mejor = d; arco = s + t * L; }
    s += L;
  }
  return [mejor, arco];
}

// Delaunay incremental (Bowyer-Watson con vecinos)
function delaunay(pts) {
  const P = [...pts, [-9999, -9999], [9999, -9999], [0, 9999]], n = pts.length;
  const T = [[n, n + 1, n + 2]], V = [[-1, -1, -1]], vivo = [true];   // V[t][i]: vecino opuesto al vértice i
  const giro = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const dentro = (t, p) => {
    const [a, b, c] = T[t].map((i) => P[i]);
    const ax = a[0] - p[0], ay = a[1] - p[1], bx = b[0] - p[0], by = b[1] - p[1], cx = c[0] - p[0], cy = c[1] - p[1];
    return (ax * ax + ay * ay) * (bx * cy - cx * by) - (bx * bx + by * by) * (ax * cy - cx * ay) + (cx * cx + cy * cy) * (ax * by - bx * ay) > 0;
  };
  let ult = 0;
  for (let i = 0; i < n; i++) {
    const p = P[i];
    let t = ult;
    for (let paso = 0; paso < 5000; paso++) {
      const [a, b, c] = T[t];
      let k = -1;
      if (giro(P[b], P[c], p) < 0) k = 0; else if (giro(P[c], P[a], p) < 0) k = 1; else if (giro(P[a], P[b], p) < 0) k = 2;
      if (k < 0 || V[t][k] < 0) break;
      t = V[t][k];
    }
    const malos = [t], marca = new Set(malos), borde = [];
    for (let q = 0; q < malos.length; q++) for (let k = 0; k < 3; k++) {
      const v = V[malos[q]][k];
      if (marca.has(v)) continue;
      if (v >= 0 && dentro(v, p)) { marca.add(v); malos.push(v); } else borde.push([T[malos[q]][(k + 1) % 3], T[malos[q]][(k + 2) % 3], v]);
    }
    for (const m of malos) vivo[m] = false;
    const ini = new Map(), fin = new Map();
    for (const [a, b, v] of borde) {
      const id = T.length;
      T.push([a, b, i]); V.push([-1, -1, v]); vivo.push(true);
      if (v >= 0) for (let k = 0; k < 3; k++) if (T[v][(k + 1) % 3] === b && T[v][(k + 2) % 3] === a) V[v][k] = id;
      ini.set(a, id); fin.set(b, id); ult = id;
    }
    for (const [a, b] of borde) { const id = ini.get(a); V[id][0] = ini.get(b); V[id][1] = fin.get(a); }
  }
  return T.filter((t, i) => vivo[i] && t.every((v) => v < n));
}

function enPoligono(c, x, y) {
  let r = false;
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) if (c[i][1] > y !== c[j][1] > y && x < ((c[j][0] - c[i][0]) * (y - c[i][1])) / (c[j][1] - c[i][1]) + c[i][0]) r = !r;
  return r;
}

// Devuelve { pos, tri, uv (6 por triángulo), pieza, lado, curvas }
export function telaMolde(h, semilla) {
  const M = MEDIDAS, rnd = azar(semilla), pos = [], cuenta = [], tri = [], uv = [], pieza = [], lado = [];
  const N = [M.cuelloX, 0], S = M.hombro, U = M.axila, B = M.basta, n = (c) => Math.round(largo(c) / h);
  const nuevo = () => { pos.push([0, 0, 0]); cuenta.push(0); return pos.length - 1; };
  const serie = (k) => Array.from({ length: k }, nuevo);
  const suma = (i, p) => { for (let k = 0; k < 3; k++) pos[i][k] += p[k]; cuenta[i]++; };

  const muestra = (p) => curva(p, Math.round(largo(curva(p, 50)) / h));
  const cuelloF = muestra([[0, -M.bajadaFrente], [5.4, -M.bajadaFrente], [M.cuelloX - 0.5, -5.6], N]);
  const cuelloE = muestra([[0, -M.bajadaEspalda], [4.6, -M.bajadaEspalda], [M.cuelloX - 1.2, -1.6], N]);
  const hombro = recta(N, S, n([N, S]));
  const pSisa = [S, [S[0] - 1.9, S[1] - 8], [S[0] - 2.6, U[1] + 1.8], U], sisa = muestra(pSisa), nS = sisa.length - 1;
  const costado = recta(U, B, n([U, B])), basta = recta([0, B[1]], B, n([[0, B[1]], B]));
  const copa = curva([[0, 0], [8.2, -0.4], [9.6, -M.mangaCopa + 0.4], [M.mangaAncho, -M.mangaCopa]], nS);
  const bajoManga = recta([M.mangaAncho, -M.mangaCopa], [M.punoAncho, -M.mangaLargo], n([[M.mangaAncho, -M.mangaCopa], [M.punoAncho, -M.mangaLargo]]));
  const puno = recta([0, -M.mangaLargo], [M.punoAncho, -M.mangaLargo], n([[0, 0], [M.punoAncho, 0]]));

  // vértices compartidos por costura; [derecha, izquierda]
  const vN = serie(2), vS = serie(2), vU = serie(2), vB = serie(2);
  const entre = (a, c, b) => [a, ...serie(c.length - 2), b];
  const dos = (f) => [f(0), f(1)];
  const cosHombro = dos((k) => entre(vN[k], hombro, vS[k])), cosCostado = dos((k) => entre(vU[k], costado, vB[k]));
  const cosSisaF = dos((k) => entre(vS[k], sisa, vU[k])), cosSisaE = dos((k) => entre(vS[k], sisa, vU[k]));
  const c0F = nuevo(), c0E = nuevo(), cosCuelloF = dos((k) => entre(c0F, cuelloF, vN[k])), cosCuelloE = dos((k) => entre(c0E, cuelloE, vN[k]));

  function poner(pz, ld, contorno, ids, a3d, volteo) {
    const pts = contorno.map((p) => [...p]), idx = [...ids];
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const [x, y] of contorno) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let j = 0, y = y0; y < y1; j++, y += h * 0.866) for (let x = x0 + (j & 1 ? h / 2 : 0); x < x1; x += h) {
      const p = [x + (rnd() - 0.5) * h * 0.16, y + (rnd() - 0.5) * h * 0.16];
      if (enPoligono(contorno, ...p) && aCurva([...contorno, contorno[0]], ...p)[0] > h * 0.6) { pts.push(p); idx.push(nuevo()); }
    }
    pts.forEach((p, i) => suma(idx[i], a3d(...p)));
    for (const t of delaunay(pts.map(([x, y]) => [x + rnd() * 1e-5, y + rnd() * 1e-5]))) {
      const [a, b, c] = t.map((i) => pts[i]);
      if (!enPoligono(contorno, (a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3)) continue;
      if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < h * h * 0.02) continue;
      const o = volteo ? [t[0], t[2], t[1]] : t;
      tri.push(...o.map((i) => idx[i])); for (const i of o) uv.push(...pts[i]);
      pieza.push(pz); lado.push(ld);
    }
  }
  const cadena = (tramos) => {   // une tramos [puntos, ids] en un contorno cerrado
    const c = [], v = [];
    for (const [p, i] of tramos) for (let k = 0; k < p.length - 1; k++) { c.push(p[k]); v.push(i[k]); }
    return [c, v];
  };
  const inv = (a) => [...a].reverse();
  for (const [pz, cu, cosC, cosS] of [[0, cuelloF, cosCuelloF, cosSisaF], [1, cuelloE, cosCuelloE, cosSisaE]]) {
    const vb = nuevo(), b0 = entre(vb, basta, vB[0]), b1 = entre(vb, basta, vB[1]);
    const [c, v] = cadena([
      [cu, cosC[0]], [hombro, cosHombro[0]], [sisa, cosS[0]], [costado, cosCostado[0]], [inv(basta), inv(b0)], [espejo(basta), b1],
      [inv(espejo(costado)), inv(cosCostado[1])], [inv(espejo(sisa)), inv(cosS[1])], [inv(espejo(hombro)), inv(cosHombro[1])], [inv(espejo(cu)), inv(cosC[1])],
    ]);
    const z = pz ? -1 : 1;
    poner(pz, 0, c, v, (x, y) => [x * 0.97, y, z * (8.2 * Math.sqrt(Math.max(0.02, 1 - (x / 26) ** 2)) * Math.min(1, 0.35 - y * 0.07))], !!pz);
  }
  for (const k of [0, 1]) {
    const sx = k ? -1 : 1, vp = nuevo(), p0 = serie(puno.length - 2), fin = nuevo(), p1 = serie(puno.length - 2);
    const tubo = entre(vU[k], bajoManga, fin);
    // s > 0: mitad delantera de la manga
    const [c, v] = cadena([
      [copa, cosSisaF[k]], [bajoManga, tubo], [inv(puno), inv([vp, ...p0, fin])], [espejo(puno), [vp, ...p1, fin]],
      [inv(espejo(bajoManga)), inv(tubo)], [inv(espejo(copa)), inv(cosSisaE[k])],
    ]);
    const th = 0.42, a = [Math.cos(th), -Math.sin(th)], nn = [Math.sin(th), Math.cos(th)];
    poner(2, k, c, v, (s, t) => {
      const w = t > -M.mangaCopa ? M.mangaAncho : M.mangaAncho + ((M.punoAncho - M.mangaAncho) * (-t - M.mangaCopa)) / (M.mangaLargo - M.mangaCopa);
      const f = (s / w) * Math.PI, r = (Math.cos(f) - 1) * 8.4, l = -t * 0.95;
      return [sx * (S[0] - 0.5 + a[0] * l + nn[0] * r), S[1] + a[1] * l + nn[1] * r, 5.2 * Math.sin(f)];
    }, k === 0);
  }
  // cuello de rib: anillo que sigue la costura; el borde alto es más corto y lo hace abrazar
  const anillo = [], arcos = [0], abre = [];
  const tramo = (c, ids, signo, frente) => ids.forEach((id, i) => { if (i < ids.length - 1) { anillo.push(id); arcos.push(arcos.at(-1) + Math.hypot(c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1])); abre.push(frente); } });
  tramo(cuelloF, cosCuelloF[0], 1, 1); tramo(inv(cuelloE), inv(cosCuelloE[0]), 1, 0);
  tramo(cuelloE, cosCuelloE[1], -1, 0); tramo(inv(cuelloF), inv(cosCuelloF[1]), -1, 1);
  const m = anillo.length, filas = 4, total = arcos[m], red = [anillo];
  const base = anillo.map((id) => pos[id].map((x) => x / cuenta[id]));
  for (let f = 1; f <= filas; f++) red.push(base.map(([x, y, z]) => { const i = nuevo(), d = (f / filas) * M.rib; suma(i, [x * (1 - d * 0.045), y + d * 0.75, z * (1 - d * 0.04)]); return i; }));
  for (let f = 0; f < filas; f++) for (let i = 0; i < m; i++) {
    const j = (i + 1) % m, v0 = (f / filas) * M.rib, v1 = ((f + 1) / filas) * M.rib;
    // el largo se encoge por filas; las uv (para el canalé) van por arco de costura
    const q = [[red[f][i], arcos[i], v0], [red[f][j], arcos[i + 1], v0], [red[f + 1][j], arcos[i + 1], v1], [red[f + 1][i], arcos[i], v1]];
    for (const o of i < m / 2 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) {   // diagonales parejas: alternarlas deja zigzag
      tri.push(...o.map((k) => q[k][0])); for (const k of o) uv.push(q[k][1], q[k][2]);
      pieza.push(3); lado.push(0);
    }
  }
  const encoge = (s, v) => { const t = s / total, fr = 0.5 + 0.5 * Math.cos(2 * Math.PI * t); return 1 - (v / M.rib) * (0.1 + 0.13 * fr); };
  const cerca = new Float64Array(pos.length), curvasC = [[...inv(espejo(cuelloF)), ...cuelloF.slice(1)], [...inv(espejo(cuelloE)), ...cuelloE.slice(1)]];
  for (let c = 0; c < tri.length; c++) {
    const p = pieza[(c / 3) | 0], x = uv[2 * c], y = uv[2 * c + 1];
    const d = p < 2 ? Math.min(aCurva(curvasC[p], x, y)[0], 0.5 + aCurva(sisa, Math.abs(x), y)[0]) : p === 2 ? 0.5 + aCurva(copa, Math.abs(x), y)[0] : 9;
    cerca[tri[c]] = Math.max(cerca[tri[c]], Math.exp(-((d / 1.3) ** 2)));
  }
  return {
    cerca,
    pos: Float64Array.from(pos.flatMap((p, i) => p.map((x) => x / cuenta[i]))), tri: Int32Array.from(tri), uv: Float64Array.from(uv),
    pieza: Uint8Array.from(pieza), lado: Uint8Array.from(lado), encoge,
    cadenas: [...red.map((ids) => ({ ids, cierra: true, veces: 12 })), ...[...cosSisaF, ...cosSisaE, ...cosHombro, ...cosCostado].map((ids) => ({ ids, cierra: false, veces: 3 }))],
    curvas: { cuelloF: [...inv(espejo(cuelloF)), ...cuelloF.slice(1)], cuelloE: [...inv(espejo(cuelloE)), ...cuelloE.slice(1)], sisa, copa, hombro: [N, S] },
  };
}
