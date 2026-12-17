// Con qué color nace el borde de un sticker de forma fija: blanco, salvo que su orilla ya sea blanca o crema y no se distinga.
// Ahí toma un color del propio diseño. Se mira lo pintado y no el fondo: muchas láminas tapan el suyo con un dibujo a sangre.
import { faceBox, shapeOf } from '../productos/superficies';
import { contrast, hex, isHex, norm, oklch } from './color';
import { inkOn, type Cut, type Design, type Sources } from './model';
import { paintArt } from './pieza';
import { colorsOf } from './recolor';
import { cutLoop } from './troquel';

export const WHITE = '#ffffff';
const PX = 72;
/** Hasta aquí un color se confunde con el blanco, en papel y en pantalla: casi tan claro y casi sin color (un amarillo fuerte sí se distingue). */
const PALE = 1.32, FAINT = 0.075;
/** Parte de la orilla que tiene que ser clara para que el borde blanco se pierda. */
const SHARE = 0.4;
/** Lo mínimo que el borde contrasta con la orilla clara. */
const SEEN = 2.6;
/** Un hueco de foto va en gris: la foto todavía no se sabe de qué color es. */
const none: Sources = { image: () => undefined, photo: () => undefined };

export function edgeInk(d: Design & { cut: Cut }): string {
  const c = Object.assign(document.createElement('canvas'), { width: PX, height: PX }), ctx = c.getContext('2d', { willReadFrequently: true })!;
  const sh = shapeOf(d.shape), face = Math.min(...faceBox(sh)), k = PX / face;
  ctx.translate(PX / 2 - (sh.side * k) / 2, PX / 2 - (sh.side * k) / 2);
  paintArt(ctx, d, k, none);
  const { data } = ctx.getImageData(0, 0, PX, PX);
  const at = (x: number, y: number) => { const i = (Math.min(PX - 1, Math.max(0, Math.floor(y))) * PX + Math.min(PX - 1, Math.max(0, Math.floor(x)))) * 4; return data[i + 3] < 128 ? WHITE : `#${[0, 1, 2].map((j) => data[i + j].toString(16).padStart(2, '0')).join('')}`; };
  const rim = cutLoop(d.cut, face * 0.95).map(([x, y]) => at(PX / 2 + x * k, PX / 2 + y * k));
  const pale = rim.filter((x) => contrast(x, WHITE) < PALE && oklch(x).c < FAINT);
  if (pale.length < rim.length * SHARE) return WHITE;
  // de los colores del diseño, el que más se ve; uno vivo antes que el negro de la letra
  const ground = pale.sort((a, b) => contrast(a, WHITE) - contrast(b, WHITE))[Math.floor(pale.length / 2)];
  const able = colorsOf(d).filter((x) => isHex(x) && contrast(x, ground) >= SEEN).map((color) => ({ color, rgb: hex(color), n: 0 }));
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const hit = able.find(({ rgb }) => Math.abs(rgb[0] - data[i]) + Math.abs(rgb[1] - data[i + 1]) + Math.abs(rgb[2] - data[i + 2]) < 24);
    if (hit) hit.n++;
  }
  const worth = ({ color, n }: (typeof able)[number]) => n * (0.35 + Math.min(0.2, oklch(color).c) * 8);
  const best = able.sort((a, b) => worth(b) - worth(a))[0];
  return best?.n ? norm(best.color) : able.length ? norm(able[0].color) : inkOn(ground);
}
