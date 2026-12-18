// Rehacer una pieza con otras opciones sin perder lo que la persona le puso. Se compara con lo que traía la plantilla: lo que ella cambió
// se queda; lo demás toma lo nuevo. Todas las capas salen con otro id, así el cambio no se pasa solo a las demás piezas del proyecto.
import { uid, type Design, type Layer, type TextLayer } from '../botones/model';
import { fitsIn, isAreaTemplate, type AnyTemplate, type Template } from '../botones/templates/engine';
import { completos, type Ajustes, type Valores } from './ajustes';
import { openPiece } from './proyecto';
import { RECTA, viaOf, type Via } from './vias';

type Bolsa = Record<string, unknown>;
const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const como = (list: Layer[], l: Layer) => list.find((x) => x.type === l.type && x.name === l.name);
/** Lo que, si la persona lo cambió, se queda aunque la plantilla traiga otra cosa. La posición no: la acomoda la plantilla. */
const SUYO = new Set(['text', 'font', 'weight', 'color', 'fill', 'stroke', 'strokeColor', 'opacity', 'photo', 'filter', 'surface']);

/** Por dónde va el camino de una pieza, sea de una plantilla con opciones o de las otras rutas. */
export const viaDe = (d: Design): Via => viaOf(d.ajustes?.via ?? d.project?.via);

/** Pone en `d` las capas de `next`, que es la misma plantilla que `born` con otras opciones. */
export function rearmar(d: Design, born: Design, next: Design) {
  // una pieza hecha con un dibujo anterior de la plantilla: su paisaje se cambia entero y quedan los textos
  const drawn = born.layers.filter((l) => l.type === 'shape'), old = drawn.filter((l) => como(d.layers, l)).length < drawn.length / 2, usadas = new Set<Layer>();
  const layers = next.layers.flatMap((l): Layer[] => {
    const mine = como(d.layers, l), was = como(born.layers, l);
    if (!mine) return was && !old ? [] : [{ ...l, link: uid() }];
    if (!was && !mine.hidden) return [{ ...l, link: uid() }];
    usadas.add(mine);
    if (!was || old) {
      // estaba guardada: vuelve con lo suyo
      if (mine.type === 'image' && mine.photo) return [{ ...mine, id: uid(), hidden: false }];
      Object.assign(l, { link: mine.link ?? uid(), own: mine.own, ...(was ? { hidden: mine.hidden } : {}) });
      if (l.type === 'text' && mine.type === 'text') Object.assign(l, { text: mine.text, ...(was ? {} : { font: mine.font, weight: mine.weight }) });
      return [l];
    }
    const a = mine as unknown as Bolsa, w = was as unknown as Bolsa, b = l as unknown as Bolsa, size = b.size;
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (k === 'id' || (!igual(w[k], b[k]) && (igual(a[k], w[k]) || !SUYO.has(k)))) continue;
      if (a[k] === undefined) delete b[k]; else b[k] = structuredClone(a[k]);
    }
    if (l.type === 'text' && mine.type === 'text' && was.type === 'text' && !igual(size, was.size)) l.size = Number(size) * (mine.size / was.size);
    return [l];
  });
  const resto = d.layers.filter((m) => !usadas.has(m)).flatMap((m): Layer[] => {
    const was = como(born.layers, m);
    if (!was || como(next.layers, m)) return old && m.type === 'shape' ? [] : [{ ...m, id: uid() }];
    // ya no va en esta versión: si trae algo de la persona se guarda sin verse, para cuando vuelva
    const suya = (m.type === 'image' && m.photo) || (m.type === 'text' && was.type === 'text' && m.text !== was.text);
    return suya ? [{ ...m, id: uid(), hidden: true }] : [];
  });
  if (old || igual(d.bg, born.bg)) d.bg = next.bg;
  d.layers = [...layers, ...resto];
}

/** Con un solo dato (los kilómetros sin la altura), va al centro y sin el punto que los separa. */
export function acomodarDatos(d: Design) {
  const texto = (n: string) => d.layers.find((l): l is TextLayer => l.type === 'text' && l.name === n && !l.hidden), km = texto('Distancia'), alto = texto('Altura'), punto = d.layers.find((l) => l.type === 'shape' && l.name === 'Punto');
  if (!km || !alto || !punto || (km.text.trim() && alto.text.trim())) return;
  punto.hidden = true;
  for (const l of [km, alto]) if (l.text.trim()) { delete l.align; l.x = punto.x; }
}

type ConAjustes = Template & { ajustes: Ajustes };
/** La plantilla de una pieza que se puede configurar; nada si no es una de esas o si ya se pasó a otra medida. */
export function configurable(d: Design | undefined, find: (id: string) => AnyTemplate | undefined): ConAjustes | undefined {
  const t = d?.ajustes && find(d.ajustes.de);
  return t && !isAreaTemplate(t) && t.ajustes && fitsIn(t, d!.shape) && !d!.frame ? (t as ConAjustes) : undefined;
}
export const valoresDe = (d: Design, t: ConAjustes): Valores => completos(t.ajustes, d.ajustes?.v);

/** Cambia opciones de una pieza. Devuelve si algo cambió. */
export function configurar(d: Design, t: ConAjustes, cambios: Valores, via: Via = viaDe(d)): boolean {
  const eran = valoresDe(d, t), v = completos(t.ajustes, { ...eran, ...cambios }), era = viaDe(d);
  if (via === era && igual(eran, v)) return false;
  const hecha = (x: Valores, por: Via) => openPiece(t, { on: d.shape, via: por, ajustes: x });
  rearmar(d, hecha(eran, era), hecha(v, via));
  d.ajustes = { de: t.id, ...(via === RECTA ? {} : { via }), v };
  if (d.project) delete d.project.via;
  acomodarDatos(d);
  return true;
}
/** De unos cambios, los que valen para toda la ruta. */
export const deTodas = (t: ConAjustes, cambios: Valores): Valores => Object.fromEntries(Object.entries(cambios).filter(([k]) => t.ajustes.lista.some((a) => a.id === k && a.todas)));
export type { ConAjustes };
