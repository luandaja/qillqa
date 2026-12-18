// Revisión de un botón (o un sticker con forma de botón): lo que se dobla hacia atrás, lo que no se va a leer y lo que se encima.
// Son avisos, nunca bloqueos. La de los productos que se cortan está en `revision.ts`.
import { contrast, isHex, norm } from '../botones/color';
import { SHAPES, heartPoints, inHeart, print } from '../botones/config';
import { alCentro } from '../botones/alinear';
import { CURVE_K, SCRIPT_FONTS, fitted, fontOf, groundOf, layerBox, onFrame, type Design, type Layer, type TextLayer } from '../botones/model';
import { MIN_PHOTO, MIN_SCRIPT, MIN_TEXT } from '../botones/templates/engine';
import { cutFace } from '../botones/troquel';
import { avisosDe } from '../botones/vivos';
import { esDePlumon } from '../plumon/texto';
import type { Issue } from './revision';
import { isButton, shapeOf } from './superficies';

type Pt = readonly [x: number, y: number];
const mm = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
let lienzo: CanvasRenderingContext2D | undefined;
type Signo = readonly [ancho: number, arriba: number, abajo: number];
const signos = new Map<string, Signo>();
/** Lo que ocupa la tinta de cada letra, en partes del cuerpo: una «a» no llega tan arriba como una «B», y Anton sube más que las demás. */
function signoDe(l: TextLayer, ch: string): Signo {
  const clave = `${l.font}|${l.weight}|${ch}`, ya = signos.get(clave);
  if (ya) return ya;
  const ctx = (lienzo ??= document.createElement('canvas').getContext('2d')!);
  ctx.font = fontOf(l, 1000);
  ctx.letterSpacing = '0px';
  ctx.textBaseline = 'middle';
  const m = ctx.measureText(ch), out: Signo = [m.width / 1000, m.actualBoundingBoxAscent / 1000, m.actualBoundingBoxDescent / 1000];
  if (signos.size > 2000) signos.clear();
  signos.set(clave, out);
  return out;
}

/** Puntos por donde pasa la letra: las esquinas de cada una, derecha o en curva. */
function puntosDe(raw: TextLayer): Pt[] {
  const l = fitted(raw), a = (l.rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), lineas = l.text.split('\n');
  const paso = lineas.length > 1 ? layerBox({ ...l, curve: 0, outline: 0 }).h / lineas.length : 0, R = l.curve ? CURVE_K / l.curve : 0;
  if (l.curve && l.corner !== undefined) return [];
  const out = lineas.flatMap((t, i): Pt[] => {
    if (!t.trim()) return [];
    const w = layerBox({ ...l, text: t, curve: 0, outline: 0, align: undefined, maxW: undefined }).w, y0 = (i - (lineas.length - 1) / 2) * paso, r = R - y0;
    const recto = !l.curve, desde = recto && l.align === 'left' ? 0 : recto && l.align === 'right' ? -w : -w / 2;
    // las letras de un trazo no se miden con el lienzo: vale su renglón entero
    const letras: Signo[] = esDePlumon(l.font) ? [[w / l.size, 0.4, 0.4]] : Array.from(t).map((ch) => signoDe(l, ch));
    let x = desde;
    return letras.flatMap(([ancho, sube, baja]): Pt[] => {
      const x0 = x - l.outline, x1 = x + ancho * l.size + l.outline, arriba = y0 - sube * l.size - l.outline, abajo = y0 + baja * l.size + l.outline;
      x += ancho * l.size + l.spacing;
      if (sube + baja <= 0) return [];
      const esquinas: Pt[] = [[x0, arriba], [x1, arriba], [x1, abajo], [x0, abajo]];
      if (recto || Math.abs(r) < 1) return esquinas;
      const giro = (x0 + x1) / 2 / r, gx = Math.cos(giro), gy = Math.sin(giro), mx = r * gy, my = R - r * gx;
      return esquinas.map(([px, py]) => { const dx = px - (x0 + x1) / 2, dy = py - y0; return [mx + dx * gx - dy * gy, my + dx * gy + dy * gx]; });
    });
  });
  return out.map(([x, y]) => [l.x + x * c - y * s, l.y + x * s + y * c]);
}

/** Qué forma tiene lo que se ve, y cuánto se sale un punto de ella (mm; negativo, adentro). */
function caraDe(d: Design): { fuera: (p: Pt, aire?: number) => boolean; ancho: number } | undefined {
  const forma = d.cut ?? (isButton(d.shape) ? d.shape : undefined);
  if (!forma) return;
  const s = SHAPES[forma], ancho = d.cut ? cutFace(d) : s.face;
  if (s.heart) return { ancho, fuera: ([x, y], aire = 0) => !inHeart(heartPoints(ancho - 2 * aire, 24), x, y) };
  if (s.round) return { ancho, fuera: ([x, y], aire = 0) => Math.hypot(x, y) > ancho / 2 - aire };
  return { ancho, fuera: ([x, y], aire = 0) => Math.max(Math.abs(x), Math.abs(y)) > ancho / 2 - aire };
}

/** La esquina de una letra casi nunca tiene tinta: pasarse por tan poco (en partes de la cara) solo es «muy al borde». */
const ESQUINA = 0.012;
const dice = (l: TextLayer) => `«${l.text.split('\n')[0].slice(0, 40)}»`;
const caja = (pts: Pt[]) => ({ x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), y0: Math.min(...pts.map((p) => p[1])), y1: Math.max(...pts.map((p) => p[1])) });

export function revisarBoton(d: Design): Issue[] {
  const cara = caraDe(d);
  if (!cara) return [];
  const capas = d.layers.filter((l) => !l.hidden && l.opacity > 0), textos = capas.filter((l): l is TextLayer => l.type === 'text' && Boolean(l.text.trim())), out: Issue[] = [];
  const atras = d.cut ? 'se corta' : 'se dobla hacia atrás y no se ve', puntos = new Map(textos.map((l) => [l, puntosDe(l)])), banda = d.frame ? onFrame(d) : () => false;
  if (!capas.length && d.bg.kind === 'none') out.push({ level: 'stop', text: 'La pieza está vacía.' });
  for (const l of textos) {
    const cuerpo = fitted(l).size, minimo = SCRIPT_FONTS.has(l.font) ? MIN_SCRIPT : MIN_TEXT, pts = puntos.get(l)!;
    if (cuerpo < minimo * 0.98) out.push({ level: 'warn', layer: l.id, text: `${dice(l)} tiene una letra de ${mm(cuerpo)} mm: con menos de ${mm(minimo)} no se lee.` });
    if (pts.some((p) => cara.fuera(p, -ESQUINA * cara.ancho))) out.push({ level: 'stop', layer: l.id, text: `${dice(l)} se sale de la cara de ${mm(cara.ancho)} mm: lo de afuera ${atras}.` });
    else if (!banda(l) && pts.some((p) => cara.fuera(p, (print.safe * cara.ancho) / 58))) out.push({ level: 'warn', layer: l.id, text: `${dice(l)} llega muy al borde: deja ${print.safe} mm libres.` });
    const fondo = banda(l) ? undefined : detrasDe(d, capas, l);
    if (fondo && isHex(l.color) && !l.outline && !l.gradient && contrast(norm(l.color), fondo) < 1.8) out.push({ level: 'warn', layer: l.id, text: `${dice(l)} casi no se distingue de lo que tiene detrás (${norm(l.color)} sobre ${fondo}).` });
  }
  // dos textos distintos en el mismo sitio; el mismo repetido es una sombra
  textos.forEach((a, i) => textos.slice(i + 1).forEach((b) => {
    if (a.text === b.text || a.curve || b.curve || a.rot || b.rot) return;
    const p = caja(puntos.get(a)!), q = caja(puntos.get(b)!), w = Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), h = Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0);
    if (w > 0 && h > 0 && w * h > 0.25 * Math.min((p.x1 - p.x0) * (p.y1 - p.y0), (q.x1 - q.x0) * (q.y1 - q.y0))) out.push({ level: 'warn', layer: b.id, text: `${dice(a)} y ${dice(b)} se enciman.` });
  }));
  for (const l of capas) if (l.type === 'image' && !l.photo) {
    out.push({ level: 'warn', layer: l.id, text: 'Falta la foto: la pone la persona en el editor.' });
    const lado = l.mask.shape !== 'none' ? Math.min(l.mask.size, l.mask.h ?? l.mask.size) : l.w;
    if (lado < MIN_PHOTO) out.push({ level: 'warn', layer: l.id, text: `El hueco de foto mide ${mm(lado)} mm: con menos de ${MIN_PHOTO} no se reconoce una cara.` });
  }
  return [...out, ...capas.flatMap((l) => avisosDe(d, l).map(({ text }): Issue => ({ level: 'warn', layer: l.id, text })))];
}

/** El color liso que hay detrás del centro de un texto; nada si es una imagen, un motivo o un dibujo: ahí hay que mirar. */
function detrasDe(d: Design, capas: Layer[], l: TextLayer): string | undefined {
  const [dx, dy] = alCentro(l), x = l.x + dx, y = l.y + dy;
  if (l.curve) return;
  for (const q of capas.slice(0, capas.indexOf(l)).reverse()) {
    if (q.type === 'text') continue;
    const w = q.type === 'shape' ? q.w : q.mask.shape !== 'none' ? q.mask.size : q.w, h = q.type === 'shape' ? q.h : q.mask.shape !== 'none' ? q.mask.h ?? q.mask.size : q.w;
    const qx = q.type === 'image' && q.mask.shape !== 'none' ? q.mask.x ?? 0 : q.x, qy = q.type === 'image' && q.mask.shape !== 'none' ? q.mask.y ?? 0 : q.y;
    if (Math.abs(x - qx) > w / 2 || Math.abs(y - qy) > h / 2) continue;
    return q.type === 'shape' && q.filled && !q.drawing && !q.gradient && !q.surface && q.opacity === 1 && !q.rot && isHex(q.fill) && ['rect', 'rounded', 'circle'].includes(q.figure) ? norm(q.fill) : undefined;
  }
  return d.bg.kind === 'solid' && isHex(groundOf(d)) && shapeOf(d.shape) ? norm(d.bg.a) : undefined;
}
