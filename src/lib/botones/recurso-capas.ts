// Un recurso entra al diseño como un grupo de capas dibujadas, una por color, y no como imagen: así cada color se cambia por su
// cuenta (a mano o con las paletas) y sale en el SVG de corte, que deja fuera las imágenes de varios colores. El diseño guarda
// los trazos: ya no depende del archivo, así que abre igual sin conexión, en un enlace o si el SVG se retoca después.
import { newShape, uid, type ShapeLayer } from './model';

const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const plain = (s: string) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const r2 = (v: number) => Math.round(v * 100) / 100;

export interface Place { /** Lado largo, en mm. */ long: number; x?: number; y?: number; rot?: number }

/**
 * El SVG plano de un recurso (ver `tools/recursos.ts`) vuelto capas. Todas llevan la misma caja y el mismo centro: al mover,
 * escalar o girar el grupo no se pueden correr entre ellas.
 */
export function layersOfRecurso(svg: string, { long, x = 0, y = 0, rot = 0 }: Place): ShapeLayer[] {
  const [, , w, h] = (attr(svg, 'viewBox') ?? '').split(' ').map(Number);
  if (!(w > 0 && h > 0)) return [];
  const k = long / Math.max(w, h), group = uid();
  return [...svg.matchAll(/<path\s[^>]*>/g)].flatMap(([tag]) => {
    const d = attr(tag, 'd'), fill = attr(tag, 'fill') ?? 'none', line = attr(tag, 'stroke'), dash = attr(tag, 'stroke-dasharray');
    if (!d || (fill === 'none' && !line)) return [];
    const filled = fill !== 'none';
    return [{
      ...newShape('rect', 10, filled ? fill : line!), name: plain(attr(tag, 'data-capa') ?? 'Dibujo').slice(0, 80), group, x, y, rot,
      w: r2(w * k), h: r2(h * k), filled, opacity: Number(attr(tag, 'opacity') ?? 1),
      stroke: line ? r2(Number(attr(tag, 'stroke-width')) * k) : 0, ...(line ? { strokeColor: line } : {}), ...(dash ? { dash: r2(parseFloat(dash) * k) } : {}),
      drawing: { d, box: [w, h], ...(attr(tag, 'fill-rule') === 'evenodd' ? { holes: true } : {}) },
    } satisfies ShapeLayer];
  });
}
