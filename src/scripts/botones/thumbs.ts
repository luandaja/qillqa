// Miniaturas que comparten paneles, inspector e imprimir: botones, fondos, figuras y fotos filtradas.
import { shapePath } from '../../lib/botones/config';
import { extent, isButton, shapeOf, surfaceClass } from '../../lib/productos/superficies';
import { onProduct, type Crop } from '../../lib/mockups/producto';
import { applyFilter, figurePath, figureSize, newDesign, type Background, type Design, type Filter, type FigureId } from '../../lib/botones/model';
import { cutSize, isSticker, paintPiece, stickerCanvas } from '../../lib/botones/pieza';
import { S, bitmaps, ensureFonts, ensurePhotos, hooks, saved, sources, sourcesAt, toBlob } from './state';
import * as store from '../../lib/botones/store';

const dpr = () => window.devicePixelRatio || 1;

/** El botón entero, recortado con su forma. */
export function thumb(d: Design, px: number) {
  return picture(d, Math.round(px * dpr()), shapeOf(d.shape).side);
}

/** El diseño recortado a su forma, mostrando `span` mm; `px` = lado largo. Una zona de producto conserva su proporción. */
function picture(d: Design, px: number, span: number) {
  if (isSticker(d.shape)) {
    // el contorno queda más grande que la pieza: con `side` la foto sale, si acaso, algo más nítida de lo necesario
    const detail = px <= 240 ? 'quick' : 'live', src = sourcesAt(px / shapeOf(d.shape).side);
    return stickerCanvas(d, px / Math.max(...cutSize(d, src, detail)), src, detail);
  }
  const sh = shapeOf(d.shape), area = !isButton(d.shape), [w, h] = area ? extent(sh) : [span, span], k = px / Math.max(w, h);
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(w * k), height: Math.round(h * k) });
  const ctx = c.getContext('2d')!;
  ctx.beginPath();
  shapePath(ctx, sh, area ? sh.face : span, c.width / 2, c.height / 2, k);
  ctx.clip();
  ctx.translate(((w - sh.side) / 2) * k, ((h - sh.side) / 2) * k);
  paintPiece(ctx, d, k, sourcesAt(k));
  return c;
}

/** El lugar de una miniatura que todavía no se pinta: en blanco y de su mismo tamaño. */
export function blankThumb(shape: Design['shape'], px: number) {
  const sh = shapeOf(shape), [w, h] = isButton(shape) ? [1, 1] : extent(sh), k = (px * dpr()) / Math.max(w, h);
  return Object.assign(document.createElement('canvas'), { width: Math.round(w * k), height: Math.round(h * k), className: surfaceClass(shape) });
}

/** Puestos en su producto, de a uno: son varias capas grandes y la pantalla no debe trabarse. */
let queue: Promise<unknown> = Promise.resolve();
/** Las últimas, por contenido: los paneles se rearman a cada rato con las mismas. */
const made = new Map<string, HTMLCanvasElement>();
const KEEP = 80;
const look = (d: Design, px: number, crop: Crop) => JSON.stringify([px, crop, d.shape, d.base, d.bg, d.layers], (k, v) => (k === 'id' ? undefined : v));

/** `wanted` se pregunta al llegar su turno: si el panel ya cambió, no se pinta. */
export function productThumb(d: Design, px: number, wanted = () => true, crop: Crop = 'close'): Promise<HTMLCanvasElement> {
  const key = look(d, px, crop);
  const job = queue.then(async () => {
    const hit = made.get(key);
    // siempre una copia: un lienzo no puede estar en dos tarjetas a la vez
    if (hit) return copy(hit);
    if (!wanted()) throw new Error('miniatura que ya no hace falta');
    await Promise.all([ensurePhotos([d]), ensureFonts([d])]);
    const c = await onProduct(d, Math.round(px * dpr()), sources, crop);
    made.set(key, copy(c));
    if (made.size > KEEP) made.delete(made.keys().next().value!);
    return c;
  });
  queue = job.catch(() => {});
  return job;
}
function copy(from: HTMLCanvasElement) {
  const c = Object.assign(document.createElement('canvas'), { width: from.width, height: from.height });
  c.getContext('2d')!.drawImage(from, 0, 0);
  return c;
}

/* ---------- miniaturas para la portada ---------- */

/** Lo que se ve del botón armado (solo la cara), a `px` px fijos; un producto, su área entera. */
export const faceThumb = (d: Design, px = 240) => picture(d, px, shapeOf(d.shape).face);

const saveThumb = async (d: Design) => {
  if (d.template || d.draft) return;
  await Promise.all([ensurePhotos([d]), ensureFonts([d])]);
  await store.putThumb(d.id, await toBlob(faceThumb(d), 'image/png')).catch(() => {});
};
hooks.saved = (d) => void saveThumb(d);

/** Botones guardados que aún no tienen miniatura (de antes de la portada): se hacen sin apuro. */
export async function backfillThumbs() {
  const have = new Set((await store.thumbIds().catch(() => [])).map(String));
  const missing = saved().filter((d) => !have.has(d.id));
  if (!missing.length) return;
  await ensurePhotos(missing);
  await ensureFonts(missing);
  await document.fonts.ready;
  for (const d of missing) if (S.designs.includes(d)) await saveThumb(d);
}

/** Solo un fondo, con la forma del botón abierto. */
export function backThumb(bg: Background, shape: Design['shape'], px: number) {
  const c = thumb({ ...newDesign(shape), layers: [], bg }, px);
  c.className = surfaceClass(shape);
  return c;
}

/** Icono de una figura (la misma de «Elementos»). */
export function figureThumb(fig: FigureId, px = 48, ring = false, band = false) {
  const c = document.createElement('canvas');
  c.width = c.height = Math.round(px * dpr());
  const ctx = c.getContext('2d')!;
  ctx.scale(c.width / 48, c.width / 48);
  ctx.translate(24, 24);
  const [w, h] = band ? [34, 12] : figureSize(fig, 34);
  figurePath(ctx, fig, w, h);
  if (ring) { ctx.lineWidth = 3; ctx.strokeStyle = '#18211d'; ctx.stroke(); }
  else { ctx.fillStyle = '#18211d'; ctx.fill(); }
  return c;
}

/* ---------- fotos filtradas ---------- */

let sample: HTMLCanvasElement | undefined;
/** Paisajito de muestra para ver los estilos cuando aún no hay foto. */
function sampleImage() {
  if (sample) return sample;
  sample = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const ctx = sample.getContext('2d')!;
  const sky = ctx.createLinearGradient(0, 0, 0, 64);
  sky.addColorStop(0, '#5aa4d6');
  sky.addColorStop(1, '#f6dbe3');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#f4cc2e';
  ctx.beginPath(); ctx.arc(44, 20, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#25594b';
  ctx.beginPath(); ctx.moveTo(0, 64); ctx.lineTo(0, 44); ctx.lineTo(18, 28); ctx.lineTo(34, 46); ctx.lineTo(48, 36); ctx.lineTo(64, 50); ctx.lineTo(64, 64); ctx.fill();
  ctx.fillStyle = '#b3124c';
  ctx.fillRect(0, 56, 64, 8);
  return sample;
}

const small = new Map<string, HTMLCanvasElement>();
/** La foto (o la muestra) reducida y centrada en un cuadrado de 64 px. */
function smallPhoto(photo: string) {
  const bmp = photo ? bitmaps.get(photo) : undefined;
  if (!bmp) return sampleImage();
  let c = small.get(photo);
  if (!c) {
    c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const k = 64 / Math.min(bmp.width, bmp.height);
    const w = bmp.width * k, h = bmp.height * k;
    c.getContext('2d')!.drawImage(bmp, (64 - w) / 2, (64 - h) / 2, w, h);
    small.set(photo, c);
  }
  return c;
}

/** Miniatura de la foto con un filtro: para elegir el estilo viéndolo. */
export function filterThumb(photo: string, f: Filter) {
  // en una miniatura de 64 px el semitono necesita puntos más grandes para verse
  const out = applyFilter(smallPhoto(photo), f.mode === 'halftone' ? { ...f, dots: Math.min(f.dots ?? 60, 14) } : f);
  out.className = 'filtro-mini';
  return out;
}
