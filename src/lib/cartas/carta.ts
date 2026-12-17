// Una carta en el editor son dos caras del mismo proyecto (frente e interior) con la misma medida.
// Aquí se juntan para cortar: el frente se cala, el interior se dibuja. Sin lienzo: quien llama trae cómo trazar.
import { colorsOf, mapColors } from '../botones/recolor';
import { baseOf, type Design } from '../botones/model';
import { flatten } from '../corte/tintas';
import type { Point } from '../corte/trazo';
import { areaOf, areaIn, type AreaId } from '../productos/superficies';
import { armar, opcionesDe, type CartaOpts, type Pieza } from './armado';
import { dibujoDe } from './dibujo';
import type { Colores } from './svg';

export const esCarta = (d: Pick<Design, 'shape'>) => areaOf(d.shape)?.product.id === 'carta';
/** Se corta como carta (calada); con vinil encima es un producto más. */
export const seCala = (d: Pick<Design, 'shape' | 'tech'>) => esCarta(d) && (d.tech ?? 'calado') === 'calado';

export interface Caras { frente?: Design; interior?: Design }

/** Las caras de la carta de `d`: ella y, en su proyecto, la otra cara de la misma medida. */
export function carasDe(d: Design, mates: readonly Design[]): Caras {
  const a = areaOf(d.shape);
  if (a?.product.id !== 'carta') return {};
  const same = [d, ...mates.filter((x) => x !== d && areaOf(x.shape)?.size.id === a.size.id && areaOf(x.shape)?.product.id === 'carta')];
  return { frente: same.find((x) => areaOf(x.shape)!.zoneId === 'frente'), interior: same.find((x) => areaOf(x.shape)!.zoneId === 'interior') };
}
/** La otra cara, para crearla si falta: la misma medida, la otra zona. */
export const otraCara = (d: Pick<Design, 'shape'>): AreaId | undefined => {
  const a = areaOf(d.shape);
  return a?.product.id === 'carta' ? areaIn('carta', a.size.id, a.zoneId === 'frente' ? 'interior' : 'frente') : undefined;
};

/** Las opciones valen para la carta entera: manda el frente, y si no hay, la cara que haya. */
export const opcionesDeCaras = ({ frente, interior }: Caras): Required<CartaOpts> => opcionesDe(frente?.carta ?? interior?.carta);

/** Todo lo que se ve en una cara, de un solo color: lo que se cala o lo que dibuja el plumón. */
export const unaTinta = (d: Design) => mapColors(structuredClone(d), () => '#ffffff');

/** `trazar` devuelve los contornos (mm, origen arriba a la izquierda de la cara) de lo que se ve en un diseño de una tinta. */
export function piezasDe(caras: Caras, trazar: (d: Design) => Point[][]): Pieza[] {
  const { frente, interior } = caras, d = frente ?? interior;
  if (!d) return [];
  const { zone } = areaOf(d.shape)!;
  return armar({
    w: zone.w, h: zone.h, opts: opcionesDeCaras(caras),
    calado: frente ? trazar(unaTinta(frente)) : [],
    dibujo: dibujoDe(interior, (x) => trazar(unaTinta(x))),
  });
}

/** Tarjeta del color de la cartulina del frente; el inserto, del de la cara interior (o del primer color que se cala). */
export function coloresDe({ frente, interior }: Caras): Colores {
  const shown = frente ? colorsOf(flatten(frente)).at(-1) : undefined;
  return { tarjeta: frente ? baseOf(frente) : '#f4f2ec', inserto: interior ? baseOf(interior) : shown ?? '#f3d23b', sobre: '#f4f2ec' };
}
