// Miniaturas que comparten paneles, inspector e imprimir: botones, fondos, figuras y fotos filtradas.
import { SHAPES } from '../../lib/botones/config';
import { applyFilter, figurePath, figureSize, newDesign, paint, type Background, type Design, type Filter, type FigureId } from '../../lib/botones/model';
import { bitmaps, sources } from './state';

const dpr = () => window.devicePixelRatio || 1;

/** El botón entero, recortado con su forma. */
export function thumb(d: Design, px: number) {
  const c = document.createElement('canvas');
  c.width = c.height = Math.round(px * dpr());
  const ctx = c.getContext('2d')!;
  const { side, round } = SHAPES[d.shape];
  ctx.beginPath();
  if (round) ctx.arc(c.width / 2, c.width / 2, c.width / 2, 0, Math.PI * 2);
  else ctx.rect(0, 0, c.width, c.width);
  ctx.clip();
  paint(ctx, d, c.width / side, sources);
  return c;
}

/** Solo un fondo, con la forma del botón abierto. */
export function backThumb(bg: Background, shape: Design['shape'], px: number) {
  const c = thumb({ ...newDesign(shape), layers: [], bg }, px);
  if (SHAPES[shape].round) c.className = 'redondo';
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
  const out = applyFilter(smallPhoto(photo), f);
  out.className = 'filtro-mini';
  return out;
}
