// Nazca, dos maneras de dibujar que son de ahí. La pampa: se quitan las piedras oscuras y la línea es el suelo claro, con su
// cordón de piedra a cada lado. El engobe: figuras planas de tierra, con contorno negro a pincel, como en los cuencos nasca.
import type { Layer } from '../../../botones/model';
import { azar, capa, contorno, masa, n, poly, trazo, type Nodo, type Pt } from './_dibujo';

export const PAMPA = { piedra: '#6a3d34', sombra: '#43241f', oxido: '#8a5140', clara: '#b98468', suelo: '#f3dcb4', polvo: '#7d4a3d' };
export const ENGOBE = { crema: '#efe2c2', negro: '#241916', rojo: '#9d3827', naranja: '#d0703a', guinda: '#5d2727', gris: '#86807a', ocre: '#dca548', hueso: '#fbf3dd' };

/** Guijarros sueltos: polígonos chicos, ninguno igual. */
const guijarros = (semilla: number, k: number, a: number, b: number) => { const r = azar(semilla);
  return Array.from({ length: k }, () => { const x = r(-28, 28), y = r(-28, 28), s = r(a, b), t = r(0, 6.28); return poly([0, 1.4, 2.9, 4.5].map((u): Pt => [x + Math.cos(t + u) * s * r(0.7, 1.2), y + Math.sin(t + u) * s * r(0.5, 0.9)])); }); };
/** El desierto visto desde arriba: huaicos secos, piedra oxidada, sombra y piedra clara. */
export const pampa = (semilla: number): Layer[] => [
  ...[0, 1].map((i) => { const r = azar(semilla + i); return capa(i ? 'Huaicos claros' : 'Huaicos oscuros', i ? '#744438' : '#5f352d', ...Array.from({ length: 7 }, () => { const x = r(-28, 20), y = r(-26, 26), l = r(14, 30), w = r(0.8, 2.4); return poly(contorno([[x, y], [x + l * 0.3, y - w + r(-1, 1)], [x + l * 0.7, y - w * 0.6 + l * 0.12], [x + l, y + l * 0.2], [x + l * 0.6, y + w + l * 0.1], [x + l * 0.25, y + w * 0.8]], false, 4)); })); }),
  capa('Piedra oxidada', PAMPA.oxido, ...guijarros(semilla, 160, 0.1, 0.34)), capa('Piedra en sombra', PAMPA.sombra, ...guijarros(semilla + 7, 160, 0.08, 0.3)), capa('Piedra clara', PAMPA.clara, ...guijarros(semilla + 31, 130, 0.07, 0.2))];

/** Curva a pulso por los puntos, apenas temblada. */
export const pulso = (pts: readonly Nodo[], semilla: number, tiembla = 0.1, fino = 6) => { const r = azar(semilla); return 'M' + contorno(pts, true, fino).map(([x, y]) => `${n(x + r(-tiembla, tiembla))} ${n(y + r(-tiembla, tiembla))}`).join('L'); };
/** Una línea de la pampa: cordón de piedras, suelo despejado y unas piedras que volvieron a caer encima. */
export const geoglifo = (nombre: string, w: number, ...d: string[]): Layer[] => [
  trazo(`${nombre}, sombra`, PAMPA.sombra, w + 0.5, ...d), trazo(`${nombre}, cordón de piedra`, PAMPA.clara, w + 0.24, ...d), trazo(`${nombre}, línea`, PAMPA.suelo, w, ...d)];
export const caidas = (semilla: number, pts: readonly Pt[], k = 90): Layer => { const r = azar(semilla);
  return capa('Piedras caídas', PAMPA.piedra, ...Array.from({ length: k }, () => { const [x, y] = pts[Math.floor(r(0, pts.length - 0.01))], s = r(0.08, 0.2), X = x + r(-0.7, 0.7), Y = y + r(-0.7, 0.7); return poly([[X - s, Y], [X, Y - s * 0.8], [X + s, Y + s * 0.2], [X + s * 0.1, Y + s]]); })); };

/** Pincelada: nace fina, engorda y se adelgaza, con el pulso de la mano. Cerrada da la vuelta completa. */
export const pincel = (pts: readonly Nodo[], w: number, semilla = 1, cerrada = false, punta = 0.35) => {
  const r = azar(semilla), c = contorno(pts, !cerrada, 5), k = c.length, at = (i: number) => cerrada ? c[(i + k) % k] : c[Math.max(0, Math.min(k - 1, i))], izq: Pt[] = [], der: Pt[] = [], f1 = r(0, 6), f2 = r(0, 6);
  for (let i = 0; i < k + (cerrada ? 1 : 0); i++) {
    const [x, y] = at(i), [a, b] = at(i - 1), [u, v] = at(i + 1), l = Math.hypot(u - a, v - b) || 1, t = i / (k - 1);
    const g = (w / 2) * (1 + 0.16 * Math.sin(i * 0.55 + f1) + 0.1 * Math.sin(i * 1.3 + f2)) * (cerrada ? 1 : punta + (1 - punta) * Math.min(1, 5 * Math.min(t, 1 - t)));
    izq.push([x - ((v - b) / l) * g, y + ((u - a) / l) * g]); der.push([x + ((v - b) / l) * g, y - ((u - a) / l) * g]);
  }
  return cerrada ? poly(izq) + poly([...der].reverse()) : masa([...izq, ...der.reverse()]);
};
export const mover = (pts: readonly Nodo[], x: number, y: number, g = 0, s = 1): Nodo[] => { const a = (g * Math.PI) / 180, c = Math.cos(a) * s, q = Math.sin(a) * s; return pts.map(([u, v, e]): Nodo => e ? [x + u * c - v * q, y + u * q + v * c, 1] : [x + u * c - v * q, y + u * q + v * c]); };
