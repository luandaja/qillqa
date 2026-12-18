// Una plantilla que se configura: en vez de una por paisaje, por camino y por clima, es una sola con opciones. Lo elegido queda en la
// pieza (`Design.ajustes`), así que se puede cambiar cuando sea. Sumar una opción es agregarla a la lista de la plantilla.
import type { Made } from '../botones/templates/kit';
import type { Design } from '../botones/model';
import { plain } from '../texto';
import type { Via } from './vias';

export interface Opcion { id: string; label: string; /** Si hay muchas, en qué grupo se muestra («Especiales»). Las que no dicen van primero. */ tipo?: string }
export interface Ajuste {
  id: string; label: string;
  /** La primera es la de siempre. Nunca se quita una ni se le cambia el `id`: hay piezas guardadas con él. */
  opciones: readonly Opcion[];
  /** En qué pestaña del panel va. */
  grupo: string;
  /** Cambia en todas las piezas de la ruta, si no se dice otra cosa. */
  todas?: boolean;
  /** Se elige mirando cómo queda, no por su nombre. */
  cara?: boolean;
  /** Cuándo se puede elegir: un puente no lleva túnel. Si no, no se muestra y lo elegido espera guardado. */
  si?: (v: Valores) => boolean;
  /** Lo mismo, en palabras: dónde no va. */
  salvo?: string;
}
export type Valores = Record<string, string>;
export interface Ajustes { lista: readonly Ajuste[]; /** Cómo se llama su panel. */ titulo?: string; /** Lo que se puede escribir para encontrarla, además de sus opciones. */ dice?: string; make: (v: Valores, via: Via) => Made }

/** Todos los ajustes con un valor que existe: lo que falta o no se conoce (una versión más nueva, un enlace tocado) toma el de siempre. */
export const completos = ({ lista }: Pick<Ajustes, 'lista'>, v: Valores = {}): Valores =>
  Object.fromEntries(lista.map(({ id, opciones }) => [id, Object.hasOwn(v, id) && opciones.some((o) => o.id === v[id]) ? v[id] : opciones[0].id]));
/** El nombre de la opción elegida. */
export const opcion = ({ lista }: Pick<Ajustes, 'lista'>, id: string, v: Valores) => { const a = lista.find((x) => x.id === id); return (a?.opciones.find((o) => o.id === v[id]) ?? a?.opciones[0])?.label ?? ''; };
/** Con qué se encuentra en el buscador. */
export const palabras = (a: Pick<Ajustes, 'lista' | 'dice'>) => [a.dice ?? '', ...a.lista.flatMap((x) => x.opciones.map((o) => o.label))].join(' ');

/** Las opciones que nombra lo que se buscó: con «lluvia en la puna», la plantilla sale así. */
export function pedidos(a: Pick<Ajustes, 'lista'>, texto: string): Valores {
  const { lista } = a, v = nombrados(lista, texto), todo = completos(a, v);
  return Object.fromEntries(Object.entries(v).filter(([id]) => lista.find((x) => x.id === id)?.si?.(todo) ?? true));
}
function nombrados(lista: readonly Ajuste[], texto: string): Valores {
  const dichas = new Set(plain(texto).split(/[^a-z0-9]+/).filter((w) => w.length > 2)), de = (s: string) => plain(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  return Object.fromEntries(lista.flatMap((a) => { const o = a.opciones.slice(1).map((x) => ({ x, n: de(x.label).filter((w) => dichas.has(w)).length / de(x.label).length })).filter((y) => y.n >= 0.5).sort((p, q) => q.n - p.n)[0]; return o ? [[a.id, o.x.id]] : []; }));
}

const CORTO = /^[\w-]{1,40}$/;
/** Lo que llega de un enlace o de una copia: solo claves y valores cortos. Qué existe lo mira `completos`. */
export function limpiarAjustes(x: unknown): Design['ajustes'] {
  const o = x as { de?: unknown; via?: unknown; v?: unknown } | null;
  if (typeof o !== 'object' || o === null || typeof o.de !== 'string' || !CORTO.test(o.de)) return;
  const v = typeof o.v === 'object' && o.v !== null && !Array.isArray(o.v) ? Object.entries(o.v).filter((e): e is [string, string] => CORTO.test(e[0]) && e[0] !== '__proto__' && typeof e[1] === 'string' && CORTO.test(e[1])).slice(0, 24) : [];
  return { de: o.de, ...(typeof o.via === 'string' && CORTO.test(o.via) ? { via: o.via } : {}), v: Object.fromEntries(v) };
}
