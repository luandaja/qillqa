// Un diseño del editor partido por lo que hace la Cricut: lo que corta (lazos cerrados) y lo que dibuja cada plumón
// (trazos). Es la única puerta entre las capas y los archivos para Design Space: la lámina, la carta y lo que venga.
// Sin lienzo: el contorno de lo que no tiene trazo propio (una letra de contorno, una imagen) lo trae quien llama.
import { figurePath, type Design, type Layer, type ShapeLayer } from '../botones/model';
import type { Point } from '../corte/trazo';
import { extent, shapeOf } from '../productos/superficies';
import { plumonDe, seDibuja } from './capa';
import { discontinua, girar, mover, trazosDe } from './geometria';
import { Grabadora } from './grabadora';
import { fuenteDe, trazosDeTexto } from './texto';
import type { IdPlumon, Punto, Trazo } from './tipos';

export interface PorPlumon { plumon: IdPlumon; trazos: Trazo[] }
export interface Operaciones {
  /** Lazos cerrados, en mm con el origen arriba a la izquierda del área. */
  cortar: Point[][];
  /** Un grupo por plumón, en el orden en que aparecen las capas. */
  dibujar: PorPlumon[];
}
/** Los lazos de lo que se ve en un diseño (mm, origen arriba a la izquierda del área). Lo trae quien tiene lienzo. */
export type Contorno = (d: Design) => Point[][];

const visible = (l: Layer) => !l.hidden && l.opacity > 0 && (l.type !== 'text' || l.text.trim() !== '');

/** La línea de una figura o un dibujo, en mm con su centro en el origen, sin girar. */
export function trazosDeFigura(l: ShapeLayer): Trazo[] {
  if (l.drawing) {
    const [bw, bh] = l.drawing.box;
    return trazosDe(l.drawing.d, { pasos: 12 }).map((t) => t.map(([x, y]): Punto => [(x * l.w) / bw, (y * l.h) / bh]));
  }
  const g = new Grabadora();
  figurePath(g as unknown as CanvasRenderingContext2D, l.figure, l.w, l.h, l);
  return g.fin();
}

/** Lo que el plumón pasa por una capa con trazo propio (letra de un trazo, figura, dibujo), ya en su sitio. Nada si no lo tiene. */
export function trazosPropios(l: Layer, [cx, cy]: Punto, punta = 0.4): Trazo[] | undefined {
  let ts: Trazo[];
  if (l.type === 'text' && fuenteDe(l.font)) ts = trazosDeTexto(l).trazos;
  else if (l.type === 'shape') ts = l.dash ? trazosDeFigura(l).flatMap((t) => discontinua(t, [l.dash!, l.dash! + punta])) : trazosDeFigura(l);
  else return undefined;
  return mover(l.rot ? girar(ts, l.rot) : ts, cx, cy);
}

/** Cerrado: el último punto repite el primero (así `dDe` lo escribe con Z y no de ida y vuelta). */
const cerrar = (l: Point[]): Trazo => (l.length && (l[0][0] !== l.at(-1)![0] || l[0][1] !== l.at(-1)![1]) ? [...l, l[0]] : l);

export function operacionesDe(d: Design, contorno: Contorno): Operaciones {
  const [w, h] = extent(shapeOf(d.shape)), capas = d.layers.filter(visible);
  const cortan = capas.filter((l) => !seDibuja(d, l));
  const out: Operaciones = { cortar: cortan.length ? contorno({ ...d, layers: d.layers.filter((l) => cortan.includes(l)) }) : [], dibujar: [] };
  const grupo = (p: IdPlumon) => {
    let g = out.dibujar.find((x) => x.plumon === p);
    if (!g) out.dibujar.push((g = { plumon: p, trazos: [] }));
    return g.trazos;
  };
  for (const l of capas) {
    if (!seDibuja(d, l)) continue;
    const pen = plumonDe(d, l), propios = trazosPropios(l, [w / 2 + l.x, h / 2 + l.y], pen.punta);
    // una letra de contorno o una imagen: el plumón sigue su borde. Se traza como si se cortara (lleno), sola
    grupo(pen.id as IdPlumon).push(...(propios ?? contorno({ ...d, layers: [{ ...l, op: 'cortar' } as Layer] }).map(cerrar)));
  }
  out.dibujar = out.dibujar.filter((g) => g.trazos.length);
  return out;
}
