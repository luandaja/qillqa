// Arma una escena de vaso: compila el trazador con la forma de la escena, acumula muestras y separa las capas.
// Uso: window.escena = vaso({ glsl, luces, cuadro, camara, zona, malla, grano, prueba })
const GAMA = 2.2;
const leer = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.text(); };
const num = (x) => (Number.isInteger(x) ? `${x}.0` : String(x));
const vec = (a) => `vec3(${a.map(num).join(',')})`;

// Estudio por defecto: principal a la izquierda, tira de contorno atrás a la derecha, cenital y relleno de frente.
const ESTUDIO = [
  { c: [-770, 430, 430], a: [0, 150, 0], ancho: 360, alto: 1100, L: 13 },
  { c: [820, 400, -330], a: [0, 160, 0], ancho: 260, alto: 1000, L: 13 },
  { c: [-60, 1150, -120], a: [0, 200, 0], ancho: 900, alto: 700, L: 5 },
  { c: [500, 900, 1500], a: [0, 160, 0], ancho: 900, alto: 700, L: 2.7 },
];
const resta = (a, b) => a.map((x, i) => x - b[i]), largo = (a) => Math.hypot(...a), por = (a, k) => a.map((x) => x * k);
const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Caja de luz en `c` mirando a `a`, de ancho × alto mm y radiancia L.
function luzGlsl({ c, a, ancho, alto, L }) {
  const n = por(resta(a, c), 1 / largo(resta(a, c)));
  let u = cruz(Math.abs(n[1]) > 0.95 ? [0, 0, -1] : [0, 1, 0], n);
  u = por(u, ancho / 2 / largo(u));
  const v = por(cruz(n, u), alto / ancho);
  return { glsl: `Luz(${vec(c)},${vec(u)},${vec(v)},${num(L)})`, peso: ancho * alto * L / largo(resta(a, c)) ** 2 };
}

export function vaso(E) {
  const capas = ['fondo', 'tinte', 'zona', 'sombra', 'brillo', 'fijo'];
  const [x0, y0, x1, y1] = E.cuadro, [cx, cy, D] = E.camara;
  let W, H, lienzos;
  const proy = ([x, y, z]) => { const t = D / (D - z); return [(cx + (x - cx) * t - x0) / (x1 - x0) * W, (y1 - cy - (y - cy) * t) / (y1 - y0) * H]; };

  function datos() {
    const { ref, centro, radio, uMax, alto, grid: [nx, ny] } = E.malla, v = alto / 2 / ref, points = [];
    for (let j = 0; j < ny; j++) {
      const y = centro - (-v + 2 * v * j / (ny - 1)) * ref, r = radio(y), dr = (radio(y + 1) - radio(y - 1)) / 2;
      // ángulo del contorno: normal · (cámara − punto) = 0; lo que pasa detrás se queda en el borde
      const borde = Math.acos(Math.min(1, Math.max(-1, (r + dr * (cy - y)) / D)));
      for (let i = 0; i < nx; i++) {
        const a = Math.max(-borde, Math.min(borde, (-uMax + 2 * uMax * i / (nx - 1)) * ref / r));
        points.push(...proy([r * Math.sin(a), y, r * Math.cos(a)]).map((n) => Math.round(n * 10) / 10));
      }
    }
    const k = (n) => Math.round(n * 1e4) / 1e4;
    return { size: [W, H], domain: [-uMax, -k(v), uMax, k(v)], grid: [nx, ny], ref, points };
  }

  async function trazar(muestras) {
    const base = new URL('.', import.meta.url);
    const luces = (E.luces ?? ESTUDIO).map(luzGlsl), suma = luces.reduce((s, l) => s + l.peso, 0);
    const src = (await leer(new URL('vaso-trazador.glsl', base)))
      .replace('//ESCENA', () => `const float GRANO = ${num(E.grano ?? 0.036)}, RUGOSO = ${num(E.rugoso ?? 0.13)};\n` + E.glsl)
      .replace('//LUCES', () => `const int NLUZ = ${luces.length};\nconst Luz LUCES[NLUZ] = Luz[NLUZ](${luces.map((l) => l.glsl).join(',')});\nconst float PESO[NLUZ] = float[NLUZ](${luces.map((l) => num(l.peso / suma)).join(',')});`);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const gl = c.getContext('webgl2', { powerPreference: 'high-performance', antialias: false });
    if (!gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('EXT_float_blend')) throw new Error('sin texturas flotantes');
    const pr = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, 'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0,1);}'], [gl.FRAGMENT_SHADER, src]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, `#version 300 es\nprecision highp float;precision highp int;\n${s}`); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(pr, sh);
    }
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
    for (let i = 0; i < 3; i++) {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, W, H);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
    }
    gl.drawBuffers([0, 1, 2].map((i) => gl.COLOR_ATTACHMENT0 + i));
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.enable(gl.SCISSOR_TEST);
    const U = (n) => gl.getUniformLocation(pr, n);
    gl.uniform2f(U('uTam'), W, H); gl.uniform4f(U('uCuadro'), ...E.cuadro); gl.uniform3f(U('uCam'), ...E.camara); gl.uniform2f(U('uZona'), ...E.zona);
    const uM = U('uMuestra'), franjas = 4, px = new Float32Array(4);
    for (let m = 0; m < muestras; m++) { // por franjas, para no acaparar la GPU
      gl.uniform1ui(uM, m);
      for (let f = 0; f < franjas; f++) { const a = Math.floor(H * f / franjas); gl.scissor(0, a, W, Math.floor(H * (f + 1) / franjas) - a); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (m % 4 === 3) { gl.readBuffer(gl.COLOR_ATTACHMENT0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px); }
    }
    const out = [0, 1, 2].map((i) => {
      const a = new Float32Array(W * H * 4), b = new Float32Array(W * H * 4); gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(0, 0, W, H, gl.RGBA, gl.FLOAT, a);
      for (let y = 0; y < H; y++) b.set(a.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
      for (let k = 0; k < b.length; k++) b[k] /= muestras;
      return b;
    });
    if (gl.getError()) throw new Error('WebGL');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return out;
  }

  // Extiende un valor hacia afuera de su cobertura (pirámide), para que los bordes no arrastren negro.
  function rellenar(val, cob, n) {
    const niveles = [{ w: W, h: H, v: Float32Array.from(val), c: Float32Array.from(cob) }];
    while (Math.min(niveles.at(-1).w, niveles.at(-1).h) > 2) {
      const a = niveles.at(-1), w = (a.w + 1) >> 1, h = (a.h + 1) >> 1, v = new Float32Array(w * h * n), c = new Float32Array(w * h);
      for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) { const i = y * a.w + x, j = (y >> 1) * w + (x >> 1); c[j] += a.c[i]; for (let k = 0; k < n; k++) v[j * n + k] += a.v[i * n + k]; }
      for (let j = 0; j < c.length; j++) if (c[j] > 1) { for (let k = 0; k < n; k++) v[j * n + k] /= c[j]; c[j] = 1; }
      niveles.push({ w, h, v, c });
    }
    for (let l = niveles.length - 1; l >= 0; l--) {
      const a = niveles[l], s = niveles[l + 1], r = new Float32Array(a.w * a.h * n);
      for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
        const i = y * a.w + x, c = a.c[i], q = Math.max(0, 1 - c);
        for (let k = 0; k < n; k++) {
          let f = 0;
          if (s && q > 0) { // bilineal del nivel de arriba
            const fx = Math.min(s.w - 1, Math.max(0, x / 2 - 0.25)), fy = Math.min(s.h - 1, Math.max(0, y / 2 - 0.25)), ix = Math.floor(fx), iy = Math.floor(fy), jx = Math.min(ix + 1, s.w - 1), jy = Math.min(iy + 1, s.h - 1), tx = fx - ix, ty = fy - iy;
            f = (s.r[(iy * s.w + ix) * n + k] * (1 - tx) + s.r[(iy * s.w + jx) * n + k] * tx) * (1 - ty) + (s.r[(jy * s.w + ix) * n + k] * (1 - tx) + s.r[(jy * s.w + jx) * n + k] * tx) * ty;
          }
          r[i * n + k] = l === 0 && c > 0.02 ? a.v[i * n + k] / c : a.v[i * n + k] + f * q;
        }
      }
      a.r = r;
    }
    return niveles[0].r;
  }
  const paso = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hombro = (x) => (x < 0.7 ? x : 0.7 + 0.3 * (1 - Math.exp(-(x - 0.7) / 0.3)));   // las altas luces no se queman de golpe
  const cod = (x) => 255 * Math.max(0, x) ** (1 / GAMA);

  function separar([a, b, c]) {
    const N = W * H, toma = (f, n = 1) => { const r = new Float32Array(N * n); for (let i = 0; i < N; i++) f(i, r); return r; };
    const cT = toma((i, r) => { r[i] = a[i * 4 + 2]; }), cF = toma((i, r) => { r[i] = b[i * 4 + 3]; }), cP = toma((i, r) => { r[i] = c[i * 4 + 2]; });
    const dif = rellenar(toma((i, r) => { r[i] = a[i * 4]; }), cT, 1), esp = rellenar(toma((i, r) => { r[i] = a[i * 4 + 1]; }), cT, 1);
    const fij = rellenar(toma((i, r) => { for (let k = 0; k < 3; k++) r[i * 3 + k] = b[i * 4 + k]; }, 3), cF, 3);
    const som = rellenar(toma((i, r) => { r[i] = cP[i] * Math.max(0, 1 - c[i * 4] / Math.max(1e-6, c[i * 4 + 1])); }), cP, 1);
    // exposición: lo más claro de la zona imprimible queda apenas por debajo del blanco
    const z = []; for (let i = 0; i < N; i += 7) if (a[i * 4 + 3] > 0.99) z.push(dif[i]);
    z.sort((p, q) => p - q);
    const ex = 1 / z[Math.floor(z.length * 0.985)];
    console.log('exposición', ex.toFixed(3), 'sombra mínima', (z[Math.floor(z.length * 0.02)] * ex).toFixed(3));
    const azar = (() => { let s = 1; return () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5); })();   // tramado contra las bandas
    const hacer = (f) => { const l = new OffscreenCanvas(W, H), g = l.getContext('2d'), im = g.createImageData(W, H); for (let i = 0; i < N; i++) f(i, im.data, i * 4); g.putImageData(im, 0, 0); return l; };
    const gris = (d, j, v) => { d[j] = d[j + 1] = d[j + 2] = v + azar(); d[j + 3] = 255; };
    const bajo = (cob, i) => 255 * Math.min(1, cob / Math.max(1e-3, 1 - cF[i]));   // cobertura descontando lo fijo que va encima
    lienzos = {
      fondo: hacer((i, d, j) => { // sombra en el piso: se apaga con la distancia al vaso, antes de llegar al marco
        const X = x0 + (i % W + 0.5) / W * (x1 - x0), Y = y1 - (Math.floor(i / W) + 0.5) / H * (y1 - y0), t = cy / (cy - Y);
        const X3 = cx + (X - cx) * t, Z3 = D - D * t, q = Math.hypot(X3 / (-x0 + (x1 + x0) * paso(-60, 60, X3) - 4), Z3 / (Z3 > 0 ? -D * y0 / (cy - y0) - 4 : 160));
        const v = Y < cy * 0.6 ? 1 - paso(0.34, 1, q) : 0;
        const s = Math.min(1, Math.max(0, som[i] - 0.01) * (E.sombraPiso ?? 1) * v ** 1.3) * Math.min(1, cP[i] + cT[i] + cF[i]);
        d[j] = 26; d[j + 1] = 24; d[j + 2] = 28; d[j + 3] = cT[i] > 0.999 ? 0 : 255 * s; }),
      tinte: hacer((i, d, j) => { d[j] = d[j + 1] = d[j + 2] = 255; d[j + 3] = cF[i] > 0.995 ? 0 : bajo(cT[i], i); }),
      zona: hacer((i, d, j) => { d[j] = d[j + 1] = d[j + 2] = 255; d[j + 3] = cF[i] > 0.995 ? 0 : bajo(a[i * 4 + 3], i); }),
      sombra: hacer((i, d, j) => gris(d, j, cod(hombro(dif[i] * ex) / hombro(1) ))),
      brillo: hacer((i, d, j) => gris(d, j, cod(hombro(Math.max(0, esp[i] * ex - 0.007) * (E.brillo ?? 2.7))))),
      fijo: hacer((i, d, j) => { for (let k = 0; k < 3; k++) d[j + k] = cod(hombro(fij[i * 3 + k] * ex)) + azar(); d[j + 3] = 255 * cF[i]; }),
    };
  }

  // ---------- prueba: compone en el orden del README ----------
  function grafico() { // vinilo de dos tintas
    const [w, h] = E.prueba.mm, k = 8, l = new OffscreenCanvas(w * k, h * k), g = l.getContext('2d'); g.scale(k, k); g.translate(w / 2, h / 2);
    const s = Math.min(w / 76, h / 110); g.scale(s, s); g.lineCap = g.lineJoin = 'round';
    return (t1, t2) => {
      g.clearRect(-99, -99, 198, 198); g.strokeStyle = g.fillStyle = t1; g.lineWidth = 2.6;
      g.beginPath(); g.roundRect(-36.5, -53.5, 73, 107, 36); g.stroke();
      for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * Math.PI / 6); g.beginPath(); g.ellipse(0, -18, 4.6, 10, 0, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = g.strokeStyle = t2; g.beginPath(); g.arc(0, 0, 6.5, 0, 7); g.fill();
      for (const q of [-1, 1]) { g.lineWidth = 2; g.beginPath(); g.moveTo(0, q * 33); g.bezierCurveTo(8, q * 40, 16, q * 33, 21, q * 37); g.moveTo(0, q * 33); g.bezierCurveTo(-8, q * 40, -16, q * 33, -21, q * 37); g.stroke(); g.beginPath(); g.arc(0, q * 43, 2.6, 0, 7); g.fill(); }
      return l;
    };
  }
  function deformar(g, img, m) { // triángulos afines sobre la malla
    const { domain: [u0, v0, u1, v1], grid: [nx, ny], points: P, ref } = m, [w, h] = E.prueba.mm, cy0 = E.prueba.dv ?? 0;
    const N = 4, en = (u, v) => { const fi = (u - u0) / (u1 - u0) * (nx - 1), fj = (v - v0) / (v1 - v0) * (ny - 1), i = Math.min(nx - 2, Math.floor(fi)), j = Math.min(ny - 2, Math.floor(fj)), a = fi - i, b = fj - j, q = (i, j, k) => P[(j * nx + i) * 2 + k];
      return [0, 1].map((k) => (q(i, j, k) * (1 - a) + q(i + 1, j, k) * a) * (1 - b) + (q(i, j + 1, k) * (1 - a) + q(i + 1, j + 1, k) * a) * b); };
    const nu = 16 * N, nv = 8 * N;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const s = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].map(([a, b]) => [a / nu, b / nv]), d = s.map(([a, b]) => en((a - 0.5) * w / ref, (b - 0.5) * h / ref + cy0));
      const [A, B, C, F] = d, iw = img.width / nu, ih = img.height / nv;
      g.save(); g.beginPath(); const e = 0.4; g.moveTo(A[0] - e, A[1] - e); g.lineTo(B[0] + e, B[1] - e); g.lineTo(F[0] + e, F[1] + e); g.lineTo(C[0] - e, C[1] + e); g.clip();
      g.transform((B[0] - A[0]) / iw, (B[1] - A[1]) / iw, (C[0] - A[0]) / ih, (C[1] - A[1]) / ih, A[0], A[1]);
      g.drawImage(img, -i * iw, -j * ih); g.restore();
    }
  }
  function componer(color, tintas) {
    const nuevo = () => { const l = new OffscreenCanvas(W, H); return [l, l.getContext('2d')]; };
    const [l, g] = nuevo(), [gr, q] = nuevo(), [di, f] = nuevo();
    g.drawImage(lienzos.fondo, 0, 0);
    q.fillStyle = color; q.fillRect(0, 0, W, H);
    if (tintas) { deformar(f, grafico()(...tintas), datos()); f.globalCompositeOperation = 'destination-in'; f.drawImage(lienzos.zona, 0, 0); q.drawImage(di, 0, 0); }
    q.globalCompositeOperation = 'multiply'; q.drawImage(lienzos.sombra, 0, 0);
    q.globalCompositeOperation = 'screen'; q.drawImage(lienzos.brillo, 0, 0);
    q.globalCompositeOperation = 'destination-in'; q.drawImage(lienzos.tinte, 0, 0);
    g.drawImage(gr, 0, 0); g.drawImage(lienzos.fijo, 0, 0);
    return l;
  }
  const url = async (l, tipo, q) => { const b = await l.convertToBlob({ type: tipo, quality: q }); return new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); };

  return {
    capas,
    async preparar({ ancho, muestras }) { // `ancho` = lado mayor
      const k = ancho / Math.max(x1 - x0, y1 - y0); W = Math.round((x1 - x0) * k); H = Math.round((y1 - y0) * k);
      separar(await trazar(muestras));
    },
    capa: (n) => url(lienzos[n], 'image/webp', { sombra: 0.96, brillo: 0.96, fijo: 0.95 }[n] ?? 0.9),
    datos,
    async prueba() { // con las capas ya comprimidas, como las verá el editor
      for (const n of capas) { const b = await createImageBitmap(await (await fetch(await this.capa(n))).blob()); lienzos[n].getContext('2d').clearRect(0, 0, W, H); lienzos[n].getContext('2d').drawImage(b, 0, 0); }
      const v = E.prueba.versiones ?? [['#efe4cf', ['#8d3b2b', '#c98a2e']], ['#1b1b1d', ['#f2ede2', '#d8a94a']], ['#a9d8c6', ['#24564a', '#f5f0e4']], ['#f0bcc4', ['#8e2f4c', '#fff6ee']]];
      const l = new OffscreenCanvas(W * v.length, H), g = l.getContext('2d'), f = g.createLinearGradient(0, 0, 0, H);
      f.addColorStop(0, '#eceae6'); f.addColorStop(1, '#f6f4f1'); g.fillStyle = f; g.fillRect(0, 0, l.width, H);
      v.forEach(([c, t], i) => g.drawImage(componer(c, t), i * W, 0));
      return url(l, 'image/png');
    },
  };
}
