// Textos alineados a un lado: su `x` es el borde de ese lado y no el centro. Aquí, lo que mira o mueve un texto por lo que se ve.
import { alignOf, layerBox, type Align, type Layer, type TextLayer } from './model';

const r2 = (v: number) => Math.round(v * 100) / 100 || 0;

/** Del ancla de la capa al centro de lo que se ve, en mm de la pieza. Solo un texto alineado a un lado lo tiene corrido. */
export function alCentro(l: Layer): [dx: number, dy: number] {
  if (l.type !== 'text' || !alignOf(l)) return [0, 0];
  const { cx = 0, cy = 0 } = layerBox(l), a = (l.rot * Math.PI) / 180;
  return [cx * Math.cos(a) - cy * Math.sin(a), cx * Math.sin(a) + cy * Math.cos(a)];
}
/** Cambia `l` con `fn` sin que su centro se mueva de lugar. */
function quieto<L extends Layer>(l: L, fn: (l: L) => void) {
  const [ax, ay] = alCentro(l);
  fn(l);
  const [bx, by] = alCentro(l);
  if (ax !== bx || ay !== by) Object.assign(l, { x: r2(l.x + ax - bx), y: r2(l.y + ay - by) });
}
/** Alinea el texto a un lado, o lo centra (`undefined`). Su caja queda donde estaba: solo se mueven entre sí los renglones. */
export const alinear = (l: TextLayer, to: Align | undefined) => quieto(l, (t) => { if (to) t.align = to; else delete t.align; });
/** Gira la capa alrededor de lo que se ve. */
export const girarA = (l: Layer, deg: number) => quieto(l, (t) => { t.rot = deg; });
/** Pone en `x` o en `y` el centro de lo que se ve. */
export function centrarEn(l: Layer, { x, y }: { x?: number; y?: number }) {
  const [dx, dy] = alCentro(l);
  if (x !== undefined) l.x = r2(x - dx);
  if (y !== undefined) l.y = r2(y - dy);
}
