// Hoja A4: dónde cae cada botón, el PDF para imprimir y el SVG de corte (sacado de expediente-32).
import { heartD, print, radiusAt, shapePath, type Shape, type Spot } from './config';
import { pdfBytes, type PdfPage } from '../print/pdf';
import { zipBytes, type ZipFile } from '../print/zip';
import { pngWithDpi } from '../print/png';

export interface Stamp {
  readonly shape: Shape;
  readonly paint: (ctx: CanvasRenderingContext2D, scale: number) => void | Promise<void>;
}

const { paper, margin, gap, nudge } = print;
const SCALE = print.dpi / print.inch;
const PAGE = { width: Math.round(paper.width * SCALE), height: Math.round(paper.height * SCALE) };

const fitting = (room: number, size: number) => Math.max(1, Math.floor((room - margin * 2 + gap) / (size + gap)));
const startsOf = (size: number, count: number) => Array.from({ length: count }, (_, i) => margin + i * (size + gap));

/** Lugares en la hoja para piezas de `w` × `h` mm (esquina de arriba a la izquierda). */
export const slotsOf = (w: number, h = w): Spot[] => {
  const xs = startsOf(w, fitting(paper.width, w));
  const ys = startsOf(h, fitting(paper.height, h));
  return ys.flatMap((y) => xs.map((x): Spot => [x, y]));
};

export const sheetsOf = <T>(items: readonly T[], each: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / each) }, (_, s) => items.slice(s * each, (s + 1) * each));

export const printedAt = ([x, y]: Spot, [right, down]: Spot = [0, 0]): Spot => [x + nudge[0] + right, y + nudge[1] + down];

/** Alto real del corte (el corazón es más ancho que alto) y cuánto sube su caja cuadrada para calzar en él. */
const tallOf = (s: Shape) => (s.heart ? s.face * (s.tall ?? 1) + (s.side - s.face) : s.side);
const liftOf = (s: Shape) => (s.side - tallOf(s)) / 2;
const slotsFor = (s: Shape) => slotsOf(s.side, tallOf(s));

const outline = (ctx: CanvasRenderingContext2D, s: Shape, scale: number, size = s.side) => {
  ctx.beginPath();
  shapePath(ctx, s, size, (s.side * scale) / 2, (s.side * scale) / 2, scale);
};

/** Línea de doblez (borde de la cara) o zona segura, impresa. La zona segura queda en la cara: solo para pruebas. */
const guideLine = (ctx: CanvasRenderingContext2D, s: Shape, scale: number, which: 'fold' | 'safe') => {
  const { width, dash, [which]: colors } = print.guide;
  ctx.save();
  outline(ctx, s, scale, which === 'fold' ? s.face : s.face - print.safe * 2);
  ctx.lineWidth = width * scale;
  ctx.setLineDash(dash.map((v) => v * scale));
  for (const [i, color] of colors.entries()) {
    ctx.lineDashOffset = i * dash[0] * scale;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.restore();
};

// aclara los tonos oscuros para que en papel se vean como en pantalla
const { gamma, shadows, luma, strip } = print.tone;
const GAIN = Float32Array.from({ length: 256 }, (_, level) => {
  if (level === 0) return 1;
  const share = level / 255;
  const lifted = level + (255 * share ** (1 / gamma) - level) * (1 - share) ** shadows;
  return lifted / level;
});
export const toneForPrint = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  for (let top = 0; top < height; top += strip) {
    const rows = Math.min(strip, height - top);
    const image = ctx.getImageData(0, top, width, rows);
    const d = image.data;
    for (let i = 0; i < d.length; i += 4) {
      const g = GAIN[(d[i] * luma[0] + d[i + 1] * luma[1] + d[i + 2] * luma[2]) >> 8];
      d[i] *= g; d[i + 1] *= g; d[i + 2] *= g;
    }
    ctx.putImageData(image, 0, top);
  }
};

export interface Press { cut: boolean; tone: boolean; fold: boolean; safe: boolean; shift: Spot }

const paintSheet = async (ctx: CanvasRenderingContext2D, stamps: readonly Stamp[], scale: number, press: Press) => {
  ctx.fillStyle = print.sheet;
  ctx.fillRect(0, 0, paper.width * scale, paper.height * scale);
  if (!stamps[0]) return;
  const slots = slotsFor(stamps[0].shape).map((s) => printedAt(s, press.shift));
  for (const [i, stamp] of stamps.entries()) {
    const [x, y] = slots[i];
    ctx.save();
    ctx.translate(x * scale, (y - liftOf(stamp.shape)) * scale);
    ctx.save();
    outline(ctx, stamp.shape, scale);
    ctx.clip();
    await stamp.paint(ctx, scale);
    ctx.restore();
    if (press.fold) guideLine(ctx, stamp.shape, scale, 'fold');
    if (press.safe) guideLine(ctx, stamp.shape, scale, 'safe');
    if (press.cut) {
      outline(ctx, stamp.shape, scale);
      Object.assign(ctx, { strokeStyle: print.cut.color, lineWidth: print.cut.width * scale });
      ctx.stroke();
    }
    ctx.restore();
  }
};

export const perSheet = (shape: Shape) => slotsFor(shape).length;

/** Dibuja una hoja a cualquier escala (px por mm): sirve para la vista previa y para el PDF. */
export const drawSheet = paintSheet;

const pageOf = async (stamps: readonly Stamp[], press: Press): Promise<PdfPage> => {
  const canvas = Object.assign(document.createElement('canvas'), PAGE);
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  await paintSheet(ctx, stamps, SCALE, press);
  if (press.tone) toneForPrint(ctx, PAGE.width, PAGE.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', print.jpeg));
  canvas.width = canvas.height = 0; // suelta la memoria de la hoja
  if (!blob) throw new Error('El navegador no pudo crear la hoja.');
  return { jpeg: new Uint8Array(await blob.arrayBuffer()), ...PAGE };
};

export const sheetsPdf = async (stamps: readonly Stamp[], press: Press): Promise<Blob> => {
  const pages: PdfPage[] = [];
  for (const sheet of sheetsOf(stamps, perSheet(stamps[0].shape))) pages.push(await pageOf(sheet, press));
  return new Blob([pdfBytes(pages, [paper.width, paper.height]) as BlobPart], { type: 'application/pdf' });
};

const n = (v: number) => String(Math.round(v * 1000) / 1000);

export const cutSvg = (stamps: readonly Stamp[], shift: Spot): string => {
  const slots = stamps[0] ? slotsFor(stamps[0].shape).map((s) => printedAt(s, shift)) : [];
  const shapes = stamps
    .map(({ shape }, i) => {
      const { side, round } = shape;
      const [x, y] = slots[i];
      const r = radiusAt(shape, side);
      if (shape.heart) return `<path d="${heartD(side, x + side / 2, y + tallOf(shape) / 2, n, shape.face)}"/>`;
      return round
        ? `<circle cx="${n(x + side / 2)}" cy="${n(y + side / 2)}" r="${n(side / 2)}"/>`
        : `<rect x="${n(x)}" y="${n(y)}" width="${n(side)}" height="${n(side)}"${r ? ` rx="${n(r)}" ry="${n(r)}"` : ''}/>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${paper.width}mm" height="${paper.height}mm" viewBox="0 0 ${paper.width} ${paper.height}"><g fill="#000000">${shapes}</g></svg>`;
};

export const cutDownload = (stamps: readonly Stamp[], shift: Spot, name: string): { name: string; blob: Blob } => {
  const encoder = new TextEncoder();
  const pages: ZipFile[] = sheetsOf(stamps, perSheet(stamps[0].shape)).map((sheet, i) => ({
    name: `${name}-corte-hoja-${i + 1}.svg`,
    bytes: encoder.encode(cutSvg(sheet, shift)),
  }));
  return pages.length === 1
    ? { name: pages[0].name, blob: new Blob([pages[0].bytes as BlobPart], { type: 'image/svg+xml' }) }
    : { name: `${name}-corte.zip`, blob: new Blob([zipBytes(pages) as BlobPart], { type: 'application/zip' }) };
};

// PNG para «Imprimir y cortar» de Design Space (no acepta PDF): las copias en una grilla con fondo transparente,
// así Design Space corta el contorno de cada botón. Cada imagen cabe en el área de impresión de Cricut.
const gridOf = (s: Shape) => {
  const tall = tallOf(s);
  const cols = Math.max(1, Math.floor((print.cricut.width + gap) / (s.side + gap)));
  const rows = Math.max(1, Math.floor((print.cricut.height + gap) / (tall + gap)));
  return { cols, rows, tall };
};

/** Botones por imagen para Cricut. */
export const perCricut = (s: Shape) => { const { cols, rows } = gridOf(s); return cols * rows; };

/** Tamaño en mm de la imagen con `count` botones (la grilla se llena por filas, de izquierda a derecha). */
export const cricutSize = (s: Shape, count: number): Spot => {
  const { cols, tall } = gridOf(s);
  const across = Math.min(cols, count), down = Math.ceil(count / cols);
  return [across * s.side + (across - 1) * gap, down * tall + (down - 1) * gap];
};

const cm = (mm: number) => String(Math.round(mm) / 10).replace('.', ',');

const cricutPng = async (stamps: readonly Stamp[], { tone, fold, safe }: Pick<Press, 'tone' | 'fold' | 'safe'>): Promise<Uint8Array> => {
  const s = stamps[0].shape;
  const { cols, tall } = gridOf(s);
  const [w, h] = cricutSize(s, stamps.length);
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(w * SCALE), height: Math.round(h * SCALE) });
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  for (const [i, stamp] of stamps.entries()) {
    ctx.save();
    ctx.translate((i % cols) * (s.side + gap) * SCALE, (Math.floor(i / cols) * (tall + gap) - liftOf(s)) * SCALE);
    ctx.save();
    outline(ctx, s, SCALE);
    ctx.clip();
    await stamp.paint(ctx, SCALE);
    ctx.restore();
    if (fold) guideLine(ctx, s, SCALE, 'fold');
    if (safe) guideLine(ctx, s, SCALE, 'safe');
    ctx.restore();
  }
  if (tone) toneForPrint(ctx, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error('El navegador no pudo crear la imagen.');
  return pngWithDpi(new Uint8Array(await blob.arrayBuffer()), print.dpi);
};

/** Un PNG (o un zip con varios) con todas las copias; el nombre de cada archivo dice qué ancho ponerle en Design Space. */
export const cricutDownload = async (stamps: readonly Stamp[], press: Pick<Press, 'tone' | 'fold' | 'safe'>, name: string): Promise<{ name: string; blob: Blob }> => {
  const shape = stamps[0].shape;
  const groups = sheetsOf(stamps, perCricut(shape));
  const files: ZipFile[] = [];
  for (const [i, group] of groups.entries()) {
    const part = groups.length > 1 ? `-${i + 1}-de-${groups.length}` : '';
    files.push({ name: `${name}-cricut${part}-ancho-${cm(cricutSize(shape, group.length)[0])}cm.png`, bytes: await cricutPng(group, press) });
  }
  return files.length === 1
    ? { name: files[0].name, blob: new Blob([files[0].bytes as BlobPart], { type: 'image/png' }) }
    : { name: `${name}-cricut.zip`, blob: new Blob([zipBytes(files) as BlobPart], { type: 'application/zip' }) };
};
