// Qué hace la Cricut con cada capa del editor: la corta o la dibuja con un plumón. Solo en los productos de papel que la
// máquina trabaja en el tapete (la carta calada y la lámina); en un sticker impreso o un vinil no hay plumón que valga.
//
// En la capa: `op` ('cortar' | 'dibujar') y `plumon` (un id de `PLUMONES`). Los dos son opcionales: sin ellos manda lo
// de siempre del producto (la lámina y el interior de una carta se dibujan; el frente de la carta se cala), y el plumón
// sale del color de la cartulina. Así un diseño guardado antes de esto se abre y se corta igual.
import type { Design, Layer } from '../botones/model';
import { luma } from '../botones/color';
import { areaOf } from '../productos/superficies';
import { opcionesDe } from '../cartas/armado';
import { PLUMONES, type IdPlumon, type Plumon } from './tipos';

export type OpCapa = 'cortar' | 'dibujar';
export const OPS_CAPA: Record<OpCapa, { label: string; cricut: string }> = {
  cortar: { label: 'Cortar', cricut: 'Basic Cut' },
  dibujar: { label: 'Dibujar con plumón', cricut: 'Pen' },
};
export const esPlumon = (v: unknown): v is IdPlumon => typeof v === 'string' && Object.hasOwn(PLUMONES, v);

type ConProducto = Pick<Design, 'shape' | 'tech'> & Partial<Pick<Design, 'carta'>>;
const tecnica = (d: ConProducto) => d.tech ?? areaOf(d.shape)?.product.techs[0];

/** ¿Se puede elegir cortar o dibujar en este diseño? Solo donde la Cricut trabaja el papel mismo. */
export function admiteDibujo(d: ConProducto): boolean {
  const t = tecnica(d), a = areaOf(d.shape);
  if (t === 'plumon') return true;
  if (t !== 'calado') return false;
  // el frente de una carta que se dobla va al revés en el tapete (se corta visto de adentro): ahí el plumón no llega
  if (a?.zoneId === 'frente') { const o = opcionesDe(d.carta); return o.armado === 'plana' || o.hecha; }
  return true;
}

/** Lo que pasa con una capa sin `op`: la lámina y el interior de la carta se dibujan; lo demás se corta. */
export function opDeSiempre(d: ConProducto): OpCapa {
  const a = areaOf(d.shape);
  return tecnica(d) === 'plumon' || (a?.product.id === 'carta' && a.zoneId === 'interior') ? 'dibujar' : 'cortar';
}

/** Lo que la Cricut hace con la capa. En un producto sin plumón, siempre «cortar» (o imprimir, que no es asunto de aquí). */
export const opDe = (d: ConProducto, l: Pick<Layer, 'op'>): OpCapa => (admiteDibujo(d) ? l.op ?? opDeSiempre(d) : 'cortar');
export const seDibuja = (d: ConProducto, l: Pick<Layer, 'op'>) => opDe(d, l) === 'dibujar';

/** El plumón que se ve sobre una cartulina: blanco de gel en una oscura, el fino negro en una clara. */
export const plumonPara = (cartulina: string): IdPlumon => (/^#[0-9a-f]{6}$/i.test(cartulina) && luma(cartulina) < 110 ? 'gel-blanco' : 'fino-04');

/** El color de la cartulina: el fondo si tiene, si no el del producto. */
export function cartulinaDe(d: Pick<Design, 'shape' | 'base' | 'bg'>): string {
  if (d.bg.kind !== 'none') return d.bg.a;
  return d.base ?? areaOf(d.shape)?.product.colors[0][0] ?? '#ffffff';
}

/** El plumón de una capa que se dibuja: el que eligió la persona o el que se ve sobre la cartulina. */
export const plumonDe = (d: Pick<Design, 'shape' | 'base' | 'bg'>, l: Pick<Layer, 'plumon'>): Plumon => PLUMONES[esPlumon(l.plumon) ? l.plumon : plumonPara(cartulinaDe(d))];

/** Cómo se ve una capa que dibuja el plumón: su punta y su tinta. Nada si se corta. */
export const tintaDe = (d: Design, l: Layer): Plumon | undefined => (seDibuja(d, l) ? plumonDe(d, l) : undefined);
