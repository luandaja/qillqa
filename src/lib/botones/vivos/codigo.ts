// El dato vivo «QR»: un texto o un enlace, escrito a mano o tomado de otra capa.
import { contrast, isHex, luminance, norm } from '../color';
import type { Design, ShapeLayer } from '../model';
import { groundOf } from '../model';
import { codigoQR, trazoQR } from './qr';
import type { VivoQR } from './tipos';
import type { Aviso, Tipo } from './registro';

/** Más largo que esto, los módulos salen minúsculos en cualquier pieza. */
export const QR_MAX = 400;

const drawn = new Map<string, ReturnType<typeof trazoQR>>();
function codigo(text: string) {
  let t = drawn.get(text);
  if (!t) {
    // uno vacío no existe: mientras no haya nada escrito se codifica un espacio
    const grid = codigoQR(text.slice(0, QR_MAX) || ' ')!;
    if (drawn.size > 60) drawn.clear();
    drawn.set(text, (t = trazoQR(grid)));
  }
  return t;
}
const ladoDe = (l: ShapeLayer) => l.drawing?.box[0] ?? 29;

/**
 * Módulo más chico que se lee bien, en mm: impreso, lo que distingue la cámara de un teléfono común; en vinil, lo que la
 * cuchilla corta y se puede pelar sin perder cuadritos.
 */
export const moduloMinimo = (tecnica: { flat: boolean; line: number }) => (tecnica.flat ? Math.max(1, tecnica.line) : 0.4);
const CONTRASTE = 3;
const num = (v: number) => String(Math.round(v * 10) / 10).replace('.', ',');

export const QR: Tipo<VivoQR> = {
  firma: (_l, v, _m, dicho) => dicho(v.text),
  dibujar(l, v, _m, dicho) {
    const { d, lado } = codigo(dicho(v.text));
    l.drawing = { d, box: [lado, lado], holes: true, ...(l.drawing?.fondo ? { fondo: l.drawing.fondo } : {}) };
  },
  // siempre cuadrado y sin borde, que comería los espacios
  ajustar(l) { l.stroke = 0; if (Math.abs(l.w - l.h) > 0.01) l.w = l.h = Math.round(Math.sqrt(l.w * l.h) * 10) / 10; },
  limpiar: (x, { str }) => ({ tipo: 'qr', text: str(x.text, QR_MAX) }),
  avisos(l, v, d, tecnica, dicho) {
    const out: Aviso[] = [], said = dicho(v.text), modulo = Math.min(l.w, l.h) / ladoDe(l), min = moduloMinimo(tecnica);
    if (!said.trim()) return [{ que: 'vacio', text: 'El QR está vacío: escribe un texto o un enlace.' }];
    if (modulo < min * 0.99) {
      const need = Math.ceil(min * ladoDe(l));
      out.push({ que: 'chico', text: `Los cuadritos del QR miden ${num(modulo)} mm y quizá no se lean. Agrándalo a ${need} mm o escribe algo más corto.` });
    }
    const back = detras(d, l), ink = l.surface || l.gradient || !l.filled ? undefined : norm(l.fill);
    if (!back || !ink || !isHex(ink)) out.push({ que: 'fondo', text: 'El QR necesita un color parejo sobre un fondo liso y claro para leerse.' });
    else if (contrast(ink, back) < CONTRASTE) out.push({ que: 'fondo', text: 'El QR casi no contrasta con lo que tiene detrás: usa un color más oscuro o un fondo más claro.' });
    else if (luminance(ink) > luminance(back)) out.push({ que: 'fondo', text: 'El QR es más claro que su fondo y algunos teléfonos no lo leen: mejor oscuro sobre claro.' });
    return out;
  },
};

/** El color liso que se ve detrás de toda la capa; nada si no es uno solo. */
export function detras(d: Pick<Design, 'layers' | 'bg' | 'shape' | 'base'>, l: ShapeLayer): string | undefined {
  if (l.drawing?.fondo) return norm(l.drawing.fondo);
  const at = d.layers.indexOf(l), half = l.w / 2;
  for (let i = at - 1; i >= 0; i--) {
    const x = d.layers[i];
    if (x.hidden || x.opacity < 0.05 || x.type === 'text') continue;
    const w = x.type === 'shape' ? x.w : x.mask.shape === 'none' ? x.w : x.mask.size, h = x.type === 'shape' ? x.h : x.mask.shape === 'none' ? x.w : (x.mask.h ?? x.mask.size);
    const [cx, cy] = x.type === 'image' && x.mask.shape !== 'none' ? [x.mask.x ?? 0, x.mask.y ?? 0] : [x.x, x.y], dx = Math.abs(cx - l.x), dy = Math.abs(cy - l.y);
    if (dx >= w / 2 + half || dy >= h / 2 + half) continue;
    const covers = dx + half <= w / 2 + 0.2 && dy + half <= h / 2 + 0.2;
    const solid = x.type === 'shape' && x.filled && !x.drawing && !x.gradient && !x.surface && !x.grain && x.opacity > 0.98 && isHex(x.fill) && (x.figure === 'rect' || x.figure === 'rounded' || x.figure === 'circle');
    // lo que asoma por detrás a medias, o no es liso, estorba
    return covers && solid ? norm(x.fill) : undefined;
  }
  if (d.bg.kind === 'gradient' || d.bg.kind === 'pattern') return;
  const ground = groundOf(d);
  return isHex(ground) ? norm(ground) : undefined;
}
