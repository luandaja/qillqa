// Cómo se le dice a un agente que algo no se pudo: qué campo, qué pasó y qué valores hay. Nada se corrige en silencio.

export interface Falla { /** Posición de la operación en la lista, desde 0. */ op?: number; campo?: string; problema: string; opciones?: string }
export class Fallas extends Error {
  constructor(public lista: Falla[]) { super(lista.map((f) => f.problema).join(' ')); }
}
export const falla = (problema: string, campo?: string, opciones?: string): never => { throw new Fallas([{ ...(campo ? { campo } : {}), problema, ...(opciones ? { opciones } : {}) }]); };

export type Obj = Record<string, unknown>;
export const esObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Lo que llegó, en corto y en una línea: puede ser cualquier cosa. */
export const corto = (v: unknown) => { const s = JSON.stringify(v) ?? String(v); return s.length > 60 ? `${s.slice(0, 57)}…` : s; };

const PROHIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);
const HONDO = 8;
/** Rechaza claves que tocan el prototipo y anidados sin fin, antes de mirar nada más. */
export function sano(v: unknown, hondo = 0): void {
  if (typeof v !== 'object' || v === null) return;
  if (hondo > HONDO) falla('Hay demasiados niveles anidados.');
  for (const k of Object.keys(v)) {
    if (PROHIBIDAS.has(k)) falla(`La clave «${k}» no se acepta.`);
    sano((v as Obj)[k], hondo + 1);
  }
}

/** Solo las claves conocidas: una mal escrita se dice en vez de ignorarse. */
export function soloClaves(o: Obj, claves: readonly string[], donde: string) {
  const otra = Object.keys(o).filter((k) => !claves.includes(k));
  if (otra.length) throw new Fallas(otra.map((campo) => ({ campo, problema: `${donde} no lleva «${campo.slice(0, 40)}».`, opciones: claves.join(', ') })));
}

export function numero(v: unknown, campo: string, min: number, max: number): number {
  if (typeof v !== 'number' || !Number.isFinite(v)) return falla(`«${campo}» tiene que ser un número; llegó ${corto(v)}.`, campo, `de ${min} a ${max}`);
  if (v < min || v > max) return falla(`«${campo}» se sale de rango: ${v}.`, campo, `de ${min} a ${max}`);
  return v;
}

// saltos de línea sí; otros controles y los que cambian el sentido de lectura, no: esconden lo que de verdad dice un texto
const RAROS = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/;
export function texto(v: unknown, campo: string, max: number): string {
  if (typeof v !== 'string') return falla(`«${campo}» tiene que ser un texto; llegó ${corto(v)}.`, campo);
  if (v.length > max) return falla(`«${campo}» es muy largo: ${v.length} letras.`, campo, `hasta ${max}`);
  if (RAROS.test(v)) return falla(`«${campo}» tiene caracteres de control.`, campo);
  return v;
}
const HEX = /^#[0-9a-f]{6}$/i;
export const color = (v: unknown, campo: string): string => (typeof v === 'string' && HEX.test(v) ? v.toLowerCase() : falla(`«${campo}» tiene que ser un color como #b3124c; llegó ${corto(v)}.`, campo));

/** Uno de la lista; si no, las opciones más parecidas (todas, si son pocas). */
export function unaDe<T extends string>(v: unknown, lista: readonly T[], campo: string): T {
  return typeof v === 'string' && (lista as readonly string[]).includes(v) ? (v as T) : falla(`«${campo}» no puede ser ${corto(v)}.`, campo, parecidas(v, lista));
}
const trozos = (s: string) => { const t = s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); return new Set(Array.from({ length: Math.max(0, t.length - 1) }, (_, i) => t.slice(i, i + 2))); };
export function parecidas(v: unknown, lista: readonly string[], cuantas = 12): string {
  if (lista.length <= 40) return lista.join(', ');
  const de = trozos(typeof v === 'string' ? v.slice(0, 80) : ''), cerca = lista.map((x) => { const t = trozos(x); return { x, n: [...t].filter((y) => de.has(y)).length / Math.max(1, t.size + de.size) }; }).filter((x) => x.n > 0);
  return cerca.sort((a, b) => b.n - a.n).slice(0, cuantas).map((x) => x.x).join(', ');
}
