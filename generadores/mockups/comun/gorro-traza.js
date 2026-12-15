// Corre el trazador sobre una malla y arma las capas del contrato (tinte, zona, sombra, brillo, fondo).
import { armarBvh, unit, cruz, sub, mas, dot, clamp, mix } from './gorro-geo.js';

const textura = (gl, unidad, datos) => {
  const alto = Math.ceil(datos.length / 4 / 4096), lleno = new Float32Array(alto * 4096 * 4); lleno.set(datos);
  gl.activeTexture(gl.TEXTURE0 + unidad); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 4096, alto, 0, gl.RGBA, gl.FLOAT, lleno);
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
};

/** Cámara: mira a `centro`, `anchoMm` es lo que entra a lo ancho a esa distancia. */
export function camara({ centro, giro, alza, dist, anchoMm, size: [w, h] }) {
  const g = (giro * Math.PI) / 180, e = (alza * Math.PI) / 180, atras = [Math.sin(g) * Math.cos(e), Math.sin(e), Math.cos(g) * Math.cos(e)];
  const ojo = mas(centro, atras, dist), z = mas([0, 0, 0], atras, -1), x = unit(cruz(z, [0, 1, 0])), y = cruz(x, z), mx = anchoMm / 2 / dist, my = (mx * h) / w;
  return { ojo, x, y, z, mx, my, size: [w, h], proyecta: (p) => { const d = sub(p, ojo), k = dot(d, z); return [(dot(d, x) / k / mx + 1) * w / 2, (1 - dot(d, y) / k / my) * h / 2]; } };
}

export async function trazar(malla, cam, { muestras, piso, luces, rebote = 0.45 }) {
  console.time?.('bvh'); const bvh = armarBvh(malla), [w, h] = cam.size;
  const lienzo = document.createElement('canvas'), gl = lienzo.getContext('webgl2', { powerPreference: 'high-performance' });
  if (!gl || !gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('EXT_float_blend')) throw new Error('sin WebGL2 con flotantes');
  const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, await (await fetch('../comun/gorro-trazador.glsl')).text()));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
  const U = (n) => gl.getUniformLocation(pr, n);
  textura(gl, 0, bvh.nodos); textura(gl, 1, bvh.tri); textura(gl, 2, bvh.att);
  gl.uniform1i(U('uNodos'), 0); gl.uniform1i(U('uTri'), 1); gl.uniform1i(U('uAtt'), 2);
  gl.uniform3fv(U('uOjo'), cam.ojo); gl.uniform3fv(U('uX'), cam.x); gl.uniform3fv(U('uY'), cam.y); gl.uniform3fv(U('uZ'), cam.z);
  gl.uniform2f(U('uTam'), w, h); gl.uniform2f(U('uMedio'), cam.mx, cam.my); gl.uniform1f(U('uPiso'), piso); gl.uniform1f(U('uRebote'), rebote); gl.uniform1ui(U('uSemilla'), 7);
  gl.uniform3fv(U('uLuz'), luces.flatMap((l) => { const n = unit(sub(l.mira, l.en)), a = unit(cruz(n, [0, 1, 0])), b = cruz(a, n); return [...l.en, ...a.map((v) => v * l.ancho / 2), ...b.map((v) => v * l.alto / 2)]; }));
  gl.uniform1fv(U('uLuzK'), luces.map((l) => l.k));
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.activeTexture(gl.TEXTURE5);
  for (const k of [0, 1]) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, w, h); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + k, gl.TEXTURE_2D, t, 0); }
  gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.SCISSOR_TEST);
  const px = new Float32Array(4), B = 260, t0 = performance.now();
  for (let s = 0; s < muestras; s++) {
    gl.uniform1i(U('uCuadro'), s);
    for (let y = 0; y < h; y += B) for (let x = 0; x < w; x += B) { gl.scissor(x, y, B, B); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    if (s % 4 === 3) { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px); await new Promise((ok) => setTimeout(ok)); }
  }
  const lee = (k) => { const b = new Float32Array(w * h * 4), o = new Float32Array(w * h * 4); gl.readBuffer(gl.COLOR_ATTACHMENT0 + k); gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, b); for (let y = 0; y < h; y++) o.set(b.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); for (let i = 0; i < o.length; i++) o[i] /= muestras; return o; };
  const r = { tela: lee(0), piso: lee(1), w, h };
  console.log(`${bvh.n} triángulos, ${w}×${h}, ${muestras} muestras, ${((performance.now() - t0) / 1000).toFixed(1)} s`);
  return r;
}

/** Valor/peso con relleno: donde no hay peso, sigue el promedio de lo más cercano (bordes limpios, webp liviano). */
function rellena(val, peso, w, h) {
  const niv = [{ v: val, p: peso, w, h }];
  while (niv.at(-1).w > 1 || niv.at(-1).h > 1) {
    const a = niv.at(-1), W = (a.w + 1) >> 1, H = (a.h + 1) >> 1, v = new Float32Array(W * H), p = new Float32Array(W * H);
    for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) { const i = y * a.w + x, o = (y >> 1) * W + (x >> 1); v[o] += a.v[i]; p[o] += a.p[i]; }
    for (let i = 0; i < p.length; i++) if (p[i] > 1) { v[i] /= p[i]; p[i] = 1; }
    niv.push({ v, p, w: W, h: H });
  }
  let sup = null;
  for (let k = niv.length - 1; k >= 0; k--) {
    const a = niv[k], o = new Float32Array(a.w * a.h), de = (x, y) => sup.o[clamp(y, 0, sup.h - 1) * sup.w + clamp(x, 0, sup.w - 1)];
    for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
      const i = y * a.w + x, p = a.p[i]; let f = 0;
      if (sup && p < 0.999) { const X = (x - 0.5) / 2, Y = (y - 0.5) / 2, i0 = Math.floor(X), j0 = Math.floor(Y); f = mix(mix(de(i0, j0), de(i0 + 1, j0), X - i0), mix(de(i0, j0 + 1), de(i0 + 1, j0 + 1), X - i0), Y - j0); }
      o[i] = p > 0.25 ? a.v[i] / p : a.v[i] + f * (1 - p);
    }
    sup = { o, w: a.w, h: a.h };
  }
  return sup.o;
}

/** Promedio de caja: la sombra del piso no tiene detalle y el ruido pesa mucho en el alfa. */
function suaviza(a, w, h, r) {
  for (const [n, m, dn, dm] of [[h, w, w, 1], [w, h, 1, w]]) {
    const o = new Float32Array(a.length);
    for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { let s = 0; for (let k = -r; k <= r; k++) s += a[j * dn + clamp(i + k, 0, m - 1) * dm]; o[j * dn + i * dm] = s / (2 * r + 1); }
    a = o;
  }
  return a;
}

const aSrgb = (x) => Math.pow(clamp(x), 1 / 2.2);
const hombro = (x) => (x < 0.72 ? x : 0.72 + 0.28 * (1 - Math.exp(-(x - 0.72) / 0.28)));

/** De la luz a las capas. `exposicion`: cuánto vale el paño bien iluminado (percentil 80 de la zona). */
export function capas({ tela, piso, w, h }, { exposicion = 0.92, brillo = 0.72, sombraPiso = 0.8 } = {}) {
  const N = w * h, sep = (t, k) => { const o = new Float32Array(N); for (let i = 0; i < N; i++) o[i] = t[i * 4 + k]; return o; };
  const cob = sep(tela, 2), zona = sep(tela, 3), E = rellena(sep(tela, 0), cob, w, h), S = rellena(sep(tela, 1), cob, w, h), cp = sep(piso, 2), conG = sep(piso, 0), sinG = sep(piso, 1);
  const vals = []; for (let i = 0; i < N; i += 3) if (zona[i] > 0.99) vals.push(E[i]); vals.sort((a, b) => a - b);
  const refS = (() => { const a = []; for (let i = 0; i < N; i += 7) if (cob[i] > 0.99) a.push(S[i]); a.sort((x, y) => x - y); return a[Math.floor(a.length * 0.6)]; })();
  const k = exposicion / vals[Math.floor(vals.length * 0.8)];
  const osc = new Float32Array(N); for (let i = 0; i < N; i++) osc[i] = clamp(1 - conG[i] / Math.max(sinG[i], 1e-6)) * cp[i];
  const P = suaviza(suaviza(rellena(osc, cp, w, h), w, h, 3), w, h, 3), out = {};
  const pinta = (f) => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d'), d = x.createImageData(w, h); for (let i = 0; i < N; i++) f(i, d.data, i * 4); x.putImageData(d, 0, 0); return c; };
  const alfa = (a) => pinta((i, d, o) => { d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = 255 * a[i]; });
  const gris = (f) => pinta((i, d, o) => { d[o] = d[o + 1] = d[o + 2] = 255 * f(i) + 0.5; d[o + 3] = 255; });
  out.tinte = alfa(cob); out.zona = alfa(zona);
  out.sombra = gris((i) => aSrgb(hombro(E[i] * k)));
  out.brillo = gris((i) => aSrgb(S[i] * Math.pow(S[i] / refS, 0.4) * k * brillo));
  out.fondo = pinta((i, d, o) => {
    const x = i % w, y = (i / w) | 0, m = 0.11 * w, b = clamp(x / m) * clamp((w - 1 - x) / m) * clamp(y / m) * clamp((h - 1 - y) / m);
    d[o] = 34; d[o + 1] = 29; d[o + 2] = 27; d[o + 3] = 255 * clamp((P[i] - 0.03) * sombraPiso) * b * b * (3 - 2 * b);
  });
  return out;
}

// Gráfico de muestra de una tinta, 100 × 55 mm: cerros, sol y surcos (dibujo propio).
function grafico(color) {
  const c = new OffscreenCanvas(2000, 1100), x = c.getContext('2d'); x.scale(20, 20); x.fillStyle = x.strokeStyle = color; x.lineCap = x.lineJoin = 'round';
  x.save(); x.beginPath(); x.rect(0, 0, 100, 34); x.clip(); x.beginPath(); x.arc(50, 25, 11, 0, 7); x.fill(); x.lineWidth = 1.7;
  for (let i = 0; i <= 14; i++) { const a = Math.PI + (i / 14) * Math.PI, l = i % 2 ? 19 : 22.5; x.beginPath(); x.moveTo(50 + 14 * Math.cos(a), 25 + 14 * Math.sin(a)); x.lineTo(50 + l * Math.cos(a), 25 + l * Math.sin(a)); x.stroke(); } x.restore();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.moveTo(0, 41); x.lineTo(24, 14.5); x.lineTo(40, 30); x.lineTo(54, 20.5); x.lineTo(62, 27); x.lineTo(74, 15.5); x.lineTo(100, 41); x.fill(); x.globalCompositeOperation = 'source-over';
  x.beginPath(); x.moveTo(1, 41); x.lineTo(24, 17); x.lineTo(40, 33); x.lineTo(54, 23); x.lineTo(62, 30); x.lineTo(74, 18); x.lineTo(99, 41); x.closePath(); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.lineWidth = 1.5; for (const [a, b] of [[24, 17], [74, 18]]) { x.beginPath(); x.moveTo(a - 7, b + 8.6); x.lineTo(a - 2.5, b + 6); x.lineTo(a, b + 9.5); x.lineTo(a + 3.5, b + 6.3); x.lineTo(a + 7, b + 8.6); x.stroke(); } x.globalCompositeOperation = 'source-over';
  x.lineWidth = 1.8; for (let k = 0; k < 3; k++) { const y = 45.2 + k * 3.9, m = 6 + k * 9; x.beginPath(); x.moveTo(m, y); x.lineTo(100 - m, y); x.stroke(); }
  return c;
}

/** Lleva una imagen a la foto con la malla: triángulos afines sobre la grilla subdividida. */
function deforma(img, caja, { size, domain, grid: [nx, ny], points }) {
  const c = new OffscreenCanvas(...size), x = c.getContext('2d'), K = 3, NX = (nx - 1) * K, NY = (ny - 1) * K;
  const en = (i, j) => { const a = Math.min(nx - 2, Math.floor(i / K)), b = Math.min(ny - 2, Math.floor(j / K)), s = i / K - a, t = j / K - b, P = (p, q, k) => points[((b + q) * nx + a + p) * 2 + k]; return [0, 1].map((k) => mix(mix(P(0, 0, k), P(1, 0, k), s), mix(P(0, 1, k), P(1, 1, k), s), t)); };
  const uv = (i, j) => [((mix(domain[0], domain[2], i / NX) - caja[0]) / (caja[2] - caja[0])) * img.width, ((mix(domain[1], domain[3], j / NY) - caja[1]) / (caja[3] - caja[1])) * img.height];
  const tri = (A, B, C, a, b, d) => {
    const det = (b[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (b[1] - a[1]), m = [0, 1].map((k) => { const p = B[k] - A[k], q = C[k] - A[k]; return [(p * (d[1] - a[1]) - q * (b[1] - a[1])) / det, (q * (b[0] - a[0]) - p * (d[0] - a[0])) / det]; });
    const g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], ex = (p) => { const l = Math.hypot(p[0] - g[0], p[1] - g[1]); return [g[0] + (p[0] - g[0]) * (1 + 0.7 / l), g[1] + (p[1] - g[1]) * (1 + 0.7 / l)]; };
    x.save(); x.beginPath(); for (const p of [A, B, C].map(ex)) x.lineTo(...p); x.clip(); x.setTransform(m[0][0], m[1][0], m[0][1], m[1][1], A[0] - m[0][0] * a[0] - m[0][1] * a[1], A[1] - m[1][0] * a[0] - m[1][1] * a[1]); x.drawImage(img, 0, 0); x.restore();
  };
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const p = en(i, j), q = en(i + 1, j), r = en(i, j + 1), s = en(i + 1, j + 1), a = uv(i, j), b = uv(i + 1, j), d = uv(i, j + 1), e = uv(i + 1, j + 1); if (b[0] < 0 || d[1] < 0 || a[0] > img.width || a[1] > img.height) continue; tri(p, q, r, a, b, d); tri(q, s, r, b, e, d); }
  return c;
}

/** Compone como el README: fondo, y encima el grupo (tinte + diseño recortado) × sombra ⊕ brillo. */
function compone(capa, datos, color, tinta) {
  const [w, h] = datos.size, nuevo = () => { const c = new OffscreenCanvas(w, h); return [c, c.getContext('2d')]; }, [g, x] = nuevo();
  x.fillStyle = color; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-in'; x.drawImage(capa.tinte, 0, 0);
  if (tinta) {
    const mx = 100 / datos.ref / 2, my = 55 / datos.ref / 2, [d, y] = nuevo();
    y.drawImage(deforma(grafico(tinta), [-mx, -my, mx, my], datos), 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(capa.zona, 0, 0);
    x.globalCompositeOperation = 'source-over'; x.drawImage(d, 0, 0);
  }
  x.globalCompositeOperation = 'multiply'; x.drawImage(capa.sombra, 0, 0); x.globalCompositeOperation = 'screen'; x.drawImage(capa.brillo, 0, 0);
  x.globalCompositeOperation = 'destination-in'; x.drawImage(capa.tinte, 0, 0);
  const [f, z] = nuevo(); z.drawImage(capa.fondo, 0, 0); z.drawImage(g, 0, 0); return f;
}

const url = async (c, tipo, q) => { const b = await c.convertToBlob({ type: tipo, quality: q }); return new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); };

/** Arma `window.escena` a partir de una función que entrega malla, cámara, luces y datos del diseño. */
export function escenaGorro(armar, calidad = {}) {
  let C, D; const Q = { tinte: 0.8, zona: 0.8, sombra: 0.86, brillo: 0.86, fondo: 0.7, ...calidad };
  window.escena = {
    capas: ['fondo', 'tinte', 'zona', 'sombra', 'brillo'],
    async preparar({ ancho, muestras }) { const e = armar(Math.min(ancho, 1300)); D = e.datos; C = capas(await trazar(e.malla, e.cam, { muestras, ...e.estudio }), e.revelado); },
    capa: (n) => url(C[n], 'image/webp', Q[n]),
    datos: () => D,
    // Con las capas ya comprimidas, para juzgar lo mismo que verá el editor.
    async prueba() {
      const L = {}; for (const n of this.capas) L[n] = await createImageBitmap(await C[n].convertToBlob({ type: 'image/webp', quality: Q[n] }));
      const [w, h] = D.size, juegos = [['#141414', '#f3ead8'], ['#d9c7a6', '#274436'], ['#1c2a4a', '#f2f0ea'], ['#ffffff', '#b3372c']], c = new OffscreenCanvas(w * 2, h * 2), x = c.getContext('2d');
      x.fillStyle = '#e8e6e2'; x.fillRect(0, 0, c.width, c.height);
      juegos.forEach(([a, b], i) => x.drawImage(compone(L, D, a, b), (i % 2) * w, (i >> 1) * h));
      return url(c, 'image/png');
    },
  };
}

/** Luces de estudio: caja grande arriba a la izquierda y tira de contorno atrás a la derecha. */
export const estudio = (piso) => ({
  piso,
  luces: [
    { en: [-380, 640, 520], mira: [0, 70, 20], ancho: 330, alto: 330, k: 15 },
    { en: [560, 380, -200], mira: [0, 90, 0], ancho: 160, alto: 420, k: 8 },
  ],
});
