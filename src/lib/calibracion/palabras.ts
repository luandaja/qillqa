// La calibración dicha en palabras: la usan la página Calibrar y los diálogos de imprimir y cortar.
import { CRICUT, CUT_SIDE, SHEET, isCutNeutral, isNeutral, type Calibration, type Fit, type Frame } from './ajuste';

/** 1.24 → «1,2» */
export const signed = (v: number, digits: number) => (Math.round(v * 10 ** digits) / 10 ** digits).toFixed(digits).replace('.', ',');
export const dateText = (iso: string) => new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

const list = (parts: string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(', ')} y ${parts.at(-1)}` : (parts[0] ?? ''));
const percent = (v: number) => `${signed(v * 100, 1).replace(',0', '')} %`;

function about(fit: Fit, f: Frame): string {
  const parts: string[] = [];
  const moved = [fit.dx && `${signed(Math.abs(fit.dx), 1)} mm a la ${fit.dx > 0 ? 'derecha' : 'izquierda'}`, fit.dy && `${signed(Math.abs(fit.dy), 1)} mm hacia ${fit.dy > 0 ? 'abajo' : 'arriba'}`].filter((v) => typeof v === 'string');
  if (moved.length) parts.push(`se mueve ${list(moved)}`);
  const [x, y] = [f.wide / fit.wide, f.tall / fit.tall];
  if (Math.abs(x - 1) >= 0.0005 || Math.abs(y - 1) >= 0.0005) parts.push(Math.abs(x - y) < 0.001 ? `sale al ${percent((x + y) / 2)}` : `sale al ${percent(x)} de ancho y ${percent(y)} de alto`);
  if (fit.turn) parts.push(`se gira ${signed(Math.abs(fit.turn), 1)}°`);
  return list(parts);
}

/** Qué corrige: «El PDF se mueve 1,2 mm a la derecha.» Vacío si no corrige nada. */
export function describe(c: Calibration): string {
  const out: string[] = [];
  if (!isNeutral(c.sheet, SHEET)) out.push(`El PDF ${about(c.sheet, SHEET)}.`);
  if (!isNeutral(c.cricut, CRICUT)) out.push(`El PNG para Cricut ${about(c.cricut, CRICUT)}.`);
  if (!isCutNeutral(c.cut)) out.push(`El corte sale al ${percent(CUT_SIDE / c.cut.wide)} de ancho y ${percent(CUT_SIDE / c.cut.tall)} de alto.`);
  return out.join(' ');
}
