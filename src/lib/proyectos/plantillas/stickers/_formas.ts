// Siluetas de los stickers: trazos centrados en el origen, en mm. Lo que se corta es esta forma con su borde.
import type { ShapeLayer } from '../../../botones/model';
import { drawing } from '../../../botones/templates/kit';

type Pt = readonly [number, number];
const f = (v: number) => String(Math.round(v * 100) / 100);
const poly = (pts: readonly Pt[]) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z`;
const solid = (d: string, w: number, h: number, o: Partial<ShapeLayer>) => drawing(d, [w, h], o);

/** Octógono regular de `w` mm. */
export const octogono = (w: number, o: Partial<ShapeLayer>) => {
  const r = w / 2, c = r * Math.tan(Math.PI / 8);
  return solid(poly([[-c, -r], [c, -r], [r, -c], [r, c], [c, r], [-c, r], [-r, c], [-r, -c]]), w, w, o);
};
/** Rectángulo de esquinas redondas. */
export const placa = (w: number, h: number, r: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, y = h / 2, a = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${f(dx)} ${f(dy)}`;
  return solid(`M${f(-x + r)} ${f(-y)}H${f(x - r)}${a(r, r)}V${f(y - r)}${a(-r, r)}H${f(-x + r)}${a(-r, -r)}V${f(-y + r)}${a(r, -r)}Z`, w, h, o);
};
/** Señal de ruta que apunta a la derecha. */
export const senal = (w: number, h: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, y = h / 2;
  return solid(poly([[-x, -y], [x - h * 0.42, -y], [x, 0], [x - h * 0.42, y], [-x, y]]), w, h, o);
};
/** Globo de diálogo con la cola abajo a la izquierda; la caja incluye la cola (`t` mm). */
export const globo = (w: number, h: number, t: number, r: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, top = -h / 2, low = h / 2 - t, a = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${f(dx)} ${f(dy)}`;
  return solid(`M${f(-x + r)} ${f(top)}H${f(x - r)}${a(r, r)}V${f(low - r)}${a(-r, r)}H${f(-x + r + t * 1.5)}L${f(-x + r * 0.7)} ${f(h / 2)}L${f(-x + r + t * 0.25)} ${f(low)}H${f(-x + r)}${a(-r, -r)}V${f(top + r)}${a(r, -r)}Z`, w, h, o);
};
/** Entrada de cine: muescas redondas a los lados. */
export const entrada = (w: number, h: number, n: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, y = h / 2;
  return solid(`M${f(-x)} ${f(-y)}H${f(x)}V${f(-n)}a${n} ${n} 0 0 0 0 ${f(2 * n)}V${f(y)}H${f(-x)}V${f(n)}a${n} ${n} 0 0 0 0 ${f(-2 * n)}Z`, w, h, o);
};
/** Boleta: recta arriba, cortada en dientes abajo. */
export const boleta = (w: number, h: number, teeth: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, y = h / 2, s = w / teeth, d = s * 0.5;
  const zig = Array.from({ length: teeth * 2 + 1 }, (_, i): Pt => [x - (i * s) / 2, i % 2 ? y : y - d]);
  return solid(poly([[-x, -y], [x, -y], ...zig]), w, h, o);
};
/** Etiqueta de regalo: punta recortada a la izquierda y el agujero del cordel. */
export const etiqueta = (w: number, h: number, o: Partial<ShapeLayer>) => {
  const x = w / 2, y = h / 2, c = h * 0.3, g = h * 0.07, gx = -x + c * 0.62;
  return drawing(`${poly([[-x + c, -y], [x, -y], [x, y], [-x + c, y], [-x, y - c], [-x, -y + c]])}M${f(gx - g)} 0a${f(g)} ${f(g)} 0 1 0 ${f(2 * g)} 0a${f(g)} ${f(g)} 0 1 0 ${f(-2 * g)} 0Z`, [w, h], { holes: true, ...o });
};
