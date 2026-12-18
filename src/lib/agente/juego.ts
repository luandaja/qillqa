// Un juego: varias piezas pensadas para verse juntas. Aquí se decide dónde va cada una y qué superficie las espera; pintarlo o guardarlo
// es cosa de cada mesa.
import type { Design } from '../botones/model';
import { FONDOS, IMAN, acomodar, caja, centrar, medidaFondo, MARCO, type Caja, type FondoId, type Grupo, type Medida } from '../botones/grupos';
import { faceBox, shapeOf } from '../productos/superficies';
import { viaDe } from '../proyectos/configurar';
import { plano } from '../proyectos/vias';
import { uid } from '../botones/model';

/** Cuánto aire queda entre las piezas y el borde de un cuadro hecho a su medida, en mm. */
const AIRE = 15;
const esRuta = (d: Design) => Boolean(d.ajustes?.de.startsWith('col-ruta-')) || (d.layers.some((l) => l.name === 'Asfalto') && Boolean(d.project?.mold?.startsWith('col-ruta-')));

/** Dónde va cada pieza, en mm y centradas en el 0. Una ruta sigue su carretera; piezas iguales van en columnas; si no, en filas. */
export function lugares(list: readonly Design[], columnas?: number, medidas: Medida[] = list.map((d) => [...faceBox(shapeOf(d.shape))] as Medida)): Caja[] {
  const [w, h] = medidas[0], iguales = medidas.every((m) => Math.abs(m[0] - w) < 0.5 && Math.abs(m[1] - h) < 0.5), ruta = list.length > 1 && list.every(esRuta);
  if (!iguales) return centrar(acomodar(medidas, IMAN.gap));
  // en una ruta las piezas se tocan: si no, la carretera se corta
  const gap = ruta ? 0 : IMAN.gap, n = columnas ?? Math.ceil(Math.sqrt(list.length));
  const casillas = ruta ? plano(list.map(viaDe)).casillas : list.map((_, i) => ({ x: i % n, y: Math.floor(i / n) }));
  return centrar(casillas.map((c) => ({ x: c.x * (w + gap), y: c.y * (h + gap), w, h })));
}

/** El grupo del editor con las piezas ya puestas. El cuadro se hace a la medida de lo que lleva; una refri mide lo que mide. */
export function grupoDe(list: readonly Design[], kind: FondoId, name: string, cajas: Caja[]): Grupo {
  const b = caja(cajas), borde = 2 * ((MARCO[kind] ?? 0) + AIRE);
  return {
    id: uid(), name: name.slice(0, 60), iman: { on: true, gap: 0 }, updated: Date.now(),
    items: list.map((d, i) => ({ kind: 'diseno', design: d.id, x: cajas[i].x, y: cajas[i].y })),
    fondo: { kind, ...(kind === 'cuadro' ? { w: medidaFondo(b.w + borde), h: medidaFondo(b.h + borde) } : {}) },
  };
}
export const SUPERFICIES = Object.entries(FONDOS).filter(([, f]) => f).map(([id]) => id) as Exclude<FondoId, 'tapete'>[];
