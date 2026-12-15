// Piezas que comparten las plantillas con foto y las que se arman con los dibujos de la biblioteca.
import { fillOf, newFilter, type Filter, type ImageLayer, type Layer, type MaskId } from '../../botones/model';
import { asset, photo } from '../../botones/templates/kit';

/** Ajustes de la foto sobre los de siempre. */
export const look = (o: Partial<Filter> = {}): Filter => ({ ...newFilter(), ...o });

/**
 * Hueco para foto con su recorte en (x, y). `h` = alto (solo rectángulo). `rot` gira el recorte y la foto juntos,
 * como una polaroid torcida.
 */
export const hueco = (
  forma: MaskId, size: number, x: number, y: number,
  o: { h?: number; rot?: number; stroke?: number; color?: string; filter?: Partial<Filter>; name?: string; group?: string } = {},
): ImageLayer =>
  photo(Math.max(size, o.h ?? size), {
    x, y, rot: o.rot ?? 0, name: o.name ?? 'Foto', filter: look(o.filter), ...(o.group ? { group: o.group } : {}),
    mask: { shape: forma, size, x, y, stroke: o.stroke ?? 0, color: o.color ?? '#ffffff', ...(o.h ? { h: o.h } : {}), ...(o.rot ? { rot: o.rot } : {}) },
  });

/** El mismo giro entre -180 y 180 (así vuelve igual al compartirse). */
const giro = (deg: number) => deg - 360 * Math.round(deg / 360);

/** Gira un grupo de capas `deg` grados alrededor de su origen y lo lleva a (dx, dy). Las fotos giran con su recorte. */
export const girar = (layers: Layer[], deg: number, dx = 0, dy = 0): Layer[] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const at = (x: number, y: number) => ({ x: x * c - y * s + dx, y: x * s + y * c + dy });
  return layers.map((l): Layer => {
    const moved = { ...l, ...at(l.x, l.y), rot: giro(l.rot + deg) };
    return moved.type === 'image' && moved.mask.shape !== 'none'
      ? { ...moved, mask: { ...moved.mask, ...at(moved.mask.x ?? 0, moved.mask.y ?? 0), rot: giro((moved.mask.rot ?? 0) + deg) } }
      : moved;
  });
};

const liso = (a: string) => fillOf(undefined, 'solid', a);
/** Ilustración de la biblioteca con sus tres tintas: línea, acento y cuerpo (lo encerrado por la línea). */
export const pintado = (
  id: string, size: number, [linea, acento, cuerpo]: [linea: string, acento: string, cuerpo: string], o: Partial<ImageLayer> = {},
): ImageLayer => asset(id, size, { illo: { line: linea, accent: liso(acento), body: liso(cuerpo) }, ...o });

/** Un dibujo repetido: cada copia en su sitio [x, y, tamaño, giro], numerada y en un mismo grupo. */
export const repetir = (
  id: string, name: string, sitios: readonly (readonly [x: number, y: number, size: number, rot?: number])[], o: Partial<ImageLayer> = {},
): ImageLayer[] => sitios.map(([x, y, size, rot = 0], i) => asset(id, size, { x, y, rot: giro(rot), name: `${name} ${i + 1}`, ...o }));
