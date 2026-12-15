// SVG de corte: un grupo por color, en mm, listo para Design Space.
import { areaOfLoop, contours, simplify, type Field, type Point } from './trazo';

export interface Ink { color: string; name: string; paths: Point[][] }

/** Contornos en mm de una máscara de `ppmm` píxeles por mm. Descarta motas menores a `speck` mm². */
export function inkPaths(mask: Field, ppmm: number, { tol = 0.03, speck = 0.15 } = {}): Point[][] {
  return contours(mask)
    .map((loop) => loop.map(([x, y]): Point => [x / ppmm, y / ppmm]))
    .filter((loop) => Math.abs(areaOfLoop(loop)) >= speck)
    .map((loop) => simplify(loop, tol))
    .filter((loop) => loop.length > 2);
}

const n = (v: number) => String(Math.round(v * 100) / 100);
const toD = (paths: Point[][], flip?: number) =>
  paths.map((p) => `M${p.map(([x, y]) => `${n(flip ? flip - x : x)} ${n(y)}`).join('L')}Z`).join('');
const xml = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** `mirror`: volteado en horizontal (vinil textil). */
export function cutSvg(inks: Ink[], [w, h]: [number, number], { title, mirror = false }: { title: string; mirror?: boolean }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}mm" height="${n(h)}mm" viewBox="0 0 ${n(w)} ${n(h)}"><title>${xml(title)}</title>${
    inks.filter((i) => i.paths.length).map((i) => `<path id="${xml(i.name)}" fill="${i.color}" fill-rule="evenodd" d="${toD(i.paths, mirror ? w : undefined)}"/>`).join('')}</svg>`;
}
