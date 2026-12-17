// Vista de arriba, a plomo: la tela en gajos, su faja con letra y la sombra en el suelo. La comparten el paraguas (Cusco) y la sombrilla (Lima).
import { cada, curva, n, ov, type Nodo, type Pt } from './_b';
const en = (cx: number, cy: number) => (g: number, r: number): Pt => [cx + Math.sin((g * Math.PI) / 180) * r, cy - Math.cos((g * Math.PI) / 180) * r];
/** Contorno de la tela: entre varilla y varilla el borde se mete `mella` (paraguas tenso) o queda recto. */
export const tela = (cx: number, cy: number, R: number, gajos: number, mella: number, g0 = 0) => { const p = en(cx, cy), k = 360 / gajos; return curva(cada(gajos, (i) => i).flatMap((i): Nodo[] => [[...p(g0 + i * k, R), 1] as Nodo, p(g0 + (i + 0.5) * k, R * (Math.cos(Math.PI / gajos) - mella))])); };
export const gajo = (cx: number, cy: number, R: number, gajos: number, mella: number, i: number, g0 = 0, r0 = 0) => { const p = en(cx, cy), k = 360 / gajos, a = p(g0 + i * k, R), b = p(g0 + (i + 1) * k, R), m = p(g0 + (i + 0.5) * k, R * (Math.cos(Math.PI / gajos) - mella)), o = p(g0 + (i + 0.5) * k, r0);
  return curva([[...o, 1], [...a, 1], m, [...b, 1]] as Nodo[]); };
export const varillas = (cx: number, cy: number, R: number, gajos: number, g0 = 0) => { const p = en(cx, cy); return cada(gajos, (i) => { const a = p(g0 + (i * 360) / gajos, 1), b = p(g0 + (i * 360) / gajos, R); return `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`; }); };
export const anillo = (cx: number, cy: number, a: number, b: number) => ov(cx, cy, b) + ov(cx, cy, a);
export { en };
