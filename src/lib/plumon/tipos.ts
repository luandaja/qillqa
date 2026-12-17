// Dibujo con plumón: lo que la Cricut dibuja, corta o marca, en mm y con y hacia abajo (como el SVG).
// Un trazo es una línea abierta: el plumón baja en el primer punto y sube en el último.

export type Punto = [number, number];
export type Trazo = Punto[];

/** Lo que hace la máquina con una capa. En Design Space: Pen (dibujar), Basic Cut (cortar), Score (marcar). */
export type Operacion = 'dibujar' | 'cortar' | 'marcar';

export interface Plumon {
  id: string;
  nombre: string;
  /** Ancho de la línea en mm (lo que dice el paquete). */
  punta: number;
  /** Color de la tinta, para la vista previa. */
  tinta: string;
}

/**
 * Plumones de Cricut (help.cricut.com, «Cricut Pens», set. 2026). En la Maker, Maker 3 y Maker 4 van en la abrazadera A
 * con su adaptador; la Maker 5 usa los nuevos, con el símbolo universal. Lo blanco que se ve sobre cartulina oscura es
 * de 1,0 mm (gel opaco o acrílico): no hay plumón blanco fino.
 */
export const PLUMONES = {
  'fino-04': { id: 'fino-04', nombre: 'Fine Point 0,4 negro', punta: 0.4, tinta: '#1b1b1b' },
  'fino-azul': { id: 'fino-azul', nombre: 'Fine Point 0,4 azul', punta: 0.4, tinta: '#1f4f8f' },
  'extrafino-03': { id: 'extrafino-03', nombre: 'Extra Fine 0,3', punta: 0.3, tinta: '#1b1b1b' },
  'permanente-10': { id: 'permanente-10', nombre: 'Permanente 1,0', punta: 1.0, tinta: '#1b1b1b' },
  'gel-blanco': { id: 'gel-blanco', nombre: 'Gel opaco blanco 1,0', punta: 1.0, tinta: '#f4f6f2' },
  'metalico-plata': { id: 'metalico-plata', nombre: 'Metálico plata 1,0', punta: 1.0, tinta: '#d9dde0' },
  'metalico-oro': { id: 'metalico-oro', nombre: 'Metálico oro 1,0', punta: 1.0, tinta: '#d8b45a' },
} satisfies Record<string, Plumon>;
export type IdPlumon = keyof typeof PLUMONES;

export interface Capa {
  /** Nombre corto y sin espacios: se vuelve el id del grupo en el SVG y el nombre de la capa en Design Space. */
  nombre: string;
  operacion: Operacion;
  /** Solo para «dibujar». */
  plumon?: IdPlumon;
  /** Líneas que se dibujan dos veces, corridas `doble` mm: una línea más gruesa con el mismo plumón. */
  doble?: number;
  trazos: Trazo[];
}

/**
 * Hojas de cartulina. Todas entran en el tapete de 12 × 12 in (305 mm), pero el área de corte y dibujo es de
 * 11,5 × 11,5 in (292 mm): en una A4 lo dibujado tiene que quedar dentro de 292 mm (las láminas dejan marco de 10).
 */
export const HOJAS = {
  A4: [297, 210],
  A5: [210, 148],
  A6: [148, 105],
} as const satisfies Record<string, readonly [number, number]>;
/** Lo más largo que la Maker dibuja o corta en el tapete de 12 × 12 in. */
export const AREA_TAPETE = 292;
export type Hoja = keyof typeof HOJAS;

/** Ancho y alto de una hoja: horizontal (h) o vertical (v). */
export const medidaDe = (hoja: Hoja, orientacion: 'h' | 'v'): [number, number] => {
  const [a, b] = HOJAS[hoja];
  return orientacion === 'h' ? [a, b] : [b, a];
};
