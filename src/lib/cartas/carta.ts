// Una carta en el editor son dos caras del mismo proyecto (frente e interior) con la misma medida.
// Aquí se juntan para cortar: el frente se cala, el interior se dibuja. Sin lienzo: quien llama trae cómo trazar.
import { colorsOf, mapColors } from '../botones/recolor';
import { baseOf, type Design } from '../botones/model';
import { flatten } from '../corte/tintas';
import type { Point } from '../corte/trazo';
import { areaOf, zoneIn, type AreaId } from '../productos/superficies';
import { armar, opcionesDe, type CartaOpts, type Pieza } from './armado';
import { caraDe } from './dibujo';
import type { Colores } from './svg';

export const esCarta = (d: Pick<Design, 'shape'>) => areaOf(d.shape)?.product.id === 'carta';
/** Se corta como carta (calada); con vinil encima es un producto más. */
export const seCala = (d: Pick<Design, 'shape' | 'tech'>) => esCarta(d) && (d.tech ?? 'calado') === 'calado';

export interface Caras { frente?: Design; interior?: Design }

/** Las caras de la carta de `d`: ella y, en su proyecto, la otra cara de la misma medida. */
export function carasDe(d: Design, mates: readonly Design[]): Caras {
  const a = areaOf(d.shape);
  if (a?.product.id !== 'carta') return {};
  // misma medida = mismo ancho y alto de la cara, no misma talla: así también empareja las medidas a mano (carta:r10:frente@120x170)
  const igual = (x: Design) => { const b = areaOf(x.shape); return b?.product.id === 'carta' && Math.abs(b.zone.w - a.zone.w) < 0.05 && Math.abs(b.zone.h - a.zone.h) < 0.05; };
  const same = [d, ...mates.filter((x) => x !== d && igual(x))];
  return { frente: same.find((x) => areaOf(x.shape)!.zoneId === 'frente'), interior: same.find((x) => areaOf(x.shape)!.zoneId === 'interior') };
}
/** La otra cara, para crearla si falta: la misma medida (también una propia, por eso `zoneIn`), la otra zona. */
export const otraCara = (d: Pick<Design, 'shape'>): AreaId | undefined => {
  const a = areaOf(d.shape);
  return a?.product.id === 'carta' ? zoneIn(a, a.zoneId === 'frente' ? 'interior' : 'frente') : undefined;
};

/** Las opciones valen para la carta entera: manda el frente, y si no hay, la cara que haya. */
export const opcionesDeCaras = ({ frente, interior }: Caras): Required<CartaOpts> => opcionesDe(frente?.carta ?? interior?.carta);

/** Todo lo que se ve en una cara, de un solo color: lo que se cala o lo que dibuja el plumón. */
export const unaTinta = (d: Design) => mapColors(structuredClone(d), () => '#ffffff');

/** `trazar` devuelve los contornos (mm, origen arriba a la izquierda de la cara) de lo que se ve en un diseño de una tinta. */
export function piezasDe(caras: Caras, trazar: (d: Design) => Point[][]): Pieza[] {
  const { frente, interior } = caras, d = frente ?? interior;
  if (!d) return [];
  const { zone } = areaOf(d.shape)!, contorno = (x: Design) => trazar(unaTinta(x));
  // lo que va al frente o al interior según la operación de cada capa (`plumon/capa`); las opciones de la carta mandan en las dos
  const opts = opcionesDeCaras(caras), con = (x?: Design) => x && { ...x, carta: opts };
  const f = caraDe(con(frente), contorno), i = caraDe(con(interior), contorno);
  return armar({ w: zone.w, h: zone.h, opts, calado: f.cortar, dibujo: i.dibujar, dibujoFrente: f.dibujar, caladoInterior: i.cortar });
}

/** Tarjeta del color de la cartulina del frente; el inserto, del de la cara interior (o del primer color que se cala). */
export function coloresDe({ frente, interior }: Caras): Colores {
  const shown = frente ? colorsOf(flatten(frente)).at(-1) : undefined;
  return { tarjeta: frente ? baseOf(frente) : '#f4f2ec', inserto: interior ? baseOf(interior) : shown ?? '#f3d23b', sobre: '#f4f2ec' };
}
