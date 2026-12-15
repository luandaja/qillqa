// Revisión antes de cortar: compara el diseño con lo que la técnica aguanta. Solo datos: ni lienzo ni interfaz.
import { isAssetRef, assetOf } from '../botones/assets';
import { contrast, isHex, norm } from '../botones/color';
import { groundOf, layerBox, techOf, type Design, type Layer, type ShapeLayer, type TextLayer } from '../botones/model';
import { colorsOf } from '../botones/recolor';
import { TECHS, type Tech } from './catalogo';
import { areaOf, extent, shapeOf } from './superficies';

/** `stop`: así no se puede cortar; `warn`: se puede, pero saldrá mal. `layer`: la capa que hay que tocar. */
export interface Issue { level: 'stop' | 'warn'; text: string; layer?: string }

/** Alto de mayúscula y trazo más fino, como parte del cuerpo de la letra (medidos en las fuentes del editor). */
const SCRIPTS = new Set(['Pacifico', 'Caveat Variable', 'Permanent Marker', 'Shrikhand', 'Instrument Serif']);
const capOf = (l: TextLayer) => l.size * (SCRIPTS.has(l.font) ? 0.55 : 0.7);

const mm = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
const visible = (d: Design) => d.layers.filter((l) => !l.hidden && l.opacity > 0);

/** ¿Es un asset de una tinta (se puede teñir) o el dibujo de varios colores de una foto o un emoji? */
const isFlatImage = (l: Layer) => l.type !== 'image' || (isAssetRef(l.photo) && Boolean(l.tint || assetOf(l.photo)?.recolor));
const hasTexture = (l: Layer) => (l.type !== 'text' && Boolean(l.surface || l.grain)) || (l.type === 'shape' && Boolean(l.filled && l.gradient)) || l.opacity < 1;
const softShadow = (l: Layer) => l.type === 'text' && Boolean(l.shadowBlur || (l.shadow && l.shadowX === undefined && l.shadowY === undefined && l.shadowBlur === undefined));

/** `measure` = proporción ancho/alto de una imagen y caja real del texto las sabe quien pinta. */
export function review(d: Design, fit: (l: TextLayer) => TextLayer, aspect: (l: Layer) => number): Issue[] {
  if (!areaOf(d.shape)) return [];
  const t = TECHS[techOf(d)], layers = visible(d);
  if (!layers.length) return [{ level: 'stop', text: 'No hay nada que cortar: agrega un texto o un dibujo.' }];
  return [...(t.flat ? flatIssues(d, layers, t) : photoIssues(layers)), ...sizeIssues(layers, t, fit), ...edgeIssues(d, layers, aspect), ...contrastIssues(d, layers)];
}

function flatIssues(d: Design, layers: Layer[], t: Tech): Issue[] {
  const out: Issue[] = d.bg.kind === 'none' ? [] : [{ level: 'warn', text: 'El fondo no se corta en vinil: solo salen las capas. Elige fondo «Ninguno».' }];
  for (const l of layers) {
    if (!isFlatImage(l)) out.push({ level: 'stop', layer: l.id, text: `«${l.name}» tiene muchos colores y no se puede cortar en vinil. Cámbialo por un sticker de un color, o pasa a «Impreso».` });
    else if (hasTexture(l) || softShadow(l)) out.push({ level: 'warn', layer: l.id, text: `«${l.name}» tiene degradado, textura, sombra difusa o transparencia: en vinil sale de un color liso.` });
  }
  const inks = inksOf(d, layers).length;
  if (inks > t.inks) out.push({ level: 'warn', text: `Son ${inks} colores y para ${t.short.toLowerCase()} conviene un máximo de ${t.inks}: cada uno se corta y se pega aparte.` });
  return out;
}
/** Los colores de las capas, sin el fondo. */
const inksOf = (d: Design, layers: Layer[]) => colorsOf({ ...d, layers, bg: { ...d.bg, kind: 'none' } });
const photoIssues = (layers: Layer[]): Issue[] =>
  layers.filter((l) => l.type === 'image' && !l.photo).map((l) => ({ level: 'stop', layer: l.id, text: 'Falta poner tu foto en el hueco.' }));

function sizeIssues(layers: Layer[], t: Tech, fit: (l: TextLayer) => TextLayer): Issue[] {
  const out: Issue[] = [];
  for (const l of layers) {
    if (l.type === 'text') {
      const cap = capOf(fit(l));
      if (cap < t.cap * 0.97) out.push({ level: 'warn', layer: l.id, text: `«${l.text.split('\n')[0]}» mide ≈ ${mm(cap)} mm de alto. Para ${t.short.toLowerCase()}, mínimo ${t.cap} mm.` });
    } else if (l.type === 'shape') {
      const line = thinnest(l);
      if (line < t.line * 0.97) out.push({ level: 'warn', layer: l.id, text: `«${l.name}» tiene una línea de ${mm(line)} mm. Para ${t.short.toLowerCase()}, mínimo ${mm(t.line)} mm.` });
    }
  }
  return out;
}
/** El trazo suelto más fino de una figura (el borde de una figura rellena del mismo color no cuenta). */
const thinnest = (l: ShapeLayer) => Math.min(l.stroke && !l.filled ? l.stroke : Infinity, l.filled && !l.drawing ? Math.min(l.w, l.h) : Infinity);

function edgeIssues(d: Design, layers: Layer[], aspect: (l: Layer) => number): Issue[] {
  const [W, H] = extent(shapeOf(d.shape));
  const out = layers.filter((l) => {
    const { w, h, cx = 0, cy = 0 } = layerBox(l, aspect(l)), a = (l.rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    const x = l.x + cx * c - cy * s, y = l.y + cx * s + cy * c;
    const bw = (Math.abs(w * c) + Math.abs(h * s)) / 2, bh = (Math.abs(w * s) + Math.abs(h * c)) / 2;
    return Math.abs(x) + bw > W / 2 + 2 || Math.abs(y) + bh > H / 2 + 2;
  });
  return out.slice(0, 3).map((l) => ({ level: 'warn', layer: l.id, text: `«${l.name}» se sale del área.` }));
}

/** Cada tinta contra el color del producto, salvo las que van encima de otra más grande. */
function contrastIssues(d: Design, layers: Layer[]): Issue[] {
  const ground = groundOf(d);
  if (d.bg.kind !== 'none' || !isHex(ground)) return [];
  const inks = inksOf(d, layers);
  const lost = inks.filter((c) => contrast(c, norm(ground)) < 1.6);
  if (!lost.length) return [];
  return lost.length === inks.length
    ? [{ level: 'stop', text: 'El diseño es casi del mismo color que el producto: no se va a ver.' }]
    : [{ level: 'warn', text: 'Un color es casi igual al del producto: se nota solo si va encima de otro.' }];
}
