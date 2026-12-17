// Grupos del inspector cuando no hay nada elegido: el producto (zona, medida, color, técnica) y los textos del diseño.
import { EDGE, baseOf, edgeOf, techOf, type Cut, type Design, type Layer } from '../../lib/botones/model';
import { TECHS } from '../../lib/productos/catalogo';
import { areaIn, areaOf, ownArea, zoneIn } from '../../lib/productos/superficies';
import { ownGen, ownSize, ownSizes } from '../../lib/productos/medidas';
import { keepReadable } from '../../lib/botones/reshape';
import { cutSize, outlineOf } from '../../lib/botones/pieza';
import { CUTS } from '../../lib/botones/troquel';
import { esLetra, escritos, ponEscrito, type Escrito } from '../../lib/botones/vivos';
import { S, sources } from './state';
import { nameOf } from './ops';
import { setCut, setSurface } from './surface-menu';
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
      get: () => zoneId, put: (_d, v) => setSurface(zoneIn(area, v)),
    },
    {
      // las de fábrica, las guardadas («own:id») y la que se está usando a mano, si no está guardada
      t: 'choice', look: 'chips', k: 'size', label: product.sizeLabel,
      options: [...product.sizes.map((s) => [s.id, s.label] as [string, string]), ...ownSizes(product.id).map((o) => [`own:${o.id}`, o.name] as [string, string]), ...(size.from && !size.own ? [[size.id, size.label] as [string, string]] : [])],
      get: () => (size.own ? `own:${size.own}` : size.id),
      put: (_d, v) => {
        const own = v.startsWith('own:') ? ownSize(v.slice(4)) : undefined;
        if (own) setSurface(ownArea(own, zoneId));
        else if (v !== size.id) setSurface(areaIn(product.id, v, zoneId));
      },
    },
    { t: 'propio', html: () => '<button type="button" class="boton chico secundario" data-medida-inspector>Medida a mano…</button>', sync: () => {} },
    {
      t: 'choice', look: 'chips', k: 'cut', label: 'Forma', options: [['', 'La del dibujo'], ...Object.entries(CUTS)], when: () => Boolean(product.contour),
      get: () => S.d.cut ?? '', put: (_d, v) => setCut((v || undefined) as Cut | undefined),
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

const keyOf = ({ capa }: Escrito) => (capa.type === 'text' ? capa.id : `letra-${capa.vivo.clave}`);
/** El campo de un texto o de una palabra que se dibuja sola. */
const writeIn = (e: Escrito): Field => {
  const k = keyOf(e), now = () => escritos(S.d).find((x) => keyOf(x) === k);
  return { t: 'textarea', k: `text-${k}`, label: e.rotulo || nameOf(e.capa), max: e.max, get: () => now()?.text ?? '', put: (_d, v) => { const x = now(); if (x) ponEscrito(S.d, x.capa, v); } };
};
/** La palabra de la que salen las capas elegidas, si todas salen de una. */
export function wordGroup(list: Layer[]): Group | undefined {
  const keys = new Set(list.map((l) => (esLetra(l) ? l.vivo.clave : '')));
  const e = keys.size === 1 && escritos(S.d).find(({ capa }) => capa.type !== 'text' && keys.has(capa.vivo.clave));
  return e ? { title: 'Letra', fields: [writeIn(e)] } : undefined;
}

/** Todos los textos juntos: personalizar una plantilla es escribir aquí, sin buscar capa por capa. */
export function textsGroup(): Group | undefined {
  const list = escritos(S.d);
  if (!list.length) return;
  return {
    title: 'Textos',
    fields: list.map(writeIn),
  };
}
/** Cambia cuando hay que rearmar estos grupos. */
export const designKey = () => `${S.d.shape}|${S.d.cut ?? ''}|${escritos(S.d).map(keyOf).join()}|${JSON.stringify(S.d.carta ?? '')}|${S.d.project?.id ?? ''}|${ownGen()}`;
