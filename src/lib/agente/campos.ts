// Lo que un agente puede cambiar de una capa, y cómo se valida: se arma la capa como quedaría, pasa por el mismo filtro que un
// diseño recibido por enlace (`cleanLayer`) y, si el filtro tuvo que corregir algo de lo pedido, no se aplica y se dice qué.
import { assetOf } from '../botones/assets';
import { paletteInks } from '../botones/recolor';
import { FIGURES, FONTS, MASKS, MODES, PATTERNS, type Design, type Layer, type LayerType } from '../botones/model';
import { moveLayer } from '../botones/group';
import { cleanBg, cleanLayer } from '../botones/share';
import { esLetra, escribir } from '../botones/vivos';
import { maxDe } from '../botones/vivos/letra';
import { LETRAS_PLUMON } from '../plumon/texto';
import { admiteDibujo, OPS_CAPA } from '../plumon/capa';
import { PLUMONES } from '../plumon/tipos';
import { corto, esObj, falla, parecidas, texto, Fallas, type Falla, type Obj } from './fallas';

const COMUNES = ['name', 'x', 'y', 'rot', 'hidden', 'opacity'];
/** Por tipo: lo que se puede cambiar. Ni ids, ni fotos, ni candados, ni datos vivos, ni trazos. */
export const CAMPOS: Record<LayerType, readonly string[]> = {
  text: [...COMUNES, 'text', 'font', 'weight', 'size', 'color', 'spacing', 'align', 'maxW', 'curve', 'corner', 'outline', 'outlineColor', 'shadow', 'shadowColor', 'shadowX', 'shadowY', 'shadowBlur', 'gradient', 'fill2', 'op', 'plumon'],
  shape: [...COMUNES, 'figure', 'w', 'h', 'filled', 'fill', 'stroke', 'strokeColor', 'dash', 'gradient', 'fill2', 'points', 'inner', 'surface', 'grain', 'op', 'plumon'],
  image: [...COMUNES, 'w', 'flip', 'mask', 'filter', 'tint', 'surface', 'grain', 'illo', 'op', 'plumon'],
};
/** Con `null` se quitan. */
const OPCIONALES = new Set(['align', 'maxW', 'corner', 'shadowX', 'shadowY', 'shadowBlur', 'gradient', 'fill2', 'dash', 'points', 'inner', 'surface', 'grain', 'tint', 'illo', 'op', 'plumon']);
const TIPO: Record<LayerType, string> = { text: 'texto', shape: 'figura', image: 'imagen' };

export const LETRAS = [...FONTS.map((f) => f.family as string), ...LETRAS_PLUMON.map((f) => f.family)];
const PESOS = new Map<string, readonly number[]>(FONTS.map((f) => [f.family, f.weights]));
const LISTAS: Record<string, readonly string[]> = {
  font: LETRAS, figure: Object.keys(FIGURES), pattern: Object.keys(PATTERNS), align: ['left', 'right'], op: Object.keys(OPS_CAPA), plumon: Object.keys(PLUMONES),
  'mask.shape': Object.keys(MASKS), 'filter.mode': Object.keys(MODES), 'surface.kind': ['gradient', 'pattern'], 'surface.pattern': Object.keys(PATTERNS),
};

const igual = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
/** Lo que se pidió y no quedó igual al pasar por el filtro, con su camino (`mask.size`). */
function distintos(quiere: Obj, quedo: unknown, camino = ''): Falla[] {
  return Object.entries(quiere).flatMap(([k, v]): Falla[] => {
    const campo = camino + k, dio = esObj(quedo) && Object.hasOwn(quedo, k) ? quedo[k] : undefined;
    if (esObj(v)) return esObj(dio) ? distintos(v, dio, `${campo}.`) : [{ campo, problema: `«${campo}» no se puede poner así en esta capa.`, ...(LISTAS[`${campo}.kind`] ? { opciones: `kind: ${LISTAS[`${campo}.kind`].join(', ')}` } : {}) }];
    if (igual(v, dio)) return [];
    const lista = LISTAS[campo];
    if (lista) return [{ campo, problema: `«${campo}» no puede ser ${corto(v)}.`, opciones: parecidas(v, lista) + (campo === 'align' ? '; al centro, null' : '') }];
    if (typeof v === 'number' && typeof dio === 'number') return [{ campo, problema: `«${campo}» no puede ser ${v}.`, opciones: `lo más cerca que se puede es ${dio}` }];
    if (typeof dio === 'string' && dio.startsWith('#')) return [{ campo, problema: `«${campo}» tiene que ser un color como #b3124c; llegó ${corto(v)}.` }];
    return [{ campo, problema: `«${campo}» no acepta ${corto(v)}${dio === undefined ? ' en esta capa' : ''}.`, ...(dio !== undefined ? { opciones: `un valor como ${corto(dio)}` } : {}) }];
  });
}
const junta = (a: unknown, b: Obj): Obj => {
  const out: Obj = esObj(a) ? structuredClone(a) : {};
  for (const [k, v] of Object.entries(b)) out[k] = esObj(v) ? junta(out[k], v) : v;
  return out;
};

/** ¿Ese relleno (o una parte del dibujo) es una foto? */
const conFoto = (v: unknown): boolean => esObj(v) && (v.kind === 'photo' || conFoto(v.accent) || conFoto(v.body));
/** Cambia `l` en el lugar, o tira `Fallas` sin haber tocado nada. `d` es el diseño donde está. */
export function parchar(d: Design, l: Layer, pedido: Obj) {
  const cambios = { ...pedido }, libres = CAMPOS[l.type], fallas: Falla[] = [];
  // una palabra bordada o tejida se escribe como cualquier texto
  if (esLetra(l) && cambios.text !== undefined) {
    const { clave } = l.vivo, fija = d.layers.find((x) => x.locked && esLetra(x) && x.vivo.clave === clave);
    if (fija) falla(`Esa palabra también está en «${fija.name.slice(0, 40)}», que tiene candado: la persona la fijó.`, 'text');
    const dice = texto(cambios.text, 'text', maxDe(l.vivo));
    delete cambios.text;
    if (!Object.keys(cambios).length) return escribir(d.layers, l.vivo.clave, dice);
    parchar(d, l, cambios);
    return escribir(d.layers, l.vivo.clave, dice);
  }
  for (const k of Object.keys(cambios)) if (!libres.includes(k)) fallas.push({ campo: k, problema: `Una capa de ${TIPO[l.type]} no lleva «${k.slice(0, 40)}», o no se puede cambiar.`, opciones: libres.join(', ') });
  if (fallas.length) throw new Fallas(fallas);
  if (typeof cambios.text === 'string') texto(cambios.text, 'text', 400);
  if (typeof cambios.name === 'string') texto(cambios.name, 'name', 80);
  if ((cambios.op ?? cambios.plumon) && !admiteDibujo(d)) fallas.push({ campo: cambios.op ? 'op' : 'plumon', problema: 'Aquí la Cricut no dibuja con plumón: solo en cartas y láminas.' });

  const quita = Object.keys(cambios).filter((k) => cambios[k] === null), pone = Object.fromEntries(Object.entries(cambios).filter(([, v]) => v !== null));
  for (const k of quita) if (!OPCIONALES.has(k)) fallas.push({ campo: k, problema: `«${k}» no se puede quitar con null.`, opciones: 'uno que mide algo (borde, sombra, curva) se apaga con 0' });
  for (const k of ['surface', 'illo'] as const) if (k in cambios && conFoto((l as unknown as Obj)[k])) fallas.push({ campo: k, problema: 'Ese relleno es una foto de la persona: solo ella la cambia.' });
  if (l.type === 'image' && pone.tint !== undefined && !assetOf(l.photo)?.recolor) fallas.push({ campo: 'tint', problema: 'Este dibujo no se puede teñir: solo los de una tinta.' });
  if (l.type === 'text') pesar(pone, l.font, l.weight, fallas);
  // el relleno se ve mal a medias: con tejido o degradado nuevo, lo que falte sale de los valores de siempre
  const futura = junta(l, pone), limpia = cleanLayer(futura, new Set()) as unknown as Obj | undefined;
  if (!limpia) throw new Fallas([{ problema: 'No se pudo leer la capa.' }]);
  fallas.push(...distintos(pone, limpia));
  if (fallas.length) throw new Fallas(fallas);

  const antes = { x: l.x, y: l.y }, en = l as unknown as Obj;
  for (const k of quita) delete en[k];
  for (const [k, v] of Object.entries(pone)) en[k] = esObj(v) ? junta(en[k], soloDe(limpia[k] as Obj, v, en[k] === undefined)) : limpia[k];
  if (l.type !== 'image') return;
  // el recorte va con la foto, salvo que se haya dicho dónde va
  const m = (pone.mask ?? {}) as Obj;
  if (l.mask.shape !== 'none' && (l.x !== antes.x || l.y !== antes.y)) {
    const dx = l.x - antes.x, dy = l.y - antes.y, { x, y } = l.mask;
    Object.assign(l, antes);
    moveLayer(l, dx, dy);
    if (m.x !== undefined) l.mask.x = x;
    if (m.y !== undefined) l.mask.y = y;
  }
  if (l.filter.mode === 'palette' && !l.filter.inks) l.filter.inks = paletteInks(d, l.id);
}
/** De lo ya validado, solo lo pedido; si la parte es nueva, entera (con lo que el filtro completó). */
const soloDe = (limpio: Obj, pedido: Obj, nuevo: boolean): Obj => (nuevo ? limpio : Object.fromEntries(Object.entries(pedido).map(([k, v]) => [k, esObj(v) ? soloDe((limpio[k] ?? {}) as Obj, v, false) : limpio[k]])));

/** Cada letra trae sus pesos: uno que no tiene se vería distinto en cada equipo. */
function pesar(pone: Obj, letra: string, peso: number, fallas: Falla[]) {
  if (pone.font === undefined && pone.weight === undefined) return;
  const hay = PESOS.get((pone.font ?? letra) as string);
  if (!hay) return;
  if (pone.weight === undefined) { if (!hay.includes(peso)) pone.weight = [...hay].sort((a, b) => Math.abs(a - peso) - Math.abs(b - peso))[0]; return; }
  if (!hay.includes(pone.weight as number)) fallas.push({ campo: 'weight', problema: `«${corto(pone.font ?? letra)}» no trae el peso ${corto(pone.weight)}.`, opciones: hay.join(', ') });
}

const FONDO = ['kind', 'a', 'b', 'c', 'angle', 'pattern', 'tile', 'rot', 'alpha', 'grain'];
export const CAMPOS_FONDO = FONDO;
export function parcharFondo(d: Design, cambios: Obj) {
  const malas = Object.keys(cambios).filter((k) => !FONDO.includes(k));
  if (malas.length) throw new Fallas(malas.map((campo) => ({ campo, problema: `El fondo no lleva «${campo.slice(0, 40)}».`, opciones: FONDO.join(', ') })));
  const limpio = cleanBg(junta(d.bg, cambios)), fallas = distintos(cambios, limpio).map((f) => (f.campo === 'kind' ? { ...f, opciones: 'none, solid, gradient, pattern' } : f));
  if (fallas.length) throw new Fallas(fallas);
  d.bg = limpio;
}
