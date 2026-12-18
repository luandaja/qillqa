// Datos vivos: al confirmar un cambio, cada capa que depende de un dato se pone al día. No usa internet ni el navegador.
import { TECHS } from '../../productos/catalogo';
import { techOf, type Design, type Layer, type ShapeLayer, type TextLayer } from '../model';
import { QR } from './codigo';
import { LETRA } from './letra';
import { RUTA } from './ruta';
import type { Aviso, Dicho, Lectores, Tipo } from './registro';
import type { Vivo, VivoDato, VivoRuta } from './tipos';

export type { Aviso } from './registro';
export type { Vivo, VivoDato, VivoLetra, VivoQR, VivoRuta, DatosRuta, Calculada } from './tipos';

export { escribir, escritos, esLetra, ponEscrito, type CapaLetra, type Escrito } from './letra';

/** Los que se dibujan. Uno nuevo se suma aquí. */
const TIPOS: Record<string, Tipo<any>> = { ruta: RUTA, qr: QR, letra: LETRA };
const tipoDe = (l: Layer): Tipo<Vivo> | undefined => (l.type === 'shape' && l.vivo && Object.hasOwn(TIPOS, l.vivo.tipo) ? TIPOS[l.vivo.tipo] : undefined);

type Pieza = Pick<Design, 'layers' | 'shape' | 'tech'>;

/* ---------- los datos del diseño ---------- */

const LLAVE = /\{([\w-]{1,40})\}/g;
const enLinea = (s: string) => s.replace(/\s+/g, ' ').trim();
/** Lo que da cada dato vivo con la clave `de`. */
const valoresDe = (d: Pieza, de: string) => {
  for (const l of d.layers) { const t = tipoDe(l); if (t?.valores && t.clave?.(l.vivo!) === de) return t.valores(l.vivo!); }
};
/** Pone los `{datos}`: primero los textos con ese `dato`, después lo que dan las rutas. Uno que no existe se deja escrito. */
export const dichoEn = (d: Pieza): Dicho => (forma) => forma.replace(LLAVE, (whole, k: string) => {
  const l = d.layers.find((x): x is TextLayer => x.type === 'text' && x.dato === k);
  if (l) return enLinea(l.text);
  for (const x of d.layers) { const t = tipoDe(x), v = t?.valores?.(x.vivo!); if (v && Object.hasOwn(v, k)) return v[k] ?? ''; }
  return whole;
});
/** Lo que debería decir un texto que sale de un dato; nada si falta algo. */
export function textoVivo(d: Pieza, v: VivoDato): string | undefined {
  const values = valoresDe(d, v.de);
  if (!values) return;
  let gap = false;
  const said = v.forma.replace(LLAVE, (_w, k: string) => { const dice = Object.hasOwn(values, k) ? values[k] : undefined; if (dice === undefined) gap = true; return dice ?? ''; });
  return gap ? undefined : v.mayus ? said.toLocaleUpperCase('es') : said;
}

/* ---------- poner al día ---------- */

/** Textos y dibujos al día con sus datos, en el lugar. Lo que la persona escribió a mano no se toca. */
export function refrescar<T extends Pieza>(d: T): T {
  if (!d.layers.some((l) => l.vivo)) return d;
  for (const l of d.layers) {
    if (l.type !== 'text' || l.vivo?.tipo !== 'dato') continue;
    const v = l.vivo, said = textoVivo(d, v);
    if (said === undefined) { if (!valoresDe(d, v.de) || l.hidden || v.falta || l.text !== v.text) continue; l.hidden = true; v.falta = true; continue; }
    if (v.falta) { l.hidden = false; delete v.falta; }
    if (l.text === v.text && said !== v.text) l.text = v.text = said;
  }
  const dicho = dichoEn(d), minimo = TECHS[techOf(d)].line;
  for (const l of d.layers) {
    const t = tipoDe(l);
    if (!t || l.type !== 'shape') continue;
    // un dato raro (de un enlace o de una versión anterior) deja el dibujo que había: no puede impedir que el diseño, o el editor, abra
    try {
      t.ajustar?.(l);
      const now = t.firma(l, l.vivo!, minimo, dicho);
      if (l.drawing && l.vivo!.dice === now) continue;
      t.dibujar(l, l.vivo!, minimo, dicho);
      l.vivo!.dice = now;
    } catch (e) { console.error(`No se pudo dibujar «${l.name}».`, e); }
  }
  return d;
}

/** Textos que la persona cambió a mano y ya no dicen lo que da el dato, con lo que dirían. */
export const tocados = (d: Pieza, clave: string) => d.layers.flatMap((l) => {
  if (l.type !== 'text' || l.vivo?.tipo !== 'dato' || l.vivo.de !== clave || l.hidden || l.text === l.vivo.text) return [];
  const said = textoVivo(d, l.vivo);
  return said !== undefined && said !== l.text ? [{ capa: l, dice: said }] : [];
});
/** Le devuelve su texto al dato: desde aquí vuelve a cambiar solo. */
export function soltar(l: TextLayer, dice: string) { if (l.vivo?.tipo === 'dato') l.text = l.vivo.text = dice; }

/* ---------- rutas del diseño ---------- */

export type CapaRuta = ShapeLayer & { vivo: VivoRuta };
export const esRuta = (l: Layer): l is CapaRuta => l.type === 'shape' && l.vivo?.tipo === 'ruta';
export const rutasDe = (d: Pieza) => [...new Set(d.layers.filter(esRuta).map((l) => l.vivo.clave))];
export const capasRuta = (d: Pieza, clave: string) => d.layers.filter(esRuta).filter((l) => l.vivo.clave === clave);

/* ---------- avisos ---------- */

export function avisosDe(d: Design, l: Layer): Aviso[] {
  const t = tipoDe(l);
  return t?.avisos && l.type === 'shape' ? t.avisos(l, l.vivo!, d, TECHS[techOf(d)], dichoEn(d)) : [];
}

/* ---------- lo que llega de afuera ---------- */

const obj = (v: unknown) => (typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : undefined);
const LEE: Lectores = {
  num: (v, min, max) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : undefined),
  str: (v, max) => (typeof v === 'string' ? v.slice(0, max) : ''),
  obj,
};
export const DATO = /^[\w-]{1,40}$/;
/** El dato vivo de una capa, validado. Uno que esta versión no conoce: nada (la capa queda con su último dibujo). */
export function limpiarVivo(x: unknown, type: Layer['type']): Vivo | undefined {
  const o = obj(x);
  if (!o || typeof o.tipo !== 'string') return;
  const dice = typeof o.dice === 'string' ? { dice: o.dice.slice(0, 1000) } : {};
  if (type === 'text') {
    if (o.tipo !== 'dato' || !DATO.test(LEE.str(o.de, 41))) return;
    const en = (['inicio', 'fin', 'cima'] as const).find((a) => a === o.en);
    return { tipo: 'dato', de: o.de as string, forma: LEE.str(o.forma, 120), text: LEE.str(o.text, 400), ...(o.mayus === true ? { mayus: true } : {}), ...(en ? { en } : {}), ...(o.falta === true ? { falta: true } : {}) };
  }
  if (type !== 'shape' || !Object.hasOwn(TIPOS, o.tipo)) return;
  const v = TIPOS[o.tipo].limpiar(o, LEE);
  return v && { ...v, ...dice };
}
/** ¿Es de un tipo que esta versión sabe leer? */
export const conocido = (x: unknown) => { const t = obj(x)?.tipo; return t === 'dato' || (typeof t === 'string' && Object.hasOwn(TIPOS, t)); };
