// La lámina (o cualquier diseño que dibuja el plumón) como SVG para Design Space: una pieza `hoja` y, dentro, una capa
// por operación y por plumón (`hoja-cortar`, `hoja-dibujar-gel-blanco`…), con `data-operacion` y `data-plumon`.
// Cada plumón va en su capa: en Design Space se le pone «Pen» y se elige ese plumón. Ver docs/v2/dibujo-con-plumon.md.
import type { Design } from '../botones/model';
import { areaOf, extent, shapeOf } from '../productos/superficies';
import type { Operaciones } from './diseno';
import { svgDesignSpace } from './svg';
import { AREA_TAPETE, PLUMONES, type Capa, type Punto, type Trazo } from './tipos';

export const esLamina = (d: Pick<Design, 'shape'>) => areaOf(d.shape)?.product.id === 'lamina';
/** ¿Se puede cortar también la hoja? Solo si entra entera en lo que corta la Maker (292 mm). */
export const hojaSeCorta = (d: Pick<Design, 'shape'>) => Math.max(...extent(shapeOf(d.shape))) <= AREA_TAPETE;

const cerrada = (l: Punto[]): Trazo => (l.length && (l[0][0] !== l.at(-1)![0] || l[0][1] !== l.at(-1)![1]) ? [...l, l[0]] : l);

export function capasDeLamina(d: Design, o: Operaciones, { conCorte = false } = {}): Capa[] {
  const [w, h] = extent(shapeOf(d.shape));
  const cortar = [...o.cortar.map(cerrada), ...(conCorte ? [[[0, 0], [w, 0], [w, h], [0, h], [0, 0]] as Trazo] : [])];
  return [
    ...(cortar.length ? [{ nombre: 'hoja-cortar', operacion: 'cortar' as const, trazos: cortar }] : []),
    ...o.dibujar.map((g): Capa => ({ nombre: `hoja-dibujar-${g.plumon}`, operacion: 'dibujar', plumon: g.plumon, trazos: g.trazos })),
  ];
}

export function laminaSvg(d: Design, o: Operaciones, { titulo = d.name, conCorte = false, escala = [1, 1] as Readonly<Punto> } = {}): string {
  return svgDesignSpace(capasDeLamina(d, o, { conCorte }), extent(shapeOf(d.shape)), { titulo, pieza: 'hoja', escala });
}

/** Qué plumones pide la lámina, para la guía de Cortar. */
export const plumonesDe = (o: Operaciones) => o.dibujar.map((g) => PLUMONES[g.plumon]);

/** Vista de lo que baja, para mirar: cada capa de dibujo con la tinta y la punta de su plumón, y el corte en rojo punteado. */
export function vistaLamina(capas: Capa[], [w, h]: readonly [number, number], fondo: string): string {
  const n = (v: number) => String(Math.round(v * 100) / 100);
  const d = (ts: Trazo[]) => ts.map((t) => `M${t.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}`).join('');
  const g = capas.map((c) => {
    const pen = c.plumon ? PLUMONES[c.plumon] : undefined;
    return c.operacion === 'dibujar'
      ? `<path d="${d(c.trazos)}" fill="none" stroke="${pen?.tinta ?? '#18211d'}" stroke-width="${n(pen?.punta ?? 0.4)}" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="${d(c.trazos)}" fill="none" stroke="#e0313b" stroke-width="0.5" stroke-dasharray="2 1.2"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${n(w + 4)} ${n(h + 4)}" role="img" aria-label="Capas de la lámina"><rect width="${n(w)}" height="${n(h)}" fill="${fondo}"/>${g}</svg>`;
}
