// Trazos propios de las etiquetas (equipaje, mercado, club, recuerdos): centrados en el origen, en mm, planos y livianos.
import type { ShapeLayer, TextLayer } from '../../botones/model';
import { drawing, text } from '../../botones/templates/kit';

type Opts = Partial<ShapeLayer> & { holes?: boolean };
export type Pt = readonly [number, number];
export const n = (v: number) => String(Math.round(v * 100) / 100);
export const poly = (pts: readonly Pt[]) => `M${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
const series = <T>(k: number, at: (i: number) => T) => Array.from({ length: k }, (_, i) => at(i));
const disco = (x: number, y: number, r: number) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;

export const ovalo = (w: number, h: number, o: Opts = {}) =>
  drawing(`M${n(-w / 2)} 0A${n(w / 2)} ${n(h / 2)} 0 1 1 ${n(w / 2)} 0A${n(w / 2)} ${n(h / 2)} 0 1 1 ${n(-w / 2)} 0Z`, [w, h], o);
/** Franjas horizontales que terminan en el borde de un óvalo. */
export const franjasOvalo = (w: number, h: number, k: number, o: Opts = {}) => {
  const a = w / 2, b = h / 2, step = h / (2 * k + 1), half = (y: number) => a * Math.sqrt(Math.max(0, 1 - (y / b) ** 2));
  const d = series(k, (i) => {
    const t = -b + step * (2 * i + 1), u = t + step, p = half(t), q = half(u), arc = (x: number, y: number) => `A${n(a)} ${n(b)} 0 0 1 ${n(x)} ${n(y)}`;
    return `M${n(-p)} ${n(t)}H${n(p)}${arc(q, u)}H${n(-q)}${arc(-p, t)}Z`;
  }).join('');
  return drawing(d, [w, h], o);
};
/** Medio disco: la mitad de abajo, girable con `rot`. */
export const medioDisco = (r: number, o: Opts = {}) => drawing(`M${n(-r)} 0H${n(r)}A${n(r)} ${n(r)} 0 0 1 ${n(-r)} 0Z`, [2 * r, 2 * r], o);

/** Perfil de una cordillera (cumbres y valles) como franjas horizontales; donde hay dos cumbres, la franja se parte. */
export const estratos = (ridge: readonly Pt[], from: number, to: number, bars: number, thick: number, w: number, h: number, o: Opts = {}) => {
  const cross = (y: number) => ridge.slice(1).flatMap(([x2, y2], i) => {
    const [x1, y1] = ridge[i];
    return (y1 - y) * (y2 - y) < 0 ? [x1 + ((y - y1) / (y2 - y1)) * (x2 - x1)] : [];
  }).sort((a, b) => a - b);
  const step = (to - from) / (bars - 1);
  return drawing(series(bars, (i) => {
    const y = from + step * i, up = cross(y), low = cross(y + thick), feet = low.length === up.length ? low : up;
    return series(up.length / 2, (k) => poly([[up[2 * k], y], [up[2 * k + 1], y], [feet[2 * k + 1], y + thick], [feet[2 * k], y + thick]])).join('');
  }).join(''), [w, h], o);
};

/** Escudo de club: recto arriba, en punta abajo. */
const filo = (x: number, w: number, h: number) => h * (-0.12 + 0.62 * Math.max(0, 1 - (Math.abs(x) / (w / 2)) ** 1.5) ** 0.6);
export const escudo = (w: number, h: number, o: Opts = {}) =>
  drawing(poly([[-w / 2, -h / 2], [w / 2, -h / 2], ...series(41, (i): Pt => { const x = (w / 2) * Math.cos((Math.PI * i) / 40); return [x, filo(x, w, h)]; })]), [w, h], o);
/** Las franjas impares de ese escudo, entre `k` verticales. */
export const bastones = (w: number, h: number, k: number, o: Opts = {}) => {
  const s = w / k;
  return drawing(series(Math.floor(k / 2), (j) => {
    const a = -w / 2 + s * (2 * j + 1);
    return poly([[a, -h / 2], [a + s, -h / 2], ...series(9, (i): Pt => { const x = a + s - (s * i) / 8; return [x, filo(x, w, h)]; })]);
  }).join(''), [w, h], o);
};

/** Mancha redonda e irregular: `waves` = [lóbulos, amplitud relativa, fase]. */
export const mancha = (rx: number, ry: number, waves: readonly (readonly [number, number, number])[], o: Opts = {}) =>
  drawing(poly(series(96, (i): Pt => {
    const t = (i / 96) * Math.PI * 2, r = waves.reduce((s, [k, a, f]) => s + a * Math.sin(k * t + f), 1);
    return [rx * r * Math.cos(t), ry * r * Math.sin(t)];
  })), [rx * 2.2, ry * 2.2], o);
/** Puntos repartidos como las semillas de un fruto cortado. */
export const semillas = (count: number, spread: number, r: number, o: Opts = {}) =>
  drawing(series(count, (i) => { const a = i * 2.39996, d = spread * Math.sqrt(i + 0.6); return disco(d * Math.cos(a), d * Math.sin(a), r); }).join(''), [spread * 12, spread * 12], o);
/** Granos de choclo en hileras, dentro de una mazorca de `w` × `h`. */
export const granos = (w: number, h: number, cols: number, rows: number, o: Opts = {}) => {
  const rh = h / rows, half = (y: number) => (w / 2) * Math.sqrt(1 - (y / (h * 0.56)) ** 2) * (y > 0 ? 1 - 0.18 * (y / (h / 2)) : 1);
  const d = series(rows, (j) => {
    const y = -h / 2 + rh * (j + 0.5), W = half(y) * 2, cw = W / cols;
    return series(cols, (i) => {
      const x = -W / 2 + cw * (i + 0.5), a = cw / 2 - 0.28, b = rh / 2 - 0.28, r = Math.min(a, b) * 0.75;
      return `M${n(x - a + r)} ${n(y - b)}H${n(x + a - r)}Q${n(x + a)} ${n(y - b)} ${n(x + a)} ${n(y - b + r)}V${n(y + b - r)}Q${n(x + a)} ${n(y + b)} ${n(x + a - r)} ${n(y + b)}H${n(x - a + r)}Q${n(x - a)} ${n(y + b)} ${n(x - a)} ${n(y + b - r)}V${n(y - b + r)}Q${n(x - a)} ${n(y - b)} ${n(x - a + r)} ${n(y - b)}Z`;
    }).join('');
  }).join('');
  return drawing(d, [w, h], o);
};

/**
 * Bloque de letra Anton a plomo: cada línea trae el cuerpo con que mide lo mismo de ancho. Las acomoda centradas en `y`,
 * con `gap` mm de aire parejo y lugar para las tildes.
 */
export const bloque = (lines: readonly (readonly [texto: string, size: number, o: Partial<TextLayer>])[], gap: number, y: number, maxW: number) => {
  const alto = lines.map(([t, size], i) => size * (0.86 + (i && /[ÁÉÍÓÚÑ]/.test(t) ? 0.17 : 0)));
  let top = y - (alto.reduce((a, b) => a + b, 0) + gap * (lines.length - 1)) / 2;
  return lines.map(([t, size, o], i) => {
    const centro = top + alto[i] - size * 0.43;
    top += alto[i] + gap;
    // Anton dibuja sus mayúsculas algo por encima del centro de la línea
    return text(t, { font: 'Anton', size, maxW, ...o, y: Math.round((centro + size * 0.15) * 100) / 100 });
  });
};
