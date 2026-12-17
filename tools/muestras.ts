// Las fotos de muestra de los huecos: fuera de foco, a contraluz y con grano, ya lavadas casi a gris. Se entiende «aquí va una foto»
// sin poner la cara de nadie. Se dibujan aquí y quedan en public/botones/muestras; una nueva va en FOTOS (o RECORTES, sin fondo) y
// su nombre en MUESTRAS (src/lib/botones/muestras.ts).
//   npx tsx tools/muestras.ts [nombre ...]
import { createCanvas, Path2D } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Nodo } from '../src/lib/proyectos/plantillas/lugares/_dibujo';
import { curva } from '../src/lib/proyectos/plantillas/lugares/_retablo';
const N = 1000; type X = any;
const rnd = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const capa = () => { const c = createCanvas(N, N); return [c, c.getContext('2d') as X] as const; };
const grad = (x: X, st: [number, string][]) => { const g = x.createLinearGradient(0, 0, 0, N); st.forEach(([t, c]) => g.addColorStop(t, c)); return g; };
const halo = (x: X, a: number, b: number, r: number, c: string, al = 'ff') => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, c + al); g.addColorStop(0.35, c + '66'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); };
const turbia = (dst: X, src: any, px: number, op = 'source-over', a = 1) => { dst.save(); dst.filter = `blur(${px}px)`; dst.globalCompositeOperation = op; dst.globalAlpha = a; dst.drawImage(src, 0, 0); dst.restore(); };
const hx = (v: number) => Math.round(Math.min(255, v)).toString(16).padStart(2, '0');
/** Luces fuera de foco: discos parejos con el canto más claro, como los deja un lente abierto. */
const bokeh = (x: X, s: number, n: number, tonos: string[], y0: number, y1: number, r0: number, r1: number, al = 0.5) => { const r = rnd(s); x.save(); x.globalCompositeOperation = 'screen'; for (let i = 0; i < n; i++) { const a = r() * N, b = y0 + r() * (y1 - y0), R = r0 + r() * r() * (r1 - r0), t = tonos[Math.floor(r() * tonos.length)], g = x.createRadialGradient(a, b, 0, a, b, R), k = al * (0.45 + r() * 0.55); g.addColorStop(0, t + hx(k * 150)); g.addColorStop(0.82, t + hx(k * 190)); g.addColorStop(0.95, t + hx(k * 255)); g.addColorStop(1, t + '00'); x.fillStyle = g; x.beginPath(); x.arc(a, b, R, 0, 7); x.fill(); } x.restore(); };
type P = { x: number; y: number; k: number; pelo: string; ropa: string; piel: string; tipo: 'corto' | 'largo' | 'trenzas' | 'chullo' | 'sombrero'; g?: number; lado?: number };
/** Persona de espaldas o de tres cuartos, sin rasgos. `y` = centro de la cabeza. */
function persona(x: X, p: P) {
  x.save(); x.translate(p.x, p.y); x.scale(p.k, p.k); x.rotate(((p.g ?? 0) * Math.PI) / 180); const el = (a: number, b: number, c: number, d: number, f: string, r = 0) => { x.fillStyle = f; x.beginPath(); x.ellipse(a, b, c, d, r, 0, 7); x.fill(); };
  x.fillStyle = p.ropa; x.beginPath(); x.moveTo(-250, 900); x.bezierCurveTo(-250, 360, -236, 200, -66, 146); x.lineTo(66, 146); x.bezierCurveTo(236, 200, 250, 360, 250, 900); x.fill();
  x.fillStyle = p.piel; x.fillRect(-46, 70, 92, 92); el(0, 10, 84, 108, p.piel); const l = p.lado ?? 0;
  if (p.tipo === 'corto') { el(-l * 20, -22, 92, 94, p.pelo); el(-l * 44, 30, 56, 60, p.pelo); }
  else if (p.tipo === 'largo') { el(-l * 16, -16, 98, 102, p.pelo); x.fillStyle = p.pelo; x.beginPath(); x.moveTo(-98 - l * 12, -20); x.bezierCurveTo(-130, 120, -116, 260, -80, 330); x.lineTo(70, 330); x.bezierCurveTo(104, 250, 110, 120, 84 - l * 26, -20); x.fill(); }
  else if (p.tipo === 'trenzas') { el(-l * 12, -16, 94, 98, p.pelo); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) el(s * (64 + (i % 2) * 5), 84 + i * 34, 23 - i, 23, p.pelo); }
  else if (p.tipo === 'sombrero') { el(-l * 10, 10, 92, 92, p.pelo); el(0, -40, 178, 46, '#2c1a16'); x.fillStyle = '#2c1a16'; x.beginPath(); x.moveTo(-88, -46); x.bezierCurveTo(-92, -170, 92, -170, 88, -46); x.fill(); }
  else { x.fillStyle = '#b8372c'; x.beginPath(); x.moveTo(-100, 10); x.bezierCurveTo(-116, -140, -40, -150, 0, -176); x.bezierCurveTo(40, -150, 116, -140, 100, 10); x.lineTo(96, 96); x.lineTo(52, 26); x.lineTo(-52, 26); x.lineTo(-96, 96); x.fill(); for (let i = 0; i < 9; i++) el(-84 + i * 21, -18, 8, 12, i % 2 ? '#f3d27a' : '#2f7f86'); el(0, -180, 26, 24, '#f3d27a'); }
  x.restore();
}
/** Junta fondo y gente: foco corto, borde de luz por donde entra el sol, velo, viñeta y grano. */
function revela(fondo: (x: X) => void, gente: (x: X) => void, o: { foco?: number; luz: string; desde: [number, number]; oscuro?: number; s?: number }) {
  const [c, x] = capa(), [f, fx] = capa(), [g, gx] = capa(); fondo(fx); x.drawImage(f, 0, 0); turbia(x, f, 16); gente(gx);
  gx.save(); gx.globalCompositeOperation = 'source-atop'; const L = gx.createRadialGradient(o.desde[0], o.desde[1], 80, o.desde[0], o.desde[1], 1150); L.addColorStop(0, o.luz + '22'); L.addColorStop(0.4, '#1a0c1033'); L.addColorStop(1, '#12080e' + hx((o.oscuro ?? 0.6) * 255)); gx.fillStyle = L; gx.fillRect(0, 0, N, N); gx.restore();
  const [b, bx] = capa(), dx = (o.desde[0] - 500) / 500, dy = (o.desde[1] - 500) / 500, m = Math.hypot(dx, dy) || 1; bx.drawImage(g, 0, 0); bx.globalCompositeOperation = 'source-in'; bx.fillStyle = o.luz; bx.fillRect(0, 0, N, N); bx.globalCompositeOperation = 'destination-out'; bx.filter = 'blur(10px)'; bx.drawImage(g, (-dx / m) * 13, (-dy / m) * 13); bx.filter = 'none';
  const q = o.foco ?? 9, [cp, cx] = capa(); turbia(x, g, q); turbia(x, b, q * 0.8, 'screen', 0.85); cx.drawImage(c, 0, 0); turbia(x, cp, 46, 'screen', 0.12);
  x.globalCompositeOperation = 'screen'; halo(x, o.desde[0], o.desde[1], 700, o.luz, '40'); x.globalCompositeOperation = 'multiply'; const v = x.createRadialGradient(500, 460, 380, 500, 500, 780); v.addColorStop(0, '#ffffff'); v.addColorStop(1, '#8b7a80'); x.fillStyle = v; x.fillRect(0, 0, N, N); x.globalCompositeOperation = 'source-over';
  const im = x.getImageData(0, 0, N, N), r = rnd(o.s ?? 7), D = im.data; let prev = 0; for (let i = 0; i < D.length; i += 4) { const z = (r() + r() - 1) * 26, w = (z + prev) * 0.62; prev = z; D[i] += w + 3; D[i + 1] += w; D[i + 2] += w - 2; } x.putImageData(im, 0, 0); const [z0, zx] = capa(); zx.imageSmoothingQuality = 'high'; zx.drawImage(c, -35, -35, 1070, 1070); return z0;
}
const PELO = '#1d1012', P1 = '#8a5236', P2 = '#9a5f3f';
const cerros = (x: X, y: number, c: string, s: number, alto = 110) => { const r = rnd(s); x.fillStyle = c; x.beginPath(); x.moveTo(-20, N); for (let i = -20; i <= N + 20; i += 70) x.lineTo(i, y - r() * alto); x.lineTo(N + 20, N); x.fill(); };
const FOTOS: Record<string, () => any> = {
  familia: () => revela((x) => { x.fillStyle = grad(x, [[0, '#2a1218'], [0.6, '#6b2f20'], [1, '#2a1014']]); x.fillRect(0, 0, N, N); halo(x, 520, 330, 520, '#e8924a', 'aa'); bokeh(x, 11, 95, ['#ffcf7a', '#ff9f52', '#ffe9b8', '#e8503a', '#7fc08a'], -20, 760, 16, 62, 0.95); },
    (x) => { persona(x, { x: 655, y: 300, k: 0.92, pelo: PELO, ropa: '#23413c', piel: P1, tipo: 'corto', g: -5, lado: 1 }); persona(x, { x: 300, y: 330, k: 0.88, pelo: PELO, ropa: '#8e2530', piel: P2, tipo: 'largo', g: 6, lado: -1 }); persona(x, { x: 482, y: 520, k: 0.64, pelo: PELO, ropa: '#c28b3c', piel: P2, tipo: 'trenzas', g: -3 }); }, { luz: '#ffc073', desde: [520, 120], oscuro: 0.5, foco: 7 }),
  pareja: () => revela((x) => { x.fillStyle = grad(x, [[0, '#5e7fa0'], [0.3, '#f0b98a'], [0.5, '#ffd9a0'], [1, '#7a4436']]); x.fillRect(0, 0, N, N); halo(x, 250, 430, 420, '#fff2cc'); cerros(x, 560, '#b9766a', 3, 120); cerros(x, 660, '#7c4547', 9, 90); cerros(x, 780, '#4b2a2e', 5, 50); },
    (x) => { persona(x, { x: 590, y: 350, k: 1.02, pelo: PELO, ropa: '#2a3d55', piel: P1, tipo: 'corto', g: -9, lado: 1 }); persona(x, { x: 385, y: 420, k: 0.96, pelo: PELO, ropa: '#c9a887', piel: P2, tipo: 'largo', g: 11, lado: -1 }); }, { luz: '#ffd79a', desde: [220, 380], oscuro: 0.55, foco: 6, s: 21 }),
  bebe: () => revela((x) => { x.fillStyle = grad(x, [[0, '#d9c4a6'], [1, '#a98563']]); x.fillRect(0, 0, N, N); halo(x, 200, 180, 620, '#fff4d8'); bokeh(x, 5, 22, ['#fff6dc', '#ffdf9f'], 0, 420, 22, 70, 0.5); },
    (x) => { persona(x, { x: 500, y: 440, k: 1.7, pelo: PELO, ropa: '#e4d2b2', piel: '#a86c47', tipo: 'chullo', g: -8 }); x.fillStyle = '#c9b48e'; x.beginPath(); x.moveTo(-40, 1000); x.bezierCurveTo(40, 640, 330, 600, 500, 640); x.bezierCurveTo(700, 560, 960, 660, 1040, 1000); x.fill(); x.strokeStyle = '#8e2530'; x.lineWidth = 26; for (const q of [0, 66]) { x.beginPath(); x.moveTo(-40, 1010 + q); x.bezierCurveTo(60, 730 + q, 340, 680 + q, 500, 716 + q); x.bezierCurveTo(700, 640 + q, 930, 740 + q, 1040, 1010 + q); x.stroke(); } }, { luz: '#fff0cf', desde: [160, 120], oscuro: 0.3, foco: 8, s: 33 }),
  perro: () => revela((x) => { x.fillStyle = grad(x, [[0, '#e9c98c'], [0.5, '#b7a659'], [1, '#4d5a2a']]); x.fillRect(0, 0, N, N); halo(x, 760, 160, 520, '#fff0bd'); bokeh(x, 8, 46, ['#fff0b0', '#dfe08a'], 0, 620, 18, 66, 0.5); },
    (x) => { const e = (a: number, b: number, r: number, s: number, f: string, q = 0) => { x.fillStyle = f; x.beginPath(); x.ellipse(a, b, r, s, q, 0, 7); x.fill(); }; const p = (f: string, d: number[][]) => { x.fillStyle = f; x.beginPath(); x.moveTo(d[0][0], d[0][1]); for (const q of d.slice(1)) x.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); x.fill(); };
      // sentado de espaldas, mirando al campo: una oreja parada y la otra caída
      p('#7a4524', [[250, 1010], [240, 780, 330, 640, 400, 540], [440, 480, 590, 480, 620, 540], [700, 640, 770, 800, 760, 1010]]); p('#4e2a18', [[470, 1010], [440, 820, 470, 680, 510, 560], [560, 680, 590, 840, 560, 1010]]);
      p('#4e2a18', [[392, 330], [370, 250, 372, 180, 388, 130], [440, 180, 480, 240, 492, 300]]); p('#4e2a18', [[560, 290], [640, 220, 720, 260, 724, 330], [726, 370, 690, 380, 660, 370], [640, 330, 610, 310, 580, 330]]);
      e(518, 410, 142, 150, '#7a4524'); p('#b98a5c', [[640, 400], [700, 420, 740, 460, 738, 490], [730, 516, 680, 520, 630, 500]]); }, { luz: '#ffe9a8', desde: [800, 120], oscuro: 0.4, foco: 6, s: 41 }),
  amigas: () => revela((x) => { x.fillStyle = grad(x, [[0, '#7fa3ad'], [0.45, '#f3c792'], [1, '#6b4a3c']]); x.fillRect(0, 0, N, N); halo(x, 620, 380, 460, '#fff1cb'); cerros(x, 640, '#8d6457', 13, 130); cerros(x, 760, '#553833', 2, 60); },
    (x) => { persona(x, { x: 245, y: 400, k: 0.82, pelo: PELO, ropa: '#b5822f', piel: P1, tipo: 'largo', g: 5 }); persona(x, { x: 745, y: 395, k: 0.82, pelo: PELO, ropa: '#7d2846', piel: P2, tipo: 'trenzas', g: -6 }); persona(x, { x: 500, y: 350, k: 0.88, pelo: PELO, ropa: '#2b4866', piel: P1, tipo: 'sombrero' }); }, { luz: '#ffdba3', desde: [640, 240], oscuro: 0.55, foco: 6, s: 55 }),
  // una sola persona con sombrero frente al nevado
  viajera: () => revela((x) => { x.fillStyle = grad(x, [[0, '#4f7ea6'], [0.45, '#e9c9a4'], [1, '#6a5340']]); x.fillRect(0, 0, N, N); halo(x, 780, 300, 420, '#fff2cc'); cerros(x, 470, '#e8e4e0', 21, 240); cerros(x, 620, '#8f7f78', 4, 130); cerros(x, 760, '#5c5440', 9, 70); },
    (x) => persona(x, { x: 430, y: 470, k: 0.98, pelo: PELO, ropa: '#9c3b2a', piel: P1, tipo: 'sombrero', g: 3, lado: 1 }), { luz: '#ffe0a8', desde: [780, 300], oscuro: 0.5, s: 13 }),
  // persona grande y criatura chica, la mano en el hombro
  mama: () => revela((x) => { x.fillStyle = grad(x, [[0, '#c9b48c'], [0.6, '#b98a5c'], [1, '#5c3a2c']]); x.fillRect(0, 0, N, N); halo(x, 240, 260, 520, '#fff0c8'); bokeh(x, 15, 30, ['#ffeab0', '#f3c77e'], 0, 600, 20, 64, 0.5); },
    (x) => { persona(x, { x: 600, y: 330, k: 1.12, pelo: PELO, ropa: '#7d2f46', piel: P1, tipo: 'trenzas', g: -6, lado: -1 }); persona(x, { x: 330, y: 560, k: 0.74, pelo: PELO, ropa: '#d9b45a', piel: P2, tipo: 'corto', g: 7, lado: 1 }); }, { luz: '#ffe2ac', desde: [240, 260], oscuro: 0.5, s: 17 }),
  papa: () => revela((x) => { x.fillStyle = grad(x, [[0, '#7c97a0'], [0.5, '#e8bd84'], [1, '#54402f']]); x.fillRect(0, 0, N, N); halo(x, 720, 360, 460, '#fff0c4'); cerros(x, 620, '#8a6a55', 6, 110); cerros(x, 760, '#4c3c30', 12, 70); },
    (x) => { persona(x, { x: 505, y: 235, k: 0.5, pelo: PELO, ropa: '#c2472e', piel: P2, tipo: 'chullo', g: -4 }); persona(x, { x: 520, y: 520, k: 1.02, pelo: PELO, ropa: '#2f4656', piel: P1, tipo: 'corto', g: 0, lado: 1 }); }, { luz: '#ffdc9c', desde: [720, 360], oscuro: 0.5, s: 19 }),
  // muchas cabezas hacia una luz: promoción, concierto, la gente
  salon: () => revela((x) => { x.fillStyle = grad(x, [[0, '#20304a'], [0.5, '#8a5a6a'], [1, '#1c1420']]); x.fillRect(0, 0, N, N); halo(x, 500, 260, 560, '#ffe0a6'); bokeh(x, 23, 40, ['#ffd68a', '#ff9f7a', '#9fc4ff'], -20, 420, 16, 54, 0.55); },
    (x) => { const t = ['corto', 'largo', 'trenzas', 'corto', 'largo', 'sombrero', 'corto', 'trenzas', 'largo'] as const, ropa = ['#2c4a5c', '#7a2c3e', '#b5822f', '#33523f', '#5a3a66']; for (let f = 0; f < 3; f++) for (let i = 0; i < 4 + f; i++) persona(x, { x: 500 + (i - (3 + f) / 2) * (250 - f * 8) + (f % 2) * 30, y: 420 + f * 175 + ((i * 37) % 5) * 9, k: 0.5 + f * 0.1, pelo: PELO, ropa: ropa[(i + f * 2) % 5], piel: i % 2 ? P1 : P2, tipo: t[(i * 2 + f) % 9], g: ((i * 13) % 9) - 4 }); }, { luz: '#ffdca0', desde: [500, 260], oscuro: 0.6, s: 23 }),
  ecografia: () => ecografia(),
};

/** Ecografía de doce semanas. Se arma como la arma el equipo: un mapa de cuánto rebota cada tejido, leído en abanico, con su moteado. */
function ecografia() {
  const [m, mx] = capa(), g = (v: number) => `rgb(${v},${v},${v})`;
  const P = (v: number, d: number[][]) => { mx.fillStyle = g(v); mx.beginPath(); mx.moveTo(d[0][0], d[0][1]); for (const q of d.slice(1)) mx.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); mx.fill(); };
  const L = (v: number, w: number, d: number[][]) => { mx.strokeStyle = g(v); mx.lineWidth = w; mx.lineCap = 'round'; mx.beginPath(); mx.moveTo(d[0][0], d[0][1]); for (const q of d.slice(1)) mx.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); mx.stroke(); };
  mx.fillStyle = g(92); mx.fillRect(0, 0, N, N);
  // capas de tejido que cruzan el abanico
  L(150, 26, [[-40, 250], [260, 170, 700, 170, 1040, 260]]); L(52, 34, [[-40, 300], [260, 215, 700, 215, 1040, 310]]); L(138, 20, [[-40, 880], [300, 960, 700, 950, 1040, 850]]); L(60, 40, [[-40, 950], [300, 1020, 700, 1010, 1040, 920]]);
  // placenta y bolsa
  P(128, [[90, 560], [70, 330, 330, 250, 560, 262], [820, 275, 960, 420, 930, 600], [900, 800, 640, 850, 460, 835], [250, 815, 105, 740, 90, 560]]);
  P(6, [[140, 590], [112, 470, 210, 372, 340, 350], [450, 322, 530, 344, 640, 326], [770, 318, 884, 400, 896, 520], [912, 640, 850, 742, 730, 772], [610, 806, 520, 776, 400, 794], [260, 800, 166, 716, 140, 590]]);
  // de perfil, boca arriba: cabeza grande a la izquierda, frente, nariz chata, mentón metido, barriga redonda y piernas recogidas
  P(88, [[196, 606], [176, 500, 250, 412, 352, 408], [406, 406, 440, 428, 452, 462], [456, 478, 457, 486, 466, 493], [482, 500, 486, 508, 478, 515], [470, 520, 474, 527, 478, 533], [482, 541, 472, 545, 474, 552], [476, 568, 462, 580, 440, 584],
    [462, 592, 488, 578, 520, 558], [574, 524, 660, 532, 702, 580], [730, 618, 728, 664, 694, 696], [640, 738, 530, 744, 462, 726], [430, 718, 410, 712, 388, 706], [300, 730, 214, 694, 196, 606]]);
  // cráneo: arco de hueso, más brillante donde el haz pega de frente
  L(150, 10, [[214, 600], [200, 512, 262, 428, 352, 424], [396, 422, 424, 438, 436, 466]]); L(140, 9, [[222, 634], [244, 690, 312, 708, 376, 690]]);
  P(44, [[238, 590], [232, 520, 282, 456, 350, 452], [398, 452, 418, 500, 408, 556], [392, 640, 258, 668, 238, 590]]); L(96, 8, [[250, 580], [300, 556, 350, 540, 406, 530]]); P(84, [[300, 612], [320, 588, 366, 590, 376, 612], [366, 640, 314, 644, 300, 612]]);
  P(40, [[590, 612], [598, 588, 648, 590, 652, 618], [646, 648, 596, 646, 590, 612]]); P(60, [[520, 640], [540, 622, 566, 628, 570, 648], [560, 668, 530, 666, 520, 640]]);
  // muslo y pantorrilla cortos, pie hacia arriba; brazo doblado con la mano cerca de la cara
  L(94, 58, [[686, 640], [716, 606, 738, 566, 746, 528]]); L(92, 42, [[746, 528], [774, 548, 792, 580, 800, 614]]); L(90, 27, [[800, 614], [816, 606, 826, 590, 830, 574]]);
  L(96, 38, [[556, 576], [560, 540, 556, 506, 540, 480]]); L(96, 29, [[540, 480], [522, 462, 510, 452, 504, 436]]); L(92, 32, [[504, 434], [502, 428, 504, 424, 508, 420]]);
  for (let i = 0; i < 20; i++) { const u = i / 19; mx.fillStyle = g(176); mx.beginPath(); mx.ellipse(404 + u * 292, 690 + Math.sin(u * 3.1) * 24 - u * 22, 5.5, 4, 0, 0, 7); mx.fill(); }
  const [s, sx] = capa(); turbia(sx, m, 8); const E = sx.getImageData(0, 0, N, N).data, at = (x: number, y: number) => x < 0 || y < 0 || x >= N || y >= N ? 60 : E[((y | 0) * N + (x | 0)) * 4];
  // moteado: ruido alisado en (profundidad, ángulo); por eso se estira a lo ancho cuanto más hondo
  const R = 620, A = 260, mota = (sem: number) => { const r = rnd(sem), a = Float32Array.from({ length: R * A }, () => r() + r() + r() - 1.5), b = new Float32Array(R * A); for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { let v = 0, w = 0; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const k = (p ? 0.5 : 1) * (q ? 0.6 : 1); v += k * a[((i + p + R) % R) * A + ((j + q + A) % A)]; w += k * k; } b[i * A + j] = v / Math.sqrt(w); } return b; };
  const manchas = mota(12), n1 = mota(91), n2 = mota(57), bil = (b: Float32Array, u: number, v: number) => { const i = u | 0, j = v | 0, p = u - i, q = v - j, k = (a: number, c: number) => b[(a % R) * A + (c % A)]; return (k(i, j) * (1 - q) + k(i, j + 1) * q) * (1 - p) + (k(i + 1, j) * (1 - q) + k(i + 1, j + 1) * q) * p; };
  const [c, x] = capa(), im = x.createImageData(N, N), D = im.data, OY = -210, AB = 0.78, R0 = 250, R1 = 1185, raya = rnd(77), surco = Float32Array.from({ length: 64 }, () => 0.86 + raya() * 0.24);
  for (let y = 0; y < N; y++) for (let X0 = 0; X0 < N; X0++) {
    const dx = X0 - 500, dy = y - OY, r = Math.hypot(dx, dy), a = Math.atan2(dx, dy), o = (y * N + X0) * 4; let v = 5;
    if (r > R0 && r < R1 && Math.abs(a) < AB) {
      const ux = dx / r, uy = dy / r, e = at(X0, y), borde = Math.abs(at(X0 + ux * 5, y + uy * 5) - at(X0 - ux * 5, y - uy * 5)), f = ((a + AB) / (2 * AB)), u = ((r - R0) / (R1 - R0)) * (R - 2), w = f * (A - 2), z = f * 62, zi = z | 0;
      const mo = Math.hypot(bil(n1, u, w), bil(n2, u, w)) * (1 + 0.34 * bil(manchas, u / 34, w / 17)), som = surco[zi] * (1 - (z - zi)) + surco[zi + 1] * (z - zi), lat = Math.min(1, (AB - Math.abs(a)) * 22), hondo = 1.08 - 0.42 * ((r - R0) / (R1 - R0)) ** 2;
      v = 5 + Math.min(250, (e * (0.3 + 0.92 * mo) + borde * (0.5 + 0.75 * mo) * 1.25) * som * hondo) * lat * Math.min(1, (r - R0) / 14) * Math.min(1, (R1 - r) / 30); v = 255 * (Math.min(255, v) / 255) ** 0.92;
    }
    D[o] = v * 0.98; D[o + 1] = v * 0.99; D[o + 2] = Math.min(255, v * 1.02 + 2); D[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); const [k, kx] = capa(); turbia(kx, c, 1.3); turbia(kx, c, 14, 'screen', 0.16); return k;
}

/* ---------- sin fondo, para un sticker ---------- */

/** Silueta del perro de la foto «perro». */
const S: Nodo[] = [[246, 990], [258, 880], [276, 800], [270, 776, 1], [300, 744], [318, 700], [312, 680, 1], [350, 640], [378, 590], [372, 566, 1], [396, 540], [378, 480], [370, 410], [378, 340], [373, 260], [373, 190], [388, 130, 1], [432, 180], [468, 232], [490, 268, 1], [520, 258], [556, 264], [600, 248], [650, 236], [702, 262], [724, 312], [716, 354], [690, 374], [662, 376, 1], [676, 402], [708, 424], [738, 464], [738, 494], [714, 514], [676, 518], [644, 516], [634, 540], [654, 566, 1], [650, 592], [688, 640], [704, 668, 1], [706, 694], [734, 770], [752, 800, 1], [750, 840], [764, 990]];
const corta = (foto: string, d: string) => () => { const c = createCanvas(1000, 1000), x = c.getContext('2d'); x.clip(new Path2D(d)); x.drawImage(FOTOS[foto](), 0, 0); return c; };
/** Persona de medio cuerpo con sombrero: la figura de «viajera», en sus medidas propias y llevada a la foto. */
const H: Nodo[] = [[0, -141], [46, -132], [76, -104], [88, -78, 1], [132, -70], [168, -54], [179, -40], [168, -24], [130, -8], [91, 0, 1], [89, 34], [76, 72], [52, 100, 1], [50, 138, 1], [66, 147], [142, 182], [196, 252], [228, 372], [240, 466, 1], [238, 477, 1], [228, 485, 1], [-228, 509, 1], [-238, 502, 1], [-240, 490, 1], [-228, 372], [-196, 252], [-142, 182], [-66, 147], [-50, 138, 1], [-52, 100, 1], [-84, 72], [-101, 34], [-101, 2, 1], [-132, -8], [-168, -24], [-179, -40], [-168, -54], [-132, -70], [-88, -78, 1], [-76, -104], [-46, -132]];
const siluetaPersona = corta('viajera', curva(H.map(([u, v, e]): Nodo => { const a = (3 * Math.PI) / 180, X = 430 + 0.98 * (u * Math.cos(a) - v * Math.sin(a)), Y = 470 + 0.98 * (u * Math.sin(a) + v * Math.cos(a)), p = [X * 1.07 - 35, Math.min(994, Y * 1.07 - 35)] as const; return e ? [p[0], p[1], 1] : [p[0], p[1]]; })));
const RECORTES: Record<string, () => any> = { 'perro-recorte': corta('perro', curva(S)), 'persona-recorte': siluetaPersona };

/* ---------- lavar y guardar ---------- */

/** Casi sin color y con poco contraste, para que no pase por una foto de verdad. */
function lavada(src: any) {
  const [c, x] = capa();
  x.filter = 'saturate(0.16) contrast(0.8) brightness(1.12)'; x.drawImage(src, 0, 0); x.filter = 'none';
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(214,216,214,0.16)'; x.fillRect(0, 0, N, N);
  return c;
}
/** Lado en px y calidad: borrosas, con esto basta también en la pantalla grande. */
const LADO = 640, CALIDAD = 62;
const out = resolve(import.meta.dirname, '../public/botones/muestras'), only = process.argv.slice(2);
mkdirSync(out, { recursive: true });
let total = 0;
for (const [name, make] of Object.entries({ ...FOTOS, ...RECORTES })) {
  if (only.length && !only.includes(name)) continue;
  const c = createCanvas(LADO, LADO), x = c.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(lavada(make()), 0, 0, LADO, LADO);
  const bytes = c.toBuffer('image/webp', CALIDAD);
  writeFileSync(join(out, `${name}.webp`), bytes);
  total += bytes.length;
  console.log(`${name}  ${(bytes.length / 1024).toFixed(1)} KB`);
}
console.log(`${(total / 1024).toFixed(0)} KB en total`);
