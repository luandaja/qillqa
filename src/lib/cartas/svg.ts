// El SVG de una carta para Design Space: una pieza por papel y, dentro, una capa por operación (cortar, marcar, dibujar).
// Design Space no lee la operación del archivo: los ids y `data-operacion` dicen cuál es cuál (ver docs/v2/cartas.md).
import type { Point } from '../corte/trazo';
import type { Pieza } from './armado';

export type Operacion = 'cortar' | 'marcar' | 'dibujar';
export const OPERACIONES: Record<Operacion, { label: string; cricut: string }> = {
  cortar: { label: 'Cortar', cricut: 'Basic Cut' },
  marcar: { label: 'Marcar el doblez', cricut: 'Score' },
  dibujar: { label: 'Dibujar', cricut: 'Pen' },
};

/** Espacio entre piezas, en mm. */
export const SEPARACION = 10;
/** Colores de cada operación: el de cortar se ve como el papel; los otros, como líneas. */
export const TINTA = { marcar: '#2763b3', dibujar: '#c3242f' };

const n = (v: number) => String(Math.round(v * 100) / 100);
const xml = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const open = (l: Point[]) => l.length === 2;
const dOf = (loops: Point[][], [dx, dy]: Point, close: boolean) =>
  loops.map((l) => `M${l.map(([x, y]) => `${n(x + dx)} ${n(y + dy)}`).join('L')}${close ? 'Z' : ''}`).join('');

/** Dónde queda cada pieza: en fila, con su separación. */
export function acomodar(piezas: Pieza[]): { pieza: Pieza; at: Point }[] {
  let x = 0;
  return piezas.map((pieza) => { const at: Point = [x, 0]; x += pieza.w + SEPARACION; return { pieza, at }; });
}
export const medidaDe = (piezas: Pieza[]): [w: number, h: number] => [
  Math.max(0, piezas.reduce((s, p) => s + p.w + SEPARACION, -SEPARACION)), Math.max(0, ...piezas.map((p) => p.h)),
];

export interface Colores { tarjeta: string; inserto?: string; sobre?: string }

/** El archivo. `scale`: corrección del tamaño de corte (calibración). */
export function cartaSvg(piezas: Pieza[], { title, colores, scale = [1, 1] }: { title: string; colores: Colores; scale?: Readonly<Point> }) {
  const [w, h] = medidaDe(piezas), [kx, ky] = scale;
  const body = acomodar(piezas).map(({ pieza: p, at }) => {
    const color = (p.id === 'inserto' || p.id === 'hoja' ? colores.inserto : p.id === 'sobre' ? colores.sobre : undefined) ?? colores.tarjeta;
    const lazos = p.cortar.filter((l) => !open(l)), lineas = p.cortar.filter(open);
    const cortar = [
      lazos.length ? `<path id="${p.id}-contorno" fill="${color}" fill-rule="evenodd" stroke="#18211d" stroke-width="0.1" d="${dOf(lazos, at, true)}"/>` : '',
      lineas.length ? `<path id="${p.id}-ranuras" fill="#18211d" stroke="#18211d" stroke-width="0.3" d="${dOf(lineas, at, false)}"/>` : '',
    ].join('');
    const valle = p.marcar.filter((m) => !m.monte).map((m) => m.line), monte = p.marcar.filter((m) => m.monte).map((m) => m.line);
    const marcar = [
      valle.length ? `<path id="${p.id}-doblez" fill="${TINTA.marcar}" stroke="${TINTA.marcar}" stroke-width="0.4" d="${dOf(valle, at, false)}"/>` : '',
      monte.length ? `<path id="${p.id}-doblez-al-reves" fill="${TINTA.marcar}" stroke="${TINTA.marcar}" stroke-width="0.4" stroke-dasharray="2 1" d="${dOf(monte, at, false)}"/>` : '',
    ].join('');
    const [ox, oy] = p.en ?? [0, 0];
    const dibujar = p.dibujar.length
      // un solo trazo: en Design Space es una capa, que se pasa a «Pen» de una vez
      ? `<path id="${p.id}-trazos" transform="translate(${n(at[0] + ox)} ${n(at[1] + oy)})" fill="${TINTA.dibujar}" fill-rule="evenodd" stroke="${TINTA.dibujar}" stroke-width="0.4" stroke-linecap="round" stroke-linejoin="round" d="${xml(p.dibujar.join(''))}"/>`
      : '';
    const capa = (op: Operacion, inner: string) => (inner ? `<g id="${p.id}-${op}" data-operacion="${op}"><title>${xml(`${p.label}: ${OPERACIONES[op].label} (${OPERACIONES[op].cricut})`)}</title>${inner}</g>` : '');
    return `<g id="${p.id}" data-pieza="${p.id}"><title>${xml(p.label)}</title>${capa('cortar', cortar)}${capa('marcar', marcar)}${capa('dibujar', dibujar)}</g>`;
  }).join('');
  // la corrección de tamaño va en un solo grupo: los trazos siguen en mm
  const scaled = kx !== 1 || ky !== 1 ? `<g transform="scale(${kx} ${ky})">${body}</g>` : body;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w * kx)}mm" height="${n(h * ky)}mm" viewBox="0 0 ${n(w * kx)} ${n(h * ky)}"><title>${xml(title)}</title>${scaled}</svg>`;
}
