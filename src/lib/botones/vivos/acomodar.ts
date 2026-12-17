// Cuando el dibujo de una ruta cambia, sus textos buscan sitio: junto a la ciudad o la cumbre que nombran, sin pisar la
// línea, los otros textos ni el borde. Si ya estaban bien, se quedan donde la persona los puso.
import { TECHS } from '../../productos/catalogo';
import { faceBox, shapeOf } from '../../productos/superficies';
import { techOf, type Design, type Layer, type TextLayer } from '../model';
import { capasRuta, type CapaRuta } from './index';
import { trazoDe } from './ruta';
import { PUNTA, type Pt, type Trazo } from './trazado';
import type { Ancla } from './tipos';

export type Caja = (l: Layer) => { w: number; h: number; cx?: number; cy?: number };
type Puesta = { capa: CapaRuta; t: Trazo };

const gira = ([x, y]: Pt, l: { x: number; y: number; rot: number }): Pt => { const a = (l.rot * Math.PI) / 180; return [l.x + x * Math.cos(a) - y * Math.sin(a), l.y + x * Math.sin(a) + y * Math.cos(a)]; };
const puestas = (d: Design, clave: string): Puesta[] => capasRuta(d, clave).filter((l) => !l.hidden).map((capa) => ({ capa, t: trazoDe(capa, capa.vivo, TECHS[techOf(d)].line) }));
/** Dónde están la salida, la llegada y la cumbre, en mm de la pieza. */
export function anclas(d: Design, clave: string): Record<Ancla, Pt> | undefined {
  const [p] = puestas(d, clave);
  return p && { inicio: gira(p.t.inicio, p.capa), fin: gira(p.t.fin, p.capa), cima: gira(p.t.cima, p.capa) };
}

/** `antes`: las anclas previas al cambio. Solo se mueve lo que dejó de estar en su sitio. */
export function acomodar(d: Design, clave: string, caja: Caja, antes?: Record<Ancla, Pt>) {
  const list = puestas(d, clave), now = anclas(d, clave);
  if (!list.length || !now) return;
  // un sticker redondo o de corazón tampoco tiene esquinas
  const shape = shapeOf(d.shape), round = d.cut ? d.cut !== 'square' : shape.round, [W, H] = faceBox(shape), line = list.flatMap(({ capa, t }) => t.linea.map((p, i) => ({ p: gira(p, capa), r: capa.stroke * (capa.vivo.puntas && (!i || i === t.linea.length - 1) ? PUNTA + 0.4 : 1) })));
  const mine = d.layers.filter((l): l is TextLayer => l.type === 'text' && l.vivo?.tipo === 'dato' && l.vivo.de === clave && !l.hidden && !l.curve);
  const rest = d.layers.filter((l) => !l.hidden && l.type === 'text' && !mine.includes(l as TextLayer));
  const placed: [number, number, number, number][] = rest.map((l) => boxAt(l, l.x, l.y));
  function boxAt(l: Layer, x: number, y: number): [number, number, number, number] {
    const { w, h, cx = 0, cy = 0 } = caja(l), a = (l.rot * Math.PI) / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
    return [x + cx, y + cy, (w * c + h * s) / 2, ((w * s + h * c) / 2) * 0.92];
  }
  /** Cuánto estorba ahí: 0 = libre. */
  const cost = ([x, y, hw, hh]: [number, number, number, number]) => {
    const hits = line.reduce((s, { p, r }) => s + (Math.abs(p[0] - x) < hw + r && Math.abs(p[1] - y) < hh + r ? 1 : 0), 0) / Math.max(1, line.length);
    const over = placed.reduce((s, [u, v, a, b]) => s + (Math.max(0, hw + a - Math.abs(u - x)) * Math.max(0, hh + b - Math.abs(v - y)) > 0 ? 1 : 0), 0);
    const out = round ? Math.max(0, Math.hypot(Math.abs(x) + hw, Math.abs(y) + hh) - W / 2) : Math.max(0, Math.abs(x) + hw - W / 2) + Math.max(0, Math.abs(y) + hh - H / 2);
    return (hits ? 3 + hits * 20 : 0) + over * 6 + (out > 0.05 ? 4 + (out / Math.min(W, H)) * 40 : 0);
  };
  const gap = Math.max(...list.map((p) => p.capa.stroke)) * 0.9 + Math.min(W, H) * 0.015;
  for (const l of mine) {
    const en = (l.vivo as { en?: Ancla }).en, here = boxAt(l, l.x, l.y), same = !en || !antes || Math.hypot(now[en][0] - antes[en][0], now[en][1] - antes[en][1]) < Math.min(W, H) * 0.02;
    if (!(same && cost(here) === 0)) {
      const [, , hw, hh] = here, dx = here[0] - l.x, dy = here[1] - l.y, from: Pt = en ? now[en] : [l.x, l.y], spots: Pt[] = en ? [] : [[l.x, l.y]];
      for (const far of [0, 0.5, 1, 2, 3.5]) for (let k = 0; k < 24; k++) {
        // alrededor del punto, pegado por el lado que mira; sin punto, en anillos desde donde está
        const a = (k * Math.PI) / 12, c = Math.cos(a), s = Math.sin(a), g = gap + far * hh;
        spots.push(en ? [from[0] - dx + Math.max(-1, Math.min(1, c * 1.4)) * (hw + g), from[1] - dy + Math.max(-1, Math.min(1, s * 1.4)) * (hh + g)] : [from[0] + c * (hw * 0.5 + g) * (far + 0.5), from[1] + s * (hh + g) * (far + 0.5)]);
      }
      // lo que se saldría por un lado entra hasta el borde
      const inside = ([x, y]: Pt): Pt => { const X = Math.max(0, W / 2 - hw - gap / 2), Y = Math.max(0, H / 2 - hh - gap / 2), cx = here[0] - l.x, cy = here[1] - l.y; return [Math.max(-X, Math.min(X, x + cx)) - cx, Math.max(-Y, Math.min(Y, y + cy)) - cy]; };
      if (!round) spots.push(...spots.map(inside));
      const score = (p: Pt) => cost(boxAt(l, ...p)) + (en ? Math.hypot(p[0] + dx - from[0], p[1] + dy - from[1]) : Math.hypot(p[0] - from[0], p[1] - from[1])) / (W + H);
      const best = spots.reduce((m, p) => (score(p) < score(m) ? p : m));
      l.x = Math.round(best[0] * 10) / 10; l.y = Math.round(best[1] * 10) / 10;
    }
    placed.push(boxAt(l, l.x, l.y));
  }
}
