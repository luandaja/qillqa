// Motor común de las escenas de auto: piel como campo de alturas, trazador acumulativo, capas, mallas y prueba.
const V = `#version 300 es
void main() { gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2. - 1., 0., 1.); }`;
const CAB = '#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D;\n';
const texto = async (u) => (await fetch(new URL(u, import.meta.url))).text();

function programa(gl, v, f) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
    const h = gl.createShader(t);
    gl.shaderSource(h, s); gl.compileShader(h);
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
    gl.attachShader(p, h);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  return p;
}

export function autoEscena(cfg) {
  const { geo, ref, camara, encuadre, marco, parachoques, luneta, expo = .79, hilo = 27 } = cfg;
  const res = { }, MM = .6, CAMPO = [-1000, 0, 2000, cfg.altoCampo ?? 1700];
  let W, H, esc, zL, zP, NX, NY;

  // Proyección de un punto del auto a píxeles (la cámara mira a lo largo de -z, sin girar).
  const aPx = (x, y, z) => {
    const k = camara[2] / (camara[2] - z);
    return [(camara[0] + (x - camara[0]) * k - encuadre[0]) / esc, (encuadre[3] - (camara[1] + (y - camara[1]) * k)) / esc];
  };
  // Largo sobre la superficie entre dos puntos, en mm.
  const arco = (arr, x0, y0, x1, y1) => { let l = 0; const n = 800, h = Math.hypot(x1 - x0, y1 - y0) / n; for (let i = 0; i < n; i++) l += Math.hypot(h, lee(arr, x0 + (x1 - x0) * (i + 1) / n, y0 + (y1 - y0) * (i + 1) / n) - lee(arr, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)); return l; };
  const lee = (arr, x, y) => {
    const fx = Math.min(Math.max((x - CAMPO[0]) / MM - .5, 0), NX - 2), fy = Math.min(Math.max((y - CAMPO[1]) / MM - .5, 0), NY - 2);
    const i = fx | 0, j = fy | 0, a = fx - i, b = fy - j, o = j * NX + i;
    return (arr[o] * (1 - a) + arr[o + 1] * a) * (1 - b) + (arr[o + NX] * (1 - a) + arr[o + NX + 1] * a) * b;
  };
  // Malla medida sobre la superficie: sube por el centro y luego se abre a los lados, siempre en mm de arco.
  const malla = (arr, y0, unidad, domain, grid) => {
    const [u0, v0, u1, v1] = domain, [nx, ny] = grid, points = [];
    for (let j = 0; j < ny; j++) {
      const v = -(v0 + (v1 - v0) * j / (ny - 1)) * unidad, s = Math.sign(v), paso = .5;
      let y = y0, l = 0;
      while (l < Math.abs(v)) { l += Math.hypot(paso, lee(arr, 0, y + s * paso) - lee(arr, 0, y)); y += s * paso; }
      y -= s * (l - Math.abs(v)) * .5;
      const lado = (u) => { let x = 0, m = 0; while (m < u) { const d = Math.min(Math.abs(lee(arr, x + 1, y) - lee(arr, x, y)), 3); m += Math.hypot(1, d); x++; } return x - (m - u); };
      for (let i = 0; i < nx; i++) {
        const u = (u0 + (u1 - u0) * i / (nx - 1)) * unidad, x = Math.sign(u) * lado(Math.abs(u));
        points.push(...aPx(x, y, lee(arr, x, y)).map((n) => Math.round(n * 100) / 100));
      }
    }
    return { domain, grid, points };
  };

  const srgb = (c) => (c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055);
  const tono = (c) => { c *= expo; return srgb(c < .7 ? c : .7 + .3 * (1 - Math.exp(-(c - .7) / .3))); };
  const lienzo = (f, calidad) => {
    const c = new OffscreenCanvas(W, H), x = c.getContext('2d'), d = x.createImageData(W, H);
    for (let i = 0; i < W * H; i++) f(i, d.data, i * 4);
    x.putImageData(d, 0, 0);
    c.calidad = calidad;
    return c;
  };
  const url = async (c, tipo, q) => {
    const b = await c.convertToBlob({ type: tipo, quality: q });
    return new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
  };

  const capas = ['fondo', 'fondo-polarizado', 'tinte', 'zona', 'sombra', 'brillo', 'fijo'];

  async function preparar({ ancho, muestras }) {
    W = ancho; esc = (encuadre[2] - encuadre[0]) / W; H = Math.round((encuadre[3] - encuadre[1]) / esc);
    const [base, pasoGeo, trazo, auto] = await Promise.all(['auto-base.glsl', 'auto-geo.glsl', 'auto-trazo.glsl', geo].map(texto));
    const gl = new OffscreenCanvas(8, 8).getContext('webgl2', { powerPreference: 'high-performance' });
    for (const e of ['EXT_color_buffer_float', 'EXT_float_blend', 'OES_texture_float_linear']) if (!gl.getExtension(e)) throw new Error(`falta ${e}`);
    const defs = `#define MARCO ${marco.toFixed(1)}\n#define PASO_HILO ${hilo.toFixed(1)}\n`;
    const P1 = programa(gl, V, CAB + defs + base + auto + pasoGeo), P2 = programa(gl, V, CAB + defs + base + auto + trazo);
    const tex = (w, h, fi, f, filtro) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, fi, w, h);
      for (const k of ['MIN', 'MAG']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_${k}_FILTER`], filtro);
      for (const k of ['S', 'T']) gl.texParameteri(gl.TEXTURE_2D, gl[`TEXTURE_WRAP_${k}`], gl.CLAMP_TO_EDGE);
      return t;
    };
    const fbo = (ts) => {
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      ts.forEach((t, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0));
      gl.drawBuffers(ts.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
      const s = gl.checkFramebufferStatus(gl.FRAMEBUFFER); if (s !== gl.FRAMEBUFFER_COMPLETE) throw new Error(`fbo ${s}`);
      return f;
    };
    const u = (p, n) => gl.getUniformLocation(p, n);
    const usa = (p, lista) => lista.forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u(p, n), i); });

    NX = Math.round(CAMPO[2] / MM); NY = Math.round(CAMPO[3] / MM);
    const tZ = tex(NX, NY, gl.R32F, 0, gl.LINEAR), tI = tex(NX, NY, gl.RGBA16F, 0, gl.NEAREST), tN = tex(NX, NY, gl.RGBA32F, 0, gl.LINEAR);
    gl.useProgram(P1); gl.uniform4f(u(P1, 'uCampo'), CAMPO[0], CAMPO[1], MM, 0); gl.viewport(0, 0, NX, NY);
    const nada = tex(1, 1, gl.R32F, 0, gl.NEAREST);
    // superficies lisas para las mallas
    const a = tex(NX, NY, gl.R32F, 0, gl.NEAREST), b = tex(NX, NY, gl.R32F, 0, gl.NEAREST);
    usa(P1, [['uZ', nada], ['uId', nada]]);
    fbo([a, b]); gl.uniform1i(u(P1, 'uModo'), 2); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const lectura = (i) => { const c = new Float32Array(NX * NY * 4); gl.readBuffer(gl.COLOR_ATTACHMENT0 + i); gl.readPixels(0, 0, NX, NY, gl.RGBA, gl.FLOAT, c); return Float32Array.from({ length: NX * NY }, (_, k) => c[k * 4]); };
    zL = lectura(0); zP = lectura(1); gl.deleteTexture(a); gl.deleteTexture(b);
    usa(P1, [['uZ', nada], ['uId', nada]]);
    fbo([tZ, tI]); gl.uniform1i(u(P1, 'uModo'), 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    fbo([tN]); gl.uniform1i(u(P1, 'uModo'), 1); usa(P1, [['uZ', tZ], ['uId', tI]]); gl.drawArrays(gl.TRIANGLES, 0, 3);

    const ac = Array.from({ length: 5 }, () => tex(W, H, gl.RGBA32F, 0, gl.NEAREST));
    fbo(ac); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(P2);
    usa(P2, [['uZ', tZ], ['uId', tI], ['uN', tN]]);
    gl.uniform4f(u(P2, 'uCampo'), CAMPO[0], CAMPO[1], MM, 0); gl.uniform3f(u(P2, 'uCam'), ...camara);
    gl.uniform4f(u(P2, 'uVista'), encuadre[0], encuadre[1], esc, 0);
    const uc = u(P2, 'uCuadro'), toque = new Float32Array(4);
    for (let i = 0; i < muestras; i++) {
      gl.uniform1ui(uc, i + 1); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (i % 4 === 3) { gl.readBuffer(gl.COLOR_ATTACHMENT0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, toque); await new Promise((ok) => setTimeout(ok)); }
    }
    const A = ac.map((_, k) => {
      const d = new Float32Array(W * H * 4), v = new Float32Array(W * H * 4);
      gl.readBuffer(gl.COLOR_ATTACHMENT0 + k); gl.readPixels(0, 0, W, H, gl.RGBA, gl.FLOAT, d);
      for (let y = 0; y < H; y++) v.set(d.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
      return v;
    });
    const err = gl.getError(); if (err) throw new Error(`gl ${err}`);
    arma(A, muestras);
  }

  // De cuentas por clase a capas: cada una guarda solo lo suyo, así los bordes calzan al componer.
  function arma([a0, a1, a2, a3, a4], N) {
    const val = (d, o, c) => { for (let k = 0; k < 3; k++) d[o + k] = Math.max(0, Math.min(255, c[k] * 255 + Math.random() - .5 + .5)); };
    const fondo = (src) => lienzo((i, d, o) => {
      const j = i * 4, nf = a2[j + 3], fuera = a4[j + 3], resto = nf + fuera, som = a3[j + 3];
      if (!resto) { d[o + 3] = a0[j + 2] || a1[j + 3] ? 255 : 0; d[o] = d[o + 1] = d[o + 2] = 10; return; }
      const al = (nf + som) / resto; if (al <= 0) return;
      val(d, o, [0, 1, 2].map((k) => tono(src[j + k] / Math.max(nf, 1)) * nf / (nf + som)));
      d[o + 3] = Math.round(al * 255);
    }, .86);
    const mascara = (f) => lienzo((i, d, o) => { d[o] = d[o + 1] = d[o + 2] = 255; d[o + 3] = Math.round(f(i * 4) * 255); }, .9);
    res.fondo = fondo(a2); res['fondo-polarizado'] = fondo(a3);
    res.tinte = mascara((j) => { const r = N - a1[j + 3]; return r > 0 ? a0[j + 2] / r : a0[j + 2] ? 1 : 0; });
    res.zona = mascara((j) => { const r = N - a1[j + 3]; return r > 0 ? Math.min(1, a0[j + 3] / r) : 0; });
    // S y B se rellenan donde no hay muestras para que la compresión no ensucie el borde
    res.sombra = lienzo((i, d, o) => { const j = i * 4, n = a0[j + 1], s = n ? .95 * tono(a0[j] / n) : .75; val(d, o, [s, s, s]); d[o + 3] = 255; }, .88);
    res.brillo = lienzo((i, d, o) => { const j = i * 4, n = a0[j + 1]; val(d, o, n ? [0, 1, 2].map((k) => { const b = a1[j + k] / n; return tono(b * b / (b + .014)); }) : [0, 0, 0]); d[o + 3] = 255; }, .86);
    res.fijo = lienzo((i, d, o) => { const j = i * 4, n = a1[j + 3]; if (!n) return; val(d, o, [0, 1, 2].map((k) => tono(a4[j + k] / n))); d[o + 3] = Math.round(n / N * 255); }, .88);
  }

  const datos = () => {
    const uL = Math.round(arco(zL, -luneta.semi, luneta.y0, luneta.semi, luneta.y0)), alto = Math.round(arco(zL, 0, luneta.y0, 0, luneta.y1));
    const r4 = (n) => Math.round(n * 1e4) / 1e4, m = malla(zL, luneta.y0, uL, [-.53, r4(-(alto + 14) / uL), .53, r4(30 / uL)], [24, 12]);
    const pb = malla(zP, parachoques.y0, ref, parachoques.domain, [24, 12]);
    return { size: [W, H], ...m, mallas: { parachoques: pb }, ref: { luneta: uL, auto: ref }, zonas: { luneta: { alto }, parachoques: parachoques.zona } };
  };

  // Deforma un dibujo (en mm, con su origen) sobre una malla.
  function deforma(dib, { domain: [u0, v0, u1, v1], grid: [nx, ny], points }) {
    const c = new OffscreenCanvas(W, H), gl = c.getContext('webgl2', { premultipliedAlpha: true, antialias: true });
    const p = programa(gl, `#version 300 es
in vec4 a; out vec2 t; uniform vec2 s; void main() { t = a.zw; gl_Position = vec4(a.xy / s * vec2(2, -2) + vec2(-1, 1), 0, 1); }`, `#version 300 es
precision highp float; in vec2 t; out vec4 o; uniform sampler2D d; void main() { o = texture(d, t); }`);
    const vs = [];
    const v = (i, j) => vs.push(points[(j * nx + i) * 2], points[(j * nx + i) * 2 + 1], i / (nx - 1), j / (ny - 1));
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { v(i, j); v(i + 1, j); v(i, j + 1); v(i + 1, j); v(i + 1, j + 1); v(i, j + 1); }
    gl.useProgram(p); gl.viewport(0, 0, W, H);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vs), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(p, 's'), W, H);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dib); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.drawArrays(gl.TRIANGLES, 0, vs.length / 4);
    return c;
  }
  const hoja = ([u0, v0, u1, v1], unidad, pinta) => {       // lienzo de la malla con el eje en mm
    const k = 2.4, c = new OffscreenCanvas((u1 - u0) * unidad * k, (v1 - v0) * unidad * k), x = c.getContext('2d');
    x.scale(k, k); x.translate(-u0 * unidad, -v0 * unidad); pinta(x); return c;
  };
  const flor = (x, r, col) => { x.fillStyle = col; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.ellipse(0, -r * .58, r * .25, r * .42, 0, 0, 7); x.fill(); x.restore(); } x.fillStyle = '#e8b23a'; x.beginPath(); x.arc(0, 0, r * .2, 0, 7); x.fill(); };

  async function prueba() {
    const d = datos();
    const enVidrio = deforma(hoja(d.domain, d.ref.luneta, (x) => {
      const yb = -d.zonas.luneta.alto + 34;
      x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '800 92px "Avenir Next", sans-serif';
      x.fillText('FAMILIA VIAJERA', 0, yb + 70, 580); x.fillRect(-290, yb + 88, 580, 5);
      x.translate(d.ref.luneta / 2 - 110, -95); x.beginPath(); x.arc(0, 0, 75, 0, 7); x.fill(); flor(x, 66, '#d6496b');
    }), d);
    const enPara = deforma(hoja(d.mallas.parachoques.domain, d.ref.auto, (x) => {
      x.fillStyle = '#f7c948'; x.beginPath(); x.roundRect(-150, -45, 300, 90, 12); x.fill();
      x.fillStyle = '#20304f'; x.textAlign = 'center'; x.font = '800 44px "Avenir Next", sans-serif'; x.fillText('BEBÉ A BORDO', 0, 16, 268);
    }), d.mallas.parachoques);
    const compone = (color, variante) => {
      const out = new OffscreenCanvas(W, H), o = out.getContext('2d'), g = new OffscreenCanvas(W, H), x = g.getContext('2d');
      const gr = o.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#e9ecef'); gr.addColorStop(.8, '#dfe2e4'); gr.addColorStop(1, '#d2d4d5');
      o.fillStyle = gr; o.fillRect(0, 0, W, H); o.drawImage(res[variante], 0, 0);
      x.drawImage(res.tinte, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, W, H);
      const dis = new OffscreenCanvas(W, H), y = dis.getContext('2d');
      y.drawImage(enVidrio, 0, 0); y.drawImage(enPara, 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(res.zona, 0, 0);
      x.globalCompositeOperation = 'source-over'; x.drawImage(dis, 0, 0);
      const al = new OffscreenCanvas(W, H); al.getContext('2d').drawImage(g, 0, 0);
      x.globalCompositeOperation = 'multiply'; x.drawImage(res.sombra, 0, 0);
      x.globalCompositeOperation = 'screen'; x.drawImage(res.brillo, 0, 0);
      x.globalCompositeOperation = 'destination-in'; x.drawImage(al, 0, 0);
      o.drawImage(g, 0, 0); o.drawImage(res.fijo, 0, 0);
      return out;
    };
    const lista = window.autoPrueba ?? [['#f4f4f2', 'fondo'], ['#7d1018', 'fondo-polarizado'], ['#b9bdc2', 'fondo-polarizado'], ['#131416', 'fondo']];
    const c = new OffscreenCanvas(W * 2, H * Math.ceil(lista.length / 2)), x = c.getContext('2d');
    lista.forEach(([col, v], i) => x.drawImage(compone(col, v), (i % 2) * W, (i >> 1) * H));
    return url(c, 'image/png');
  }
  return { capas, preparar, datos, prueba, capa: (n) => url(res[n], 'image/webp', res[n].calidad) };
}
