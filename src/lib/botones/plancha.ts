// Planchas de stickers: de formas y tamaños distintos, acomodados en hojas A4 o en las imágenes que acepta Design Space.
import { zipBytes, type ZipFile } from '../print/zip';
import { pngWithDpi } from '../print/png';
import type { PdfPage } from '../print/pdf';
import { IDENTITY, isIdentity, type Matrix } from '../calibracion/ajuste';
import type { Point } from '../corte/trazo';
import { shapeOf } from '../productos/superficies';
import { print } from './config';
import { groundOf, type Design, type Sources } from './model';
import { outlineOf, paintArt, traceLoops, type Outline } from './pieza';
import { PAGE, SCALE, a4Pdf, adjust, jpegPage, svgFix, toneForPrint, type Press } from './sheet';

export interface Cutout { readonly w: number; readonly h: number; readonly design: Design; readonly outline: Outline }
export interface Spot { readonly i: number; readonly x: number; readonly y: number }

const { paper, margin, nudge, gap } = print;
/** El borde se imprime un poco más allá del corte: si la hoja se corre, no queda un filo blanco. */
export const BLEED = 1;
/** Lo que se puede usar de la hoja, contando el corrimiento y lo que sobra de borde. */
export const A4: Point = [paper.width - 2 * margin - nudge[0] - BLEED, paper.height - 2 * margin - nudge[1] - BLEED];
const CRICUT: Point = [print.cricut.width, print.cricut.height];

/** Una pieza por copia. `fine` para lo que se imprime o se corta. */
export const cutouts = (list: readonly Design[], src: Sources, detail: 'live' | 'fine' = 'live'): Cutout[] =>
  list.flatMap((design) => {
    const outline = outlineOf(design, src, detail), { x0, y0, x1, y1 } = outline.box;
    return outline.loops.length ? Array.from({ length: design.qty }, () => ({ w: x1 - x0, h: y1 - y0, design, outline })) : [];
  });

/** Acomoda cajas en filas, de la más alta a la más baja. Una hoja por elemento, con el lugar de cada pieza (mm). */
export function pack(boxes: readonly { w: number; h: number }[], [W, H]: Point): Spot[][] {
  const pages: { spots: Spot[]; rows: { x: number; y: number; h: number }[]; y: number }[] = [];
  const order = boxes.map((_, i) => i).sort((a, b) => boxes[b].h - boxes[a].h || a - b);
  for (const i of order) {
    const { w, h } = boxes[i];
    let page = pages.find((p) => p.rows.some((r) => r.x + w <= W && h <= r.h)), row = page?.rows.find((r) => r.x + w <= W && h <= r.h);
    if (!page || !row) {
      page = pages.find((p) => p.y + h <= H);
      if (!page) pages.push((page = { spots: [], rows: [], y: 0 }));
      page.rows.push((row = { x: 0, y: page.y, h }));
      page.y += h + gap;
    }
    page.spots.push({ i, x: row.x, y: row.y });
    row.x += w + gap;
  }
  return pages.map((p) => p.spots);
}
export const sheetsFor = (list: readonly Cutout[]) => pack(list, A4);
export const imagesFor = (list: readonly Cutout[]) => pack(list, CRICUT);

/** Deja el origen en el centro del diseño, con su caja en (x, y) mm. */
const toCentre = (ctx: CanvasRenderingContext2D, { outline: { box } }: Cutout, x: number, y: number, k: number) => ctx.translate((x - box.x0) * k, (y - box.y0) * k);
const backing = ({ design }: Cutout) => groundOf({ ...design, bg: { ...design.bg, kind: 'none' } });
const art = (ctx: CanvasRenderingContext2D, { design }: Cutout, k: number, src: Sources) => {
  const { side } = shapeOf(design.shape);
  ctx.save();
  ctx.translate((-side * k) / 2, (-side * k) / 2);
  paintArt(ctx, design, k, src);
  ctx.restore();
};
const onPaper = ({ x, y }: Spot): Point => [margin + nudge[0] + x, margin + nudge[1] + y];

export function drawStickers(ctx: CanvasRenderingContext2D, list: readonly Cutout[], spots: readonly Spot[], k: number, press: Pick<Press, 'cut'>, src: Sources, fix: Matrix = IDENTITY) {
  ctx.fillStyle = print.sheet;
  ctx.fillRect(0, 0, Math.ceil(paper.width * k), Math.ceil(paper.height * k));
  ctx.save();
  if (!isIdentity(fix)) adjust(ctx, fix, k);
  for (const spot of spots) {
    const piece = list[spot.i];
    ctx.save();
    toCentre(ctx, piece, ...onPaper(spot), k);
    const trace = () => { ctx.beginPath(); traceLoops(ctx, piece.outline.loops, k); };
    trace();
    Object.assign(ctx, { fillStyle: backing(piece), strokeStyle: backing(piece), lineWidth: 2 * BLEED * k, lineJoin: 'round' });
    ctx.fill();
    ctx.stroke();
    art(ctx, piece, k, src);
    if (press.cut) {
      trace();
      Object.assign(ctx, { strokeStyle: print.cut.color, lineWidth: print.cut.width * k });
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

export async function stickersPdf(list: readonly Cutout[], press: Pick<Press, 'cut' | 'tone'>, src: Sources, fix: Matrix = IDENTITY) {
  const pages: PdfPage[] = [];
  for (const spots of sheetsFor(list)) {
    const canvas = Object.assign(document.createElement('canvas'), PAGE), ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    drawStickers(ctx, list, spots, SCALE, press, src, fix);
    if (press.tone) toneForPrint(ctx, PAGE.width, PAGE.height);
    pages.push(await jpegPage(canvas));
  }
  return a4Pdf(pages);
}

const n = (v: number) => String(Math.round(v * 100) / 100);
/** El corte de una hoja A4, en el mismo lugar que el PDF. */
export function stickersSvg(list: readonly Cutout[], spots: readonly Spot[], fix: Matrix = IDENTITY) {
  const paths = spots.map((spot) => {
    const { outline: { loops, box } } = list[spot.i], [x, y] = onPaper(spot);
    return `<path d="${loops.map((loop) => `M${loop.map(([u, v]) => `${n(x + u - box.x0)} ${n(y + v - box.y0)}`).join('L')}Z`).join('')}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${paper.width}mm" height="${paper.height}mm" viewBox="0 0 ${paper.width} ${paper.height}"><g fill="#000000"${svgFix(fix)}>${paths.join('')}</g></svg>`;
}

type File = { name: string; blob: Blob };
const bundle = (files: ZipFile[], zip: string, type: string): File =>
  files.length === 1
    ? { name: files[0].name, blob: new Blob([files[0].bytes as BlobPart], { type }) }
    : { name: zip, blob: new Blob([zipBytes(files) as BlobPart], { type: 'application/zip' }) };

export const stickersCut = (list: readonly Cutout[], name: string, fix: Matrix = IDENTITY): File =>
  bundle(sheetsFor(list).map((spots, i) => ({ name: `${name}-corte-hoja-${i + 1}.svg`, bytes: new TextEncoder().encode(stickersSvg(list, spots, fix)) })), `${name}-corte.zip`, 'image/svg+xml');

const sizeOf = (list: readonly Cutout[], spots: readonly Spot[]): Point =>
  [Math.max(...spots.map((s) => s.x + list[s.i].w)), Math.max(...spots.map((s) => s.y + list[s.i].h))];
const cm = (mm: number) => String(Math.round(mm) / 10).replace('.', ',');

/** PNG de fondo transparente para «Imprimir y cortar»: Design Space corta donde termina cada borde. */
export async function stickersPng(list: readonly Cutout[], press: Pick<Press, 'tone'>, name: string, src: Sources, fix: Matrix = IDENTITY): Promise<File> {
  const files: ZipFile[] = [], images = imagesFor(list);
  for (const [at, spots] of images.entries()) {
    const [w, h] = sizeOf(list, spots);
    const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(w * SCALE), height: Math.round(h * SCALE) }), ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    for (const spot of spots) {
      const piece = list[spot.i];
      ctx.save();
      ctx.save();
      toCentre(ctx, piece, spot.x, spot.y, SCALE);
      ctx.beginPath();
      traceLoops(ctx, piece.outline.loops, SCALE);
      ctx.fillStyle = backing(piece);
      ctx.fill();
      ctx.restore();
      // calibrado: el contorno se queda (por ahí corta) y el dibujo se corre dentro de él
      if (!isIdentity(fix)) { ctx.clip(); adjust(ctx, fix, SCALE); }
      toCentre(ctx, piece, spot.x, spot.y, SCALE);
      art(ctx, piece, SCALE, src);
      ctx.restore();
    }
    if (press.tone) toneForPrint(ctx, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
    canvas.width = canvas.height = 0;
    if (!blob) throw new Error('El navegador no pudo crear la imagen.');
    files.push({ name: `${name}-cricut${images.length > 1 ? `-${at + 1}-de-${images.length}` : ''}-ancho-${cm(w)}cm.png`, bytes: pngWithDpi(new Uint8Array(await blob.arrayBuffer()), print.dpi) });
  }
  return bundle(files, `${name}-cricut.zip`, 'image/png');
}
