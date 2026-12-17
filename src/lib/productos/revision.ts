// Revisión antes de cortar: compara el diseño con lo que la técnica aguanta. Solo datos: ni lienzo ni interfaz.
import { isAssetRef, assetOf } from '../botones/assets';
import { contrast, isHex, norm } from '../botones/color';
import { SCRIPT_FONTS, groundOf, layerBox, techOf, type Design, type Layer, type TextLayer } from '../botones/model';
import { colorsOf } from '../botones/recolor';
import { flatten } from '../corte/tintas';
import { TECHS, type Tech } from './catalogo';
import { areaOf, extent, isCustom, medidaIn, shapeOf } from './superficies';
import { CRICUT_AREA, PRINT_CUT, matFor } from './guia';
import { avisos } from './medidas';
import { avisosDe } from '../botones/vivos';
import { seDibuja } from '../plumon/capa';
import { avisosPlumon, juntarChicas } from '../plumon/revision';

/** `stop`: así no se puede cortar; `warn`: se puede, pero saldrá mal. `layer`: la capa que hay que tocar. */
export interface Issue { level: 'stop' | 'warn'; text: string; layer?: string }

/** Alto de mayúscula y trazo más fino, como parte del cuerpo de la letra (medidos en las fuentes del editor). */
const SMALL_CAPS = new Set([...SCRIPT_FONTS, 'Instrument Serif']);
export const capOf = (l: TextLayer) => l.size * (SMALL_CAPS.has(l.font) ? 0.55 : 0.7);

const mm = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
const visible = (d: Design) => d.layers.filter((l) => !l.hidden && l.opacity > 0);

/** ¿Es un asset de una tinta (se puede teñir) o el dibujo de varios colores de una foto o un emoji? */
const isFlatImage = (l: Layer) => l.type !== 'image' || (isAssetRef(l.photo) && Boolean(l.tint || assetOf(l.photo)?.recolor));
const hasTexture = (l: Layer) => (l.type !== 'text' && Boolean(l.surface || l.grain)) || (l.type === 'shape' ? Boolean(l.filled && l.gradient) : l.type === 'text' && Boolean(l.gradient)) || l.opacity < 1;
const softShadow = (l: Layer) => l.type === 'text' && Boolean(l.shadowBlur || (l.shadow && l.shadowX === undefined && l.shadowY === undefined && l.shadowBlur === undefined));

/** `measure` = proporción ancho/alto de una imagen y caja real del texto las sabe quien pinta. */
export function review(d: Design, fit: (l: TextLayer) => TextLayer, aspect: (l: Layer) => number): Issue[] {
  if (!areaOf(d.shape)) return [];
  const t: Tech = TECHS[techOf(d)], layers = visible(d), against = areaOf(d.shape)!.product.contour ? 'borde' : 'producto';
  if (!layers.some((l) => l.type !== 'text' || l.text.trim())) return [{ level: 'stop', text: 'No hay nada que cortar ni dibujar: agrega un texto o un dibujo.' }];
  // lo que dibuja el plumón (el interior de la carta, la lámina, o la capa que se marcó así) tiene sus propias reglas: las de la punta
  const cut = layers.filter((l) => !seDibuja(d, l)), dCut = { ...d, layers: d.layers.filter((l) => !seDibuja(d, l)) };
  const pen = juntarChicas(layers.flatMap((l) => avisosPlumon(d, l, (x) => capOf(fit(x))).map((a) => ({ ...a, layer: l.id })))).map(({ level, text, layer }): Issue => ({ level, layer, text }));
  return [
    ...(t.flat ? (cut.length ? flatIssues(dCut, cut, t) : []) : photoIssues(layers)), ...sizeIssues(cut, t, fit), ...edgeIssues(d, layers, aspect),
    ...(cut.length ? contrastIssues(dCut, cut, against, aspect) : []), ...measureIssues(d), ...pen,
    ...layers.flatMap((l) => avisosDe(d, l).map(({ text }): Issue => ({ level: 'warn', layer: l.id, text }))),
  ];
}

function flatIssues(d: Design, layers: Layer[], t: Tech): Issue[] {
  const other = areaOf(d.shape)!.product.techs.includes('impreso') ? ', o pasa a «Impreso»' : '';
  const out: Issue[] = d.bg.kind === 'none' || techOf(d) === 'plumon' ? [] : [{ level: 'warn', text: 'El fondo no se corta en vinil: solo salen las capas. Elige fondo «Ninguno».' }];
  for (const l of layers) {
    if (!isFlatImage(l)) out.push({ level: 'stop', layer: l.id, text: `«${l.name}» tiene muchos colores y no se puede cortar en vinil. Cámbialo por un sticker de un color${other}.` });
    else if (hasTexture(l) || softShadow(l)) out.push({ level: 'warn', layer: l.id, text: `«${l.name}» tiene degradado, textura, sombra difusa o transparencia: en vinil sale de un color liso.` });
  }
  const inks = inksOf(d).length;
  if (inks > t.inks) out.push({ level: 'warn', text: `Son ${inks} colores y para ${t.short.toLowerCase()} conviene un máximo de ${t.inks}: cada uno se corta y se pega aparte.` });
  return out;
}
/** Los colores que salen: en vinil, los que de verdad se cortan (un degradado es uno solo). Sin el fondo. */
const inksOf = (d: Design) => colorsOf(TECHS[techOf(d)].flat ? flatten(d) : { ...d, frame: undefined, layers: visible(d), bg: { ...d.bg, kind: 'none' } });
const photoIssues = (layers: Layer[]): Issue[] =>
  layers.filter((l) => l.type === 'image' && !l.photo).map((l) => ({ level: 'stop', layer: l.id, text: 'Falta poner tu foto en el hueco.' }));

function sizeIssues(layers: Layer[], t: Tech, fit: (l: TextLayer) => TextLayer): Issue[] {
  const out: Issue[] = [];
  for (const l of layers) {
    if (l.type === 'text') {
      const cap = capOf(fit(l));
      if (cap < t.cap * 0.97) out.push({ level: 'warn', layer: l.id, text: `«${l.text.split('\n')[0]}» mide ≈ ${mm(cap)} mm de alto. Para ${t.short.toLowerCase()}, mínimo ${t.cap} mm.` });
    }
    const line = thinnest(l);
    if (line < t.line * 0.97) out.push({ level: 'warn', layer: l.id, text: `«${l.type === 'text' ? l.text.split('\n')[0] : l.name}» tiene una línea de ${mm(line)} mm. Para ${t.short.toLowerCase()}, mínimo ${mm(t.line)} mm.` });
  }
  return out;
}
/** La tira más fina que deja una capa: el borde de otro color, la sombra corrida o la figura misma. */
function thinnest(l: Layer): number {
  const strips: number[] = [];
  if (l.type === 'text') {
    if (l.outline && norm(l.outlineColor) !== norm(l.color)) strips.push(l.outline);
    const off = Math.max(Math.abs(l.shadowX ?? 0), Math.abs(l.shadowY ?? l.shadow));
    if (off && norm(l.shadowColor) !== norm(l.outline ? l.outlineColor : l.color)) strips.push(off);
  } else if (l.type === 'image') {
    if (l.mask.shape !== 'none' && l.mask.stroke) strips.push(l.mask.stroke);
  } else {
    if (l.stroke && (!l.filled || norm(l.strokeColor) !== norm(l.fill))) strips.push(l.stroke);
    if (l.filled && !l.drawing) strips.push(Math.min(l.w, l.h));
  }
  return Math.min(Infinity, ...strips);
}

/** La caja de una capa ya girada: su centro y la mitad de cada lado. De una foto con forma cuenta lo que se ve, no lo que la forma recorta. */
function seenBox(l: Layer, aspect: (l: Layer) => number) {
  const m = l.type === 'image' && l.mask.shape !== 'none' ? l.mask : undefined, at = m ? { x: m.x ?? 0, y: m.y ?? 0, rot: m.rot ?? 0 } : l;
  const { w, h, cx = 0, cy = 0 } = m ? { w: m.size, h: m.h ?? m.size } : layerBox(l, aspect(l)), a = (at.rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return { x: at.x + cx * c - cy * s, y: at.y + cx * s + cy * c, bw: (Math.abs(w * c) + Math.abs(h * s)) / 2, bh: (Math.abs(w * s) + Math.abs(h * c)) / 2 };
}

function edgeIssues(d: Design, layers: Layer[], aspect: (l: Layer) => number): Issue[] {
  // en un sticker de forma fija el fondo y el dibujo se pasan a propósito: la forma los corta
  if (d.cut) return [];
  const [W, H] = extent(shapeOf(d.shape));
  const out = layers.filter((l) => {
    const { x, y, bw, bh } = seenBox(l, aspect);
    return Math.abs(x) + bw > W / 2 + 2 || Math.abs(y) + bh > H / 2 + 2;
  });
  return out.slice(0, 3).map((l) => ({ level: 'warn', layer: l.id, text: `«${l.name}» se sale del área.` }));
}

/** La medida real: si la máquina no la corta entera, y lo raro de una puesta a mano. */
function measureIssues(d: Design): Issue[] {
  const area = areaOf(d.shape)!, tech = techOf(d), { w, h } = area.zone, short = Math.min(w, h), long = Math.max(w, h);
  const tooBig = tech === 'adhesivo' ? short > PRINT_CUT.short || long > PRINT_CUT.long : TECHS[tech].flat && short > CRICUT_AREA.short;
  const out: Issue[] = tooBig ? [{ level: 'warn', text: matFor(area, tech) }] : [];
  if (isCustom(area)) for (const a of avisos(medidaIn(area))) if (!a.zone || a.zone === area.zoneId) out.push({ level: 'warn', text: `Medida a mano. ${a.text}` });
  return out;
}

/** Cada tinta contra el color del producto, salvo las que van encima de otra más grande. */
function contrastIssues(d: Design, layers: Layer[], against: string, aspect: (l: Layer) => number): Issue[] {
  const ground = groundOf(d);
  if (d.bg.kind !== 'none' || !isHex(ground)) return [];
  const inks = inksOf(d);
  const gone = (c: string) => contrast(c, norm(ground)) < 1.6, lost = inks.filter(gone);
  // en un sticker es normal repetir el color del borde dentro del dibujo
  if (!lost.length || (against === 'borde' && lost.length < inks.length)) return [];
  // impreso, una letra del color de la tela sobre una mancha de otro es una letra calada: se lee
  if (!TECHS[techOf(d)].flat && lost.length < inks.length && layers.every((l, i) => !mainInks(l).some(gone) || layers.slice(0, i).some((b) => (isPhoto(b) || !mainInks(b).every(gone)) && covers(b, l, aspect)))) return [];
  return lost.length === inks.length
    ? [{ level: 'stop', text: `El diseño es casi del mismo color que el ${against}: no se va a ver.` }]
    : [{ level: 'warn', text: `Un color es casi igual al del ${against}: se nota solo si va encima de otro.` }];
}
/** El color de lo que se lee en una capa; una foto o un dibujo de varios colores no se juzga. */
const mainInks = (l: Layer): string[] =>
  (l.type === 'text' ? [l.color] : l.type === 'shape' ? [...(l.filled ? [l.fill] : []), ...(l.stroke ? [l.strokeColor] : [])] : l.tint ? [l.tint] : []).filter(isHex).map(norm);
/** Una foto, o su hueco: encima de ella cualquier tinta se nota. */
const isPhoto = (l: Layer) => l.type === 'image' && !l.tint && !isAssetRef(l.photo);
/** ¿`l` queda casi toda dentro de la caja de `under`? */
function covers(under: Layer, l: Layer, aspect: (l: Layer) => number): boolean {
  const box = (q: Layer) => { const { x, y, bw, bh } = seenBox(q, aspect); return { x0: x - bw, x1: x + bw, y0: y - bh, y1: y + bh }; };
  const a = box(under), b = box(l), w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  return w > 0 && h > 0 && w * h > 0.8 * (b.x1 - b.x0) * (b.y1 - b.y0);
}
