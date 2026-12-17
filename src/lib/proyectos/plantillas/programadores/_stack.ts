// Stickers de laptop con el logo de cada herramienta: un hexágono de fondo y el logo encima, pintado por partes.
import { drawing, shape, type AreaTemplate } from '../../../botones/templates/kit';
import type { ShapeLayer } from '../../../botones/model';
import { LOGOS, type LogoId } from './_logos';

/** Una parte del logo: qué subtrazos lleva (todos, si no se dice) y su color, liso o en degradado de arriba abajo. */
export type Parte = { name: string; parts?: readonly number[]; fill: string; fill2?: string };

export const logo = (id: LogoId, size: number, p: Parte, y = 0): ShapeLayer =>
  drawing(LOGOS[id].filter((_, i) => !p.parts || p.parts.includes(i)).join(''), [24, 24], {
    name: p.name, w: size, h: size, y, fill: p.fill, ...(p.fill2 ? { gradient: true, fill2: p.fill2 } : {}),
  });

export const hexLogo = (o: { order: number; id: string; name: string; logo: LogoId; fondo: string; partes: Parte[]; size?: number; y?: number }): AreaTemplate => ({
  order: o.order, id: o.id, name: o.name, style: 'Gráfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      shape('hexagono', 58, { name: 'Hexágono', fill: o.fondo }),
      ...o.partes.map((p) => logo(o.logo, o.size ?? 32, p, o.y ?? 0)),
    ],
  }),
});
