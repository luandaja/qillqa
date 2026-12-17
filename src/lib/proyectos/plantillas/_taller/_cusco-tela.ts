// Telar del grupo: el de los imanes de Cusco, estirado a la cara del botón (62 mm, 84 hilos), y la faja tejida en redondo.
import { drawing, type Layer } from './_b';
import { LANA, telar, union, type Hilo } from '../lugares/_telar';
export { LANA, telar, type Hilo };
export const ANCHO = 62, HEBRA = ANCHO / 84;
const estira = (ls: Layer[], k = ANCHO / 56) => ls.map((l) => ({ ...l, w: (l as any).w * k, h: (l as any).h * k }) as Layer);
/** Las capas de la tela y, encima, la sombra y el brillo de los hilos. */
export const tejido = (t: ReturnType<typeof telar>, o: { sin?: boolean } = {}) => [...estira(t.capas()), ...(o.sin ? [] : estira(union().slice(-2)))];
export const brillo = () => estira(union().slice(-2));
/** Faja continua en redondo: `filas` de afuera hacia adentro, cada carácter un hilo; '.' deja el fondo. Se escribe en veinteavos de mm y, si no cabe en una capa, sigue en otra. */
const HILO: Record<string, string> = { b: 'hilo blanco', n: 'hilo negro' };
export const chumpi = (filas: readonly string[], r1: number, r0: number, color: Partial<Record<string, string>>) => {
  const E = 20, k = filas[0].length, alto = (r1 - r0) / filas.length, a = (i: number) => (i / k) * 6.283185 + 1.570796, p = (i: number, r: number) => [Math.round(Math.cos(a(i)) * r * E), Math.round(Math.sin(a(i)) * r * E)], d: Record<string, string[]> = {};
  const va = (...v: number[]) => v.map((x, i) => (i && x >= 0 ? ' ' : '') + x).join('');
  filas.forEach((f, j) => { const R = r1 - j * alto + 0.04, q = R - alto - 0.04; for (let i = 0; i < k; i++) { const c = f[i]; if (c === '.') continue; let e = i; while (e < k && e - i < 40 && f[e] === c) e++;
    const g = j % 2 ? 0.13 : -0.13, [A, B, C, D] = [p(i + g, R), p(e + g, R), p(e - g, q), p(i - g, q)], largo = e - i > 4, arco = (r: number, s: number) => `a${Math.round(r * E)} ${Math.round(r * E)} 0 0 ${s} `;
    const t = `M${va(...A)}${largo ? arco(R, 1) : 'l'}${va(B[0] - A[0], B[1] - A[1])}l${va(C[0] - B[0], C[1] - B[1])}${largo ? arco(q, 0) : 'l'}${va(D[0] - C[0], D[1] - C[1])}Z`, l = (d[c] ??= ['']); if (l[l.length - 1].length + t.length > 7900) l.push(''); l[l.length - 1] += t; i = e - 1; } });
  return Object.entries(d).flatMap(([c, l]) => l.map((v, i) => drawing(v, [80 * E, 80 * E], { name: `Faja, ${HILO[c] ?? c}${l.length > 1 ? ` ${i + 1}` : ''}`, fill: color[c]!, w: 80, h: 80 })));
};
export const LETRA: Record<string, string[]> = { A: ['..###..', '.#####.', '##...##', '##...##', '#######', '##...##', '##...##'], Y: ['##...##', '##...##', '.##.##.', '..###..', '..###..', '..###..', '..###..'], L: ['##....', '##....', '##....', '##....', '##....', '######', '######'], U: ['##...##', '##...##', '##...##', '##...##', '##...##', '#######', '.#####.'] };
