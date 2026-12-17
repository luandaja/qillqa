// Torta vista un poco desde arriba: el manjar cubre la tapa y chorrea por el borde, el bizcocho va debajo y una hilera de crema la cierra.
import { comun, crece, funde, junta, menos, ovalo, palo, traza, type Campo } from './_cumple-cera';
interface Torta { cx?: number; /** centro de la tapa */ y: number; rx: number; ry: number; alto: number; /** ranura entre partes (0 = se tocan) */ calado?: number; /** lo que está parado encima */ encima?: Campo; /** copos de crema al pie (0 = sin crema) */ copos?: number; fino: number }
const GOTAS: readonly [number, number, number][] = [[-0.93, 0.36, 1], [-0.75, 0.56, 1.15], [-0.56, 0.2, 0.85], [-0.36, 0.14, 0.8], [-0.12, 0.14, 0.8], [0.12, 0.18, 0.85], [0.34, 0.15, 0.8], [0.55, 0.22, 0.9], [0.75, 0.54, 1.15], [0.93, 0.24, 0.9]];
export const torta = ({ cx = 0, y, rx, ry, alto, calado = 0, encima, copos = 0, fino }: Torta) => {
  const arco = (u: number) => Math.sqrt(Math.max(0, 1 - u * u)) * ry, g = rx * 0.052, tapa = ovalo(cx, y, rx, ry);
  const manjar = funde(g * 1.6, tapa, ...GOTAS.map(([u, l, k]) => palo([[cx + u * rx * 0.97, y + arco(u) - g, g * k * 0.95], [cx + u * rx * 0.97, y + arco(u) + alto * l - g, g * k]])));
  const lado: Campo = (x, v) => { const u = (x - cx) / rx; return Math.max(Math.abs(x - cx) - rx, y - v, v - (y + alto + arco(Math.min(1, Math.abs(u))))); };
  const r = (rx * 1.04) / (copos || 1), crema = copos ? junta(...Array.from({ length: copos }, (_, i) => { const u = -1 + (2 * i + 1) / copos; return ovalo(cx + u * rx * 1.02, y + alto + arco(u * 0.99) - r * 0.1, r - calado * 0.34, r * 0.92); })) : undefined;
  const c = [cx - rx * 1.15, y - ry - fino * 3, cx + rx * 1.15, y + ry + alto + r * 1.4 + fino * 3] as const, T = (f: Campo) => traza(f, c, fino);
  return { manjar: T(encima ? menos(manjar, crece(encima, calado)) : manjar), lado: T(menos(lado, crece(manjar, calado), ...(crema && calado ? [crece(crema, calado)] : []))), brillo: T(comun(crece(tapa, -ry * 0.2), (x) => x - cx + rx * 0.1, menos(crece(tapa, -ry * 0.2), (x, v) => tapa(x - rx * 0.03, v - ry * 0.12) + ry * 0.2))), crema: crema ? T(crema) : '' };
};
