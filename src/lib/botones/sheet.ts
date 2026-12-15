// Hoja A4: dónde cae cada botón, el PDF para imprimir y el SVG de corte (sacado de expediente-32).
import { heartD, print, radiusAt, shapePath, type Shape, type Spot } from './config';
import { pdfBytes, type PdfPage } from '../print/pdf';
import { zipBytes, type ZipFile } from '../print/zip';
import { pngWithDpi } from '../print/png';
import { IDENTITY, isIdentity, type Matrix } from '../calibracion/ajuste';

export interface Stamp {
  readonly shape: Shape;
  readonly paint: (ctx: CanvasRenderingContext2D, scale: number) => void | Promise<void>;
}

const { paper, margin, gap, nudge } = print;
export const SCALE = print.dpi / print.inch;
export const PAGE = { width: Math.round(paper.width * SCALE), height: Math.round(paper.height * SCALE) };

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

export const printedAt = ([x, y]: Spot): Spot => [x + nudge[0], y + nudge[1]];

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

export interface Press { cut: boolean; tone: boolean; fold: boolean; safe: boolean }

/** Corre, gira o estira lo que se dibuje desde aquí (mm). Sin calibración no toca nada. */
export const adjust = (ctx: CanvasRenderingContext2D, [a, b, c, d, e, f]: Matrix, scale: number) => ctx.transform(a, b, c, d, e * scale, f * scale);

const paintSheet = async (ctx: CanvasRenderingContext2D, stamps: readonly Stamp[], scale: number, press: Press, fix = IDENTITY) => {
  ctx.fillStyle = print.sheet;
  ctx.fillRect(0, 0, Math.ceil(paper.width * scale), Math.ceil(paper.height * scale)); // sin filo gris en la última fila
  if (!stamps[0]) return;
  const slots = slotsFor(stamps[0].shape).map(printedAt);
  ctx.save();
  if (!isIdentity(fix)) adjust(ctx, fix, scale);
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
  ctx.restore();
};

export const perSheet = (shape: Shape) => slotsFor(shape).length;

/** Dibuja una hoja a cualquier escala (px por mm): sirve para la vista previa y para el PDF. `fix` es la calibración (solo en el PDF). */
export const drawSheet = paintSheet;

const pageOf = async (stamps: readonly Stamp[], press: Press, fix: Matrix): Promise<PdfPage> => {
  const canvas = Object.assign(document.createElement('canvas'), PAGE);
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  await paintSheet(ctx, stamps, SCALE, press, fix);
  if (press.tone) toneForPrint(ctx, PAGE.width, PAGE.height);
  return jpegPage(canvas);
};

/** Una hoja A4 ya dibujada, lista para el PDF. Suelta la memoria del canvas. */
export const jpegPage = async (canvas: HTMLCanvasElement): Promise<PdfPage> => {
  const { width, height } = canvas;
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', print.jpeg));
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error('El navegador no pudo crear la hoja.');
  return { jpeg: new Uint8Array(await blob.arrayBuffer()), width, height };
};
export const a4Pdf = (pages: readonly PdfPage[]) => new Blob([pdfBytes(pages, [paper.width, paper.height]) as BlobPart], { type: 'application/pdf' });

/** Un PDF A4 de una hoja dibujada en mm (la hoja de prueba de la calibración). */
export const pagePdf = async (draw: (ctx: CanvasRenderingContext2D) => void): Promise<Blob> => {
  const canvas = Object.assign(document.createElement('canvas'), PAGE), ctx = canvas.getContext('2d')!;
  ctx.fillStyle = print.sheet;
  ctx.fillRect(0, 0, PAGE.width, PAGE.height);
  ctx.scale(SCALE, SCALE);
  draw(ctx);
  return a4Pdf([await jpegPage(canvas)]);
};

export const sheetsPdf = async (stamps: readonly Stamp[], press: Press, fix: Matrix = IDENTITY): Promise<Blob> => {
  const pages: PdfPage[] = [];
  for (const sheet of sheetsOf(stamps, perSheet(stamps[0].shape))) pages.push(await pageOf(sheet, press, fix));
  return a4Pdf(pages);
};

const n = (v: number) => String(Math.round(v * 1000) / 1000);
/** La corrección como atributo de SVG (nada si no hay). */
export const svgFix = (m: Matrix) => (isIdentity(m) ? '' : ` transform="matrix(${m.map((v) => +v.toFixed(5)).join(' ')})"`);

/** `fix`: la corrección de tamaño del corte. El desfase no va aquí: Design Space no respeta la posición, se corrige en lo impreso. */
export const cutSvg = (stamps: readonly Stamp[], fix: Matrix = IDENTITY): string => {
  const slots = stamps[0] ? slotsFor(stamps[0].shape).map(printedAt) : [];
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${paper.width}mm" height="${paper.height}mm" viewBox="0 0 ${paper.width} ${paper.height}"><g fill="#000000"${svgFix(fix)}>${shapes}</g></svg>`;
};

export const cutDownload = (stamps: readonly Stamp[], name: string, fix: Matrix = IDENTITY): { name: string; blob: Blob } => {
  const encoder = new TextEncoder();
  const pages: ZipFile[] = sheetsOf(stamps, perSheet(stamps[0].shape)).map((sheet, i) => ({
    name: `${name}-corte-hoja-${i + 1}.svg`,
    bytes: encoder.encode(cutSvg(sheet, fix)),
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

const cricutPng = async (stamps: readonly Stamp[], { tone, fold, safe }: Pick<Press, 'tone' | 'fold' | 'safe'>, fix: Matrix): Promise<Uint8Array> => {
  const s = stamps[0].shape;
  const { cols, tall } = gridOf(s);
  const [w, h] = cricutSize(s, stamps.length);
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(w * SCALE), height: Math.round(h * SCALE) });
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const spotOf = (i: number): Spot => [(i % cols) * (s.side + gap) * SCALE, (Math.floor(i / cols) * (tall + gap) - liftOf(s)) * SCALE];
  for (const [i, stamp] of stamps.entries()) {
    ctx.save();
    ctx.translate(...spotOf(i));
    ctx.save();
    outline(ctx, s, SCALE);
    ctx.clip();
    await stamp.paint(ctx, SCALE);
    // calibrado: el contorno (por ahí corta) se queda y el dibujo se corre; debajo queda el de antes y tapa el filo que se destapa
    if (!isIdentity(fix)) {
      const [x, y] = spotOf(i);
      ctx.translate(-x, -y);
      adjust(ctx, fix, SCALE);
      ctx.translate(x, y);
      await stamp.paint(ctx, SCALE);
    }
    if (fold) guideLine(ctx, s, SCALE, 'fold');
    if (safe) guideLine(ctx, s, SCALE, 'safe');
    ctx.restore();
    ctx.restore();
  }
  if (tone) toneForPrint(ctx, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  canvas.width = canvas.height = 0;
  if (!blob) throw new Error('El navegador no pudo crear la imagen.');
  return pngWithDpi(new Uint8Array(await blob.arrayBuffer()), print.dpi);
};

/** Un PNG (o un zip con varios) con todas las copias; el nombre de cada archivo dice qué ancho ponerle en Design Space. */
export const cricutDownload = async (stamps: readonly Stamp[], press: Pick<Press, 'tone' | 'fold' | 'safe'>, name: string, fix: Matrix = IDENTITY): Promise<{ name: string; blob: Blob }> => {
  const shape = stamps[0].shape;
  const groups = sheetsOf(stamps, perCricut(shape));
  const files: ZipFile[] = [];
  for (const [i, group] of groups.entries()) {
    const part = groups.length > 1 ? `-${i + 1}-de-${groups.length}` : '';
    files.push({ name: `${name}-cricut${part}-ancho-${cm(cricutSize(shape, group.length)[0])}cm.png`, bytes: await cricutPng(group, press, fix) });
  }
  return files.length === 1
    ? { name: files[0].name, blob: new Blob([files[0].bytes as BlobPart], { type: 'image/png' }) }
    : { name: `${name}-cricut.zip`, blob: new Blob([zipBytes(files) as BlobPart], { type: 'application/zip' }) };
};
