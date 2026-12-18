// Un marco que recorre todo un juego: cada pieza lleva solo los lados que quedan afuera. Aquí se sabe qué lados le tocan a cada una.
import type { Lado } from './vias';

/** Dónde va la pieza, por los lados que le toca enmarcar. La primera es la de siempre; nunca se quita una ni se le cambia el `id`. */
export const PUESTOS = {
  sola: { label: 'Los cuatro lados', lados: ['arr', 'der', 'aba', 'izq'] },
  'arr-izq': { label: 'Arriba, izquierda', lados: ['arr', 'izq'] }, arr: { label: 'Arriba', lados: ['arr'] }, 'arr-der': { label: 'Arriba, derecha', lados: ['arr', 'der'] },
  izq: { label: 'Izquierda', lados: ['izq'] }, medio: { label: 'Al medio, sin marco', lados: [] }, der: { label: 'Derecha', lados: ['der'] },
  'aba-izq': { label: 'Abajo, izquierda', lados: ['aba', 'izq'] }, aba: { label: 'Abajo', lados: ['aba'] }, 'aba-der': { label: 'Abajo, derecha', lados: ['aba', 'der'] },
  'fila-izq': { label: 'Empieza la fila', lados: ['arr', 'aba', 'izq'], tipo: 'En una sola fila' }, fila: { label: 'Sigue la fila', lados: ['arr', 'aba'], tipo: 'En una sola fila' }, 'fila-der': { label: 'Termina la fila', lados: ['arr', 'der', 'aba'], tipo: 'En una sola fila' },
  'col-arr': { label: 'Empieza la columna', lados: ['arr', 'der', 'izq'], tipo: 'En una sola columna' }, col: { label: 'Sigue la columna', lados: ['der', 'izq'], tipo: 'En una sola columna' }, 'col-aba': { label: 'Termina la columna', lados: ['der', 'aba', 'izq'], tipo: 'En una sola columna' },
} as const satisfies Record<string, { label: string; lados: readonly Lado[]; tipo?: string }>;
export type Puesto = keyof typeof PUESTOS;
export const ladosDe = (p: string | undefined): readonly Lado[] => PUESTOS[p && Object.hasOwn(PUESTOS, p) ? (p as Puesto) : 'sola'].lados;

/** Qué le toca a cada casilla de un rectángulo, en el orden en que se lee. */
export function borde(columnas: number, filas: number): Puesto[] {
  return Array.from({ length: columnas * filas }, (_, i) => {
    const x = i % columnas, y = Math.floor(i / columnas), van: Record<Lado, boolean> = { arr: !y, der: x === columnas - 1, aba: y === filas - 1, izq: !x };
    return (Object.keys(PUESTOS) as Puesto[]).find((p) => (Object.keys(van) as Lado[]).every((l) => van[l] === (PUESTOS[p].lados as readonly Lado[]).includes(l)))!;
  });
}
/** Si estas piezas, en orden, cierran un marco, de cuántas columnas es. Adentro puede ir cualquier otra cosa (`undefined`). */
export function columnasDeBorde(puestos: readonly (string | undefined)[]): number | undefined {
  for (let c = 1; c <= puestos.length; c++) if (puestos.length % c === 0 && borde(c, puestos.length / c).every((p, i) => p === (puestos[i] ?? 'medio')) && puestos.some(Boolean)) return c;
  return undefined;
}
