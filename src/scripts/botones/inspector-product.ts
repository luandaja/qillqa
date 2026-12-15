// Grupos del inspector cuando no hay nada elegido: el producto (zona, medida, color, técnica) y los textos del diseño.
import { EDGE, baseOf, edgeOf, techOf, type Design, type TextLayer } from '../../lib/botones/model';
import { TECHS } from '../../lib/productos/catalogo';
import { areaIn, areaOf } from '../../lib/productos/superficies';
import { keepReadable } from '../../lib/botones/reshape';
import { cutSize, outlineOf } from '../../lib/botones/pieza';
import { S, sources } from './state';
import { nameOf } from './ops';
import { setSurface } from './surface-menu';
import type { Field, Group } from './inspector';

const asDesign = (t: Record<string, unknown>) => t as unknown as Design;
const swatch = (c: string) => `<span class="color-producto" style="--c:${c}"></span>`;

/** En un sticker el texto suele ir directo sobre el borde: si deja de leerse con el color nuevo, cambia de tinta. */
const putBase = (_d: unknown, v: string) => {
  S.d.base = v;
  if (areaOf(S.d.shape)?.product.contour) keepReadable(S.d);
};

/** Solo para productos: en un botón todo esto se elige arriba, en «Producto y medida». */
export function productGroup(): Group | undefined {
  const area = areaOf(S.d.shape);
  if (!area) return;
  const color = (label: string, inn?: string): Field => ({ t: 'color', k: 'base', label, in: inn, get: (d) => baseOf(asDesign(d)), put: putBase });
  const { product, size, zoneId } = area, zones = Object.entries(product.zones);
  const fields: Field[] = [
    {
      t: 'choice', look: zones.length > 3 ? 'chips' : 'segment', k: 'zone', label: 'Zona', options: zones, when: () => zones.length > 1,
      get: () => zoneId, put: (_d, v) => setSurface(areaIn(product.id, size.id, v)),
    },
    {
      t: 'choice', look: 'chips', k: 'size', label: product.sizeLabel, options: product.sizes.map((s) => [s.id, s.label]),
      get: () => size.id, put: (_d, v) => setSurface(areaIn(product.id, v, zoneId)),
    },
    { t: 'range', k: 'edge', label: 'Ancho del borde', min: 0, max: () => EDGE.max, step: 0.1, unit: 'mm', when: () => Boolean(product.contour), get: (d) => edgeOf(asDesign(d)) },
    // el borde de un sticker se imprime: sale de la paleta. Una prenda viene en los colores que se venden
    ...(product.contour ? [color(product.colorLabel)] : [{
      t: 'choice', look: 'thumbs', k: 'base', label: product.colorLabel, cols: 4, options: product.colors.map(([hex, label]) => [hex, label]),
      art: swatch, get: (d) => baseOf(asDesign(d)), put: putBase,
    } satisfies Field, color('Otro color', 'Otro color')]),
    {
      t: 'choice', look: 'segment', k: 'tech', label: 'Cómo se hace', options: product.techs.map((t) => [t, TECHS[t].short]),
      when: () => product.techs.length > 1, get: (d) => techOf(asDesign(d)),
    },
  ];
  if (product.contour) fields.push({ t: 'info', k: 'corte', label: 'Mide', get: cutLabel });
  return { title: product.contour ? 'Corte' : 'Producto', fields };
}

/** «6,4 × 5,1 cm», y si sale en pedazos, cómo unirlos. */
function cutLabel() {
  const parts = outlineOf(S.d, sources).loops.length;
  if (!parts) return 'nada todavía';
  const size = cutSize(S.d, sources).map((v) => (Math.round(v) / 10).toFixed(1).replace('.', ',')).join(' × ');
  return parts > 1 ? `${size} cm, en ${parts} partes sueltas (un borde más ancho las une)` : `${size} cm`;
}

const texts = () => S.d.layers.filter((l): l is TextLayer => l.type === 'text' && !l.hidden);

/** Todos los textos juntos: personalizar una plantilla es escribir aquí, sin buscar capa por capa. */
export function textsGroup(): Group | undefined {
  const list = texts();
  if (!list.length) return;
  return {
    title: 'Textos',
    fields: list.map((l) => ({
      t: 'textarea', k: `text-${l.id}`, label: l.name || nameOf(l),
      get: () => S.d.layers.find((x): x is TextLayer => x.id === l.id)?.text ?? '',
      put: (_d, v) => { const now = S.d.layers.find((x) => x.id === l.id); if (now?.type === 'text') now.text = v; },
    })),
  };
}
/** Cambia cuando hay que rearmar estos grupos. */
export const designKey = () => `${S.d.shape}|${texts().map((l) => l.id).join()}`;
