// Qué se ve en un hueco mientras no hay foto: una muestra fuera de foco, casi gris, con la marca «tu foto aquí» encima.
// Las imágenes salen de `tools/muestras.ts`. La foto de la persona la reemplaza; nunca se imprime (ver `enHoja`).
import type { ImageLayer } from './model';

/** Todas miden lo mismo de ancho que de alto. */
export const MUESTRAS = ['viajera', 'pareja', 'amigas', 'familia', 'mama', 'papa', 'bebe', 'salon', 'perro', 'ecografia', 'persona-recorte', 'perro-recorte'] as const;
export type MuestraId = (typeof MUESTRAS)[number];
/** Sin fondo: en un sticker, su silueta es la del corte de la vista previa. */
export const esRecorte = (n: MuestraId) => n.endsWith('-recorte');

/** La marca dentro de la muestra, en milésimas: centro y tamaño del visor. */
export type Marca = [cx: number, cy: number, w: number, h: number];
/** `nombre` o `nombre@x,y,ancho,alto`. */
const FORMA = /^([\w-]{1,40})(?:@(\d{1,4}),(\d{1,4}),(\d{1,4}),(\d{1,4}))?$/;
export function leerMuestra(s: unknown): { n: MuestraId; marca?: Marca } | undefined {
  const m = typeof s === 'string' ? FORMA.exec(s) : null;
  if (!m || !(MUESTRAS as readonly string[]).includes(m[1])) return;
  const marca = m.slice(2).map(Number) as Marca;
  return { n: m[1] as MuestraId, ...(m[2] && marca.every((v) => v <= 1000) && marca[2] >= 50 && marca[3] >= 50 ? { marca } : {}) };
}
/** De un enlace: solo las que existen. */
export const limpiarMuestra = (s: unknown) => { const m = leerMuestra(s); return m && (m.marca ? `${m.n}@${m.marca.join()}` : m.n); };
/** De un respaldo: una que todavía no existe aquí se conserva y, mientras, se ve la de siempre. */
export const pareceMuestra = (s: unknown): s is string => typeof s === 'string' && FORMA.test(s);

/** En un diseño de varias fotos numeradas («Foto 1», «Foto 2»…), que no se repita la misma. */
const VARIAS: MuestraId[] = ['viajera', 'pareja', 'amigas', 'familia'];
/**
 * La de la capa o, si no dice, una neutra: una persona frente al nevado, con la cabeza al centro, así se entiende en cualquier
 * forma (un círculo, una franja baja o una angosta). En huecos numerados y casi cuadrados entran también las de varios.
 */
export function muestraDe(l: Pick<ImageLayer, 'muestra' | 'mask' | 'name'>): { n: MuestraId; marca?: Marca } {
  const own = leerMuestra(l.muestra);
  if (own) return own;
  const num = /\D (\d{1,2})$/.exec(l.name), ratio = l.mask.shape === 'none' ? 1 : l.mask.size / (l.mask.h ?? l.mask.size);
  if (num && ratio > 0.6 && ratio < 2) return { n: VARIAS[(Number(num[1]) + VARIAS.length - 1) % VARIAS.length] };
  return { n: 'viajera' };
}

/** Con qué clave se guarda entre las imágenes ya cargadas, junto a las fotos. */
const CLAVE = 'muestra:';
export const claveMuestra = (n: MuestraId) => CLAVE + n;
export const esMuestra = (id: string) => id.startsWith(CLAVE);
export const archivoMuestra = (id: string) => `botones/muestras/${id.slice(CLAVE.length)}.webp`;
export const urlMuestra = (id: string) => `${(import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '')}/${archivoMuestra(id)}`;
/** La imagen que hace falta para ver la capa: su foto o elemento o, en un hueco, su muestra. */
export const imagenDe = (l: ImageLayer) => l.photo || claveMuestra(muestraDe(l).n);
