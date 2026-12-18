// Por dónde entra y por dónde sale la carretera de un imán de ruta. Es lo único que sabe de direcciones: los paisajes
// no las conocen, y agregar una aquí (con su trazo en `plantillas/coleccion/_paisaje.ts`) la ofrece en todos.
export type Lado = 'izq' | 'der' | 'arr' | 'aba';
export const VIAS = {
  'izq-der': { label: 'De lado a lado', lados: ['izq', 'der'] },
  'arr-aba': { label: 'De arriba abajo', lados: ['arr', 'aba'] },
  'izq-aba': { label: 'Izquierda y abajo', lados: ['izq', 'aba'] },
  'aba-der': { label: 'Abajo y derecha', lados: ['aba', 'der'] },
  'izq-arr': { label: 'Izquierda y arriba', lados: ['izq', 'arr'] },
  'arr-der': { label: 'Arriba y derecha', lados: ['arr', 'der'] },
} as const satisfies Record<string, { label: string; lados: readonly [Lado, Lado] }>;
export type Via = keyof typeof VIAS;
/** La de siempre: la que traen los diseños que no dicen otra. */
export const RECTA: Via = 'izq-der';
export const viaOf = (v: string | undefined): Via => (v && v in VIAS ? (v as Via) : RECTA);

const ORILLA: Record<Lado, string> = { izq: '1 12', der: '23 12', arr: '12 1', aba: '12 23' };
/** El recorrido dibujado en un cuadro de 24: sale solo de sus lados. */
export const trazo = (via: Via) => { const [a, b] = VIAS[via].lados; return `M${ORILLA[a]}Q12 12 ${ORILLA[b]}`; };

const FRENTE: Record<Lado, Lado> = { izq: 'der', der: 'izq', arr: 'aba', aba: 'arr' };
/** Hacia dónde se prefiere salir. */
const ANTES: Record<Lado, number> = { der: 0, aba: 1, arr: 2, izq: 3 };
const PASO: Record<Lado, readonly [number, number]> = { izq: [-1, 0], der: [1, 0], arr: [0, -1], aba: [0, 1] };
export interface Puesto { x: number; y: number; /** Por dónde sigue la carretera. */ sale: Lado; /** La carretera viene de la pieza anterior. */ sigue: boolean }
/**
 * Dónde va cada imán al armar la ruta, en casillas. Si una pieza no calza con la anterior, o su casilla está ocupada,
 * empieza una fila nueva abajo de todo: así ninguna tapa a otra.
 */
export function recorrido(vias: readonly Via[]): Puesto[] {
  const puestos: Puesto[] = [];
  vias.forEach((via, i) => {
    const [a, b] = VIAS[via].lados, prev = puestos[i - 1];
    if (prev) {
      const [dx, dy] = PASO[prev.sale], entra = FRENTE[prev.sale], x = prev.x + dx, y = prev.y + dy;
      if ((a === entra || b === entra) && !puestos.some((p) => p.x === x && p.y === y)) return void puestos.push({ x, y, sale: a === entra ? b : a, sigue: true });
    }
    // la primera de una fila se lee de izquierda a derecha: sale por la derecha o por abajo si puede
    const sale = ANTES[a] < ANTES[b] ? a : b;
    puestos.push({ x: prev ? Math.min(...puestos.map((p) => p.x)) : 0, y: prev ? Math.max(...puestos.map((p) => p.y)) + 1 : 0, sale, sigue: false });
  });
  return puestos;
}
/** Un recorrido que llena un cuadro de `columnas`: va, baja, vuelve, baja. Las piezas quedan en el orden de la carretera. */
export function serpentina(n: number, columnas: number): Via[] {
  return Array.from({ length: n }, (_, i) => {
    const fila = Math.floor(i / columnas), en = i % columnas, [atras, adelante]: [Lado, Lado] = fila % 2 ? ['der', 'izq'] : ['izq', 'der'];
    const entra = columnas === 1 || (en === 0 && fila > 0) ? 'arr' : atras, sale = columnas === 1 || (en === columnas - 1 && i < n - 1) ? 'aba' : adelante;
    return (Object.keys(VIAS) as Via[]).find((v) => (VIAS[v].lados as readonly Lado[]).includes(entra) && (VIAS[v].lados as readonly Lado[]).includes(sale))!;
  });
}
/** La carretera da la vuelta al cuadro y se cierra: por dónde va en cada casilla, en el orden en que se lee. Las de adentro no la llevan. */
export function vuelta(columnas: number, filas: number): (Via | undefined)[] {
  return Array.from({ length: columnas * filas }, (_, i) => {
    const x = i % columnas, y = Math.floor(i / columnas), izq = !x, der = x === columnas - 1, arr = !y, aba = y === filas - 1;
    if (arr || aba) return izq ? (arr ? 'aba-der' : 'arr-der') : der ? (arr ? 'izq-aba' : 'izq-arr') : 'izq-der';
    return izq || der ? 'arr-aba' : undefined;
  });
}
/** Si estas piezas, en orden, son una vuelta completa con algo adentro, de cuántas columnas es. */
export function columnasDeVuelta(vias: readonly (Via | undefined)[]): number | undefined {
  for (let c = 3; c * 3 <= vias.length; c++) if (vias.length % c === 0 && vuelta(c, vias.length / c).every((v, i) => v === vias[i])) return c;
  return undefined;
}
/** La que sigue derecho desde donde quedó la ruta. */
export function siguiente(vias: readonly Via[]): Via {
  const entra = vias.length ? FRENTE[recorrido(vias).at(-1)!.sale] : 'izq';
  return entra === 'izq' || entra === 'der' ? 'izq-der' : 'arr-aba';
}
/** El recorrido como cuadrícula, contando desde la esquina de arriba a la izquierda. */
export function plano(vias: readonly Via[]) {
  const puestos = recorrido(vias), x0 = Math.min(0, ...puestos.map((p) => p.x)), y0 = Math.min(0, ...puestos.map((p) => p.y));
  const casillas = puestos.map((p) => ({ ...p, x: p.x - x0, y: p.y - y0 }));
  return { casillas, columnas: Math.max(0, ...casillas.map((p) => p.x)) + 1, filas: Math.max(0, ...casillas.map((p) => p.y)) + 1 };
}
