// Las hojas de prueba: aros impresos y, en el centro de cada uno, un hueco que corta la Cricut.
// Aro = impresora, hueco = Cricut: la distancia entre sus centros es el desfase en ese punto de la hoja.
import { svgFix } from '../botones/sheet';
import { CRICUT, CUT_ORIGIN, CUT_SIDE, SHEET, type Frame, type Matrix, type Point } from './ajuste';

export const RING = { outer: 36, inner: 28, hole: 8 } as const;

/** Cuatro aros en las esquinas (desde arriba a la izquierda, como el reloj) y uno adentro que dice cómo está girada la hoja y cuál es. */
export interface Sheet {
  readonly id: 'hoja' | 'hoja-corregida' | 'cricut' | 'cricut-corregida';
  readonly frame: Frame; readonly size: Point; readonly fifth: Point; readonly corrected: boolean;
}
const inside = ({ origin: [x, y], wide, tall }: Frame, u: number, v: number): Point => [x + wide * u, y + tall * v];
export const SHEETS: readonly Sheet[] = [
  { id: 'hoja', frame: SHEET, size: [210, 297], fifth: inside(SHEET, 0.25, 0.4), corrected: false },
  { id: 'hoja-corregida', frame: SHEET, size: [210, 297], fifth: inside(SHEET, 0.5, 0.15), corrected: true },
  { id: 'cricut', frame: CRICUT, size: [170, 230], fifth: inside(CRICUT, 0.3, 0.4), corrected: false },
  { id: 'cricut-corregida', frame: CRICUT, size: [170, 230], fifth: inside(CRICUT, 0.5, 0.22), corrected: true },
];
export const sheetNamed = (id: Sheet['id']) => SHEETS.find((s) => s.id === id)!;
export const cornersOf = ({ origin: [x, y], wide, tall }: Frame): Point[] => [[x, y], [x + wide, y], [x + wide, y + tall], [x, y + tall]];
export const ringsOf = (s: Sheet): Point[] => [...cornersOf(s.frame), s.fifth];

const INK = '#000000', FAINT = '#8fc4dc', TEXT = '#33413b';

const circle = (ctx: CanvasRenderingContext2D, [x, y]: Point, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); };

function ring(ctx: CanvasRenderingContext2D, p: Point) {
  const [x, y] = p;
  ctx.beginPath();
  ctx.arc(x, y, RING.outer / 2, 0, Math.PI * 2);
  ctx.arc(x, y, RING.inner / 2, 0, Math.PI * 2, true);
  ctx.fillStyle = INK;
  ctx.fill();
  // dónde debería caer el hueco y una regla de mm hacia los cuatro lados, en celeste: la cámara no la confunde con el aro
  Object.assign(ctx, { strokeStyle: FAINT, lineWidth: 0.2 });
  circle(ctx, p, RING.hole / 2);
  ctx.stroke();
  for (const [ux, uy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    for (let mm = RING.hole / 2 + 1; mm < RING.inner / 2 - 0.5; mm++) {
      const half = mm % 5 ? 0.8 : 1.6;
      ctx.beginPath();
      ctx.moveTo(x + ux * mm - uy * half, y + uy * mm - ux * half);
      ctx.lineTo(x + ux * mm + uy * half, y + uy * mm + ux * half);
      ctx.stroke();
    }
  }
}

/** Dibuja la hoja (1 unidad = 1 mm). `drawn` es la corrección con la que sale impresa. */
export function drawTest(ctx: CanvasRenderingContext2D, s: Sheet, drawn: Matrix, note: string) {
  const [w, h] = s.size, { origin: [x, y], wide, tall } = s.frame;
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.transform(...drawn);
  for (const p of ringsOf(s)) ring(ctx, p);
  // las dos distancias que se miden con regla
  Object.assign(ctx, { strokeStyle: TEXT, fillStyle: TEXT, lineWidth: 0.25, textAlign: 'center', textBaseline: 'middle' });
  const gap = RING.outer / 2 + 2;
  const line = (a: Point, b: Point) => { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); };
  line([x + gap, y], [x + wide - gap, y]);
  line([x, y + gap], [x, y + tall - gap]);
  ctx.font = '600 4.2px "Bricolage Grotesque Variable", sans-serif';
  ctx.fillText(`${wide} mm de centro a centro`, x + wide / 2, y - 4);
  ctx.save();
  ctx.translate(x + 4.5, y + tall / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillText(`${tall} mm de centro a centro`, 0, 0);
  ctx.restore();
  ctx.font = '700 6px "Bricolage Grotesque Variable", sans-serif';
  ctx.fillText('qillqa · hoja de prueba', x + wide / 2, y + tall * 0.66);
  ctx.font = '500 4.2px "Bricolage Grotesque Variable", sans-serif';
  ctx.fillText(note, x + wide / 2, y + tall * 0.66 + 8);
  ctx.fillText('El corte saca el centro de cada aro.', x + wide / 2, y + tall * 0.66 + 15);
  ctx.restore();
}

/** Deja transparente el hueco de cada aro: en «Imprimir y cortar», Design Space corta por ahí. */
export function punch(ctx: CanvasRenderingContext2D, s: Sheet) {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  for (const p of ringsOf(s)) { circle(ctx, p, RING.hole / 2); ctx.fill(); }
  ctx.restore();
}

const n = (v: number) => String(Math.round(v * 1000) / 1000);
/** El SVG que va con la hoja A4: los huecos y una esquinita donde empieza todo corte, para que Design Space lo ponga en el mismo cero. */
export const testCutSvg = (s: Sheet, cut: Matrix) => {
  const [w, h] = s.size, [x, y] = CUT_ORIGIN;
  const holes = ringsOf(s).map(([cx, cy]) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${RING.hole / 2}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}"><g fill="#000000"${svgFix(cut)}><rect x="${x}" y="${y}" width="3" height="3"/>${holes}</g></svg>`;
};

/** Cuadrado de 100 mm (sin corregir) para medir a qué tamaño corta la Cricut. */
export const squareSvg = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${CUT_SIDE}mm" height="${CUT_SIDE}mm" viewBox="0 0 ${CUT_SIDE} ${CUT_SIDE}"><rect width="${CUT_SIDE}" height="${CUT_SIDE}" fill="#000000"/></svg>`;
