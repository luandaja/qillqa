// Colecciones que crecen: cada pieza nueva (otro viaje, otra carrera) sale de un molde, con el número que sigue,
// el tono que menos se ha usado y lo que ya se cambió en las demás.
import { colorsOf, mapColors } from '../botones/recolor';
import { uid, type Design, type TextLayer } from '../botones/model';
import type { AnyTemplate } from '../botones/templates/engine';
import { another, linkPieces } from './maestro';
import { openPiece, type Project } from './proyecto';

/** Una foto que acompaña a un dibujo. `plus`: la otra mitad, si va partida en dos imanes. */
export interface Foto { template: string; label: string; plus?: string }
export interface Serie {
  /** Lo que se agrega, para el botón: «Otro viaje». */
  add: string;
  /** Lo que se pregunta al agregar: la capa de texto que llena, la etiqueta y un ejemplo. La primera da nombre a la pieza. */
  ask: readonly { layer: string; label: string; hint: string }[];
  /** Plantillas de donde puede salir la pieza. */
  molds: readonly { template: string; label: string; /** Un lugar con dibujos propios, con sus colores y su nombre ya puestos; el primero es `template`. */ place?: readonly { template: string; label?: string }[]; /** Sus fotos, que encajan con los dibujos. */ photos?: readonly Foto[]; /** Un punto en el camino, no una ciudad: un solo dibujo. */ special?: boolean }[];
  /** Lugares que se sugieren al escribir, sin dibujo propio. */
  places?: readonly { name: string; about: string }[];
  /** La foto que acompaña a una pieza ilustrada: mismo tono y mismo lugar, pegada a su derecha. */
  pair?: readonly Foto[];
  /** Se abre con todas sus piezas, no solo con la primera. */
  whole?: boolean;
  /** Tonos que se turnan. Cada uno trae los mismos colores en el mismo orden; el primero es el de las plantillas. */
  tones: readonly (readonly string[])[];
  /** La capa que cuenta: sube de uno en uno. */
  count?: string;
  /** Las piezas continúan de borde a borde: se muestran pegadas. */
  flush?: boolean;
}
export type SerieProject = Project & { serie: Serie };
export const isSerie = (p: Project | undefined): p is SerieProject => Boolean(p?.serie);
/** Cuántas piezas lleva una colección como mucho. */
export const SERIE_MAX = 60;

const isPhotoOf = (m: Serie['molds'][number], mold = '') => Boolean(m.photos?.some((x) => x.template === mold || x.plus === mold));
/** El lugar al que pertenece un dibujo o una foto. */
export const placeOf = (serie: Serie, mold = '') => serie.molds.find((m) => m.place?.some((x) => x.template === mold) || isPhotoOf(m, mold));
/** Las fotos que pueden acompañar a un dibujo: la de su lugar, si la tiene, o las de la colección. */
export const pairsOf = (serie: Serie, mold = ''): readonly Foto[] => placeOf(serie, mold)?.photos ?? serie.pair ?? [];
const textOf = (d: Design, name: string) => d.layers.find((l): l is TextLayer => l.type === 'text' && l.name === name);
const LAST_INT = /\d+(?!.*\d)/s;
const countIn = (d: Design, name: string) => Number(textOf(d, name)?.text.match(LAST_INT)?.[0] ?? 0);

/** El número que sigue. Los dibujos de lugares no lo llevan escrito, pero cuentan como una parada. */
function nextCount(list: Design[], serie: Serie) {
  let n = 0;
  for (const d of list) if (!isPair(d, serie)) n = countIn(d, serie.count!) ? Math.max(n, countIn(d, serie.count!)) : placeOf(serie, d.project?.mold) ? n + 1 : n;
  return n + 1;
}

/** Va todo en mayúsculas, como su ejemplo. */
const isLoud = (hint: string) => hint === hint.toLocaleUpperCase('es') && hint !== hint.toLocaleLowerCase('es');

/** El tono en que está escrita una plantilla: el que trae todos sus colores. */
export const toneOf = (d: Design, tones: Serie['tones']) => Math.max(0, tones.findIndex((t) => colorsOf(d).every((c) => c === '#ffffff' || t.includes(c))));
export const isPair = (d: Design, serie: Serie) => { const mold = d.project?.mold; return Boolean(mold && (serie.pair?.some((x) => x.template === mold) || serie.molds.some((m) => isPhotoOf(m, mold)))); };

/** El tono menos usado, sin repetir el de la última pieza. */
export function nextTone(list: Design[], tones: Serie['tones']) {
  const used = tones.map((_, i) => list.filter((d) => (d.project?.tone ?? 0) === i).length);
  const prev = list.at(-1)?.project?.tone ?? -1;
  const order = tones.map((_, i) => (prev + 1 + i) % tones.length);
  return order.filter((i) => i !== prev || tones.length === 1).sort((a, b) => used[a] - used[b])[0] ?? 0;
}
/** Pasa de un tono a otro. Un color que la persona cambió no está en el tono: se queda. */
function repaint(d: Design, from: readonly string[], to: readonly string[]) {
  return mapColors(d, (c) => to[from.indexOf(c)] ?? c);
}

/** La pieza que sigue en la colección `list`. `values`: lo escrito, por capa; lo que se deja vacío no sale. */
export function nextPiece(list: Design[], p: SerieProject, find: (id: string) => AnyTemplate | undefined, mold: string, values: Record<string, string> = {}): Design {
  const { serie } = p, last = list.at(-1)!, at = Math.floor(last.project!.at) + 1, tone = nextTone(list, serie.tones);
  // la última de ese molde ya trae la letra y los arreglos que se le hicieron
  const twin = [...list].reverse().find((d) => d.project!.mold === mold);
  const place = placeOf(serie, mold);
  const d = twin ? another(twin, at) : place ? alone(openPiece(find(mold)!, {})) : joined(openPiece(find(mold)!, {}), list, serie, find);
  if (!place) repaint(d, serie.tones[twin?.project!.tone ?? toneOf(d, serie.tones)], serie.tones[tone]);
  d.project = { ...last.project!, at, mold, tone };
  for (const { layer, hint } of serie.ask) {
    const l = textOf(d, layer), said = (values[layer] ?? '').trim();
    if (l) l.text = isLoud(hint) ? said.toLocaleUpperCase('es') : said;
  }
  const pace = textOf(d, 'Ritmo');
  if (pace) pace.text = paceOf(values.Distancia ?? '', values.Tiempo ?? '') ?? '';
  if (serie.count) {
    const l = textOf(d, serie.count), next = String(nextCount(list, serie));
    if (l) l.text = l.text.replace(LAST_INT, (was) => next.padStart(was.length, '0'));
  }
  d.name = `${p.name} · ${values[serie.ask[0].layer]?.trim() || place?.label || `Pieza ${at + 1}`}`;
  return d;
}

/** ¿Ya tiene su foto al lado? */
export const hasPair = (list: Design[], of: Design, serie: Serie) => list.some((d) => isPair(d, serie) && Math.floor(d.project!.at) === of.project!.at);
/** La foto que acompaña a `of`. */
export function pairPiece(list: Design[], p: SerieProject, find: (id: string) => AnyTemplate | undefined, template: string, of: Design): Design {
  const { serie } = p, at = of.project!.at + 0.5, tone = of.project!.tone ?? 0, lead = serie.ask[0].layer;
  const twin = [...list].reverse().find((d) => d.project!.mold === template);
  const place = placeOf(serie, template), fresh = () => openPiece(find(template)!, {});
  const d = twin ? another(twin, at) : place ? alone(fresh()) : joined(fresh(), list, serie, find);
  if (!place) repaint(d, serie.tones[twin?.project!.tone ?? toneOf(d, serie.tones)], serie.tones[tone]);
  d.project = { ...of.project!, at, mold: template, tone };
  const name = textOf(d, lead), said = textOf(of, lead)?.text ?? serieLabel(of, serie);
  if (name) name.text = isLoud(serie.ask[0].hint) ? said.toLocaleUpperCase('es') : said;
  d.name = `${of.name} · Foto`;
  return d;
}

/** La foto completa que acompaña a `of`: una pieza o, si va partida, sus dos mitades, unidas para que la foto se mueva en las dos. */
export function pairPieces(list: Design[], p: SerieProject, find: (id: string) => AnyTemplate | undefined, foto: Foto, of: Design): Design[] {
  if (!foto.plus) return [pairPiece(list, p, find, foto.template, of)];
  return linkPieces([foto.template, foto.plus].map((mold, i) => {
    const d = openPiece(find(mold)!, {});
    d.project = { ...of.project!, at: of.project!.at + 0.5 + i / 4, mold, tone: of.project!.tone ?? 0 };
    d.name = `${of.name} · Foto`;
    return d;
  }), 'set', true).map(alone);
}

/** El dibujo de un lugar va por su cuenta: no comparte capas con las demás. */
function alone(d: Design) {
  for (const l of d.layers) l.link ??= uid();
  return d;
}
/** Une una pieza de un molde nuevo con las demás: lo que se llama igual es lo mismo, y toma la letra si se le cambió. */
function joined(d: Design, list: Design[], serie: Serie, find: (id: string) => AnyTemplate | undefined): Design {
  for (const l of d.layers) {
    const same = (x: Design) => x.layers.find((y) => y.type === l.type && y.name === l.name);
    const from = [...list].reverse().find((x) => same(x)?.link), twin = from && same(from);
    l.link = twin?.link ?? uid();
    // una foto es siempre de su pieza
    if (twin?.own || isOwn(l.name, serie) || l.type === 'image') l.own = true;
    if (l.type !== 'text' || twin?.type !== 'text') continue;
    // cada molde tiene su letra: solo pasa la que eligió la persona
    const t = find(from!.project!.mold ?? ''), born = t && same(openPiece(t, {}));
    if (born?.type === 'text' && (born.font !== twin.font || born.weight !== twin.weight)) Object.assign(l, { font: twin.font, weight: twin.weight });
  }
  return d;
}
export const isOwn = (name: string, serie: Serie) => name === serie.count || name === 'Ritmo' || name === 'Frase' || serie.ask.some((a) => a.layer === name);

/** Las muestras de una colección quedan unidas de una vez, aunque se abra solo la primera. */
export function linkSerie(pieces: Design[], serie: Serie) {
  linkPieces(pieces.filter((d) => !placeOf(serie, d.project?.mold)), 'serie');
  for (const l of pieces.flatMap((d) => d.layers)) {
    l.link ??= uid();
    if (isOwn(l.name, serie)) l.own = true;
  }
  return pieces;
}

/** Cómo se llama la pieza en la tira: lo primero que se preguntó. */
export const serieLabel = (d: Design, serie: Serie) => {
  const said = textOf(d, serie.ask[0].layer)?.text.replace(/\s+/g, ' ').trim();
  if (!said && isPair(d, serie)) return `Foto, ${placeOf(serie, d.project?.mold)?.label ?? ''}`;
  return said ? (isPair(d, serie) ? `Foto, ${said}` : said) : d.name.split(' · ').at(-1)!;
};

/* ---------- ritmo ---------- */

/** Kilómetros escritos como «21,1 km», «10K» o «42.195». */
const kmOf = (s: string) => Number(s.replace(',', '.').match(/\d+(\.\d+)?/)?.[0] ?? NaN);
/** Segundos de «1:58:40» o «52:10». */
function secondsOf(s: string) {
  const parts = s.trim().match(/^(?:(\d{1,2}):)?([0-5]?\d|\d{2,3}):([0-5]\d)$/);
  return parts ? Number(parts[1] ?? 0) * 3600 + Number(parts[2]) * 60 + Number(parts[3]) : NaN;
}
/** Minutos por kilómetro, «5:37», o nada si falta un dato. */
export function paceOf(distance: string, time: string): string | undefined {
  const s = Math.round(secondsOf(time) / kmOf(distance));
  return Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : undefined;
}
