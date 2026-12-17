import { ligero } from '../lugares/_retablo';
import { azar, boton, cada, curva, hoja, linea, n, ov, pincelada, pon, text, type Layer, type Nodo } from '../_taller/_b';
// torta de casa vista desde arriba, a sangre: merengue a espátula, rosas de manga en el ruedo, grageas y cinco velas prendidas
const C = { merengue: '#fff4e2', surco: '#f3dcc2', rosa: '#f79ab8', hondo: '#d95f88', luz: '#ffd3e0', letra: '#c9164f', vela: '#2f6fc4' };
const r = azar(11), V = Math.PI * 2, L = (d: string | string[]) => ligero([d].flat().join(''), 10);
// rosa de manga: ocho gajos que giran y terminan en punta
const rosa = (x: number, y: number, R: number, g: number) => { const p = (a: number, q: number): Nodo => [x + Math.cos(a) * q, y + Math.sin(a) * q];
  return { fuera: curva(cada(16, (i): Nodo => p(g + i * V / 16, R * (i % 2 ? 0.8 : 1.02)))), surcos: cada(8, (i) => { const a = g + (i + 0.5) * V / 8; return hoja([p(a, R * 0.84)[0], p(a, R * 0.84)[1]], [p(a + 0.75, R * 0.2)[0], p(a + 0.75, R * 0.2)[1]], R * 0.13, R * 0.1, 0.35); }).join(''), luz: cada(3, (i) => { const a = g + (i + 4.1) * V / 8; return hoja([p(a, R * 0.86)[0], p(a, R * 0.86)[1]], [p(a + 0.62, R * 0.4)[0], p(a + 0.62, R * 0.4)[1]], R * 0.1, R * 0.08, 0.35); }).join('') }; };
const ruedo = [...cada(19, (i) => { const a = i * V / 19 + 0.1; return rosa(Math.cos(a) * 25.6, Math.sin(a) * 25.6, 4.5, r(0, 1)); }), ...cada(4, (i) => i).flatMap((q) => [-0.24, 0, 0.24].map((e) => { const a = (q + 0.5) * V / 4 + e; return rosa(Math.cos(a) * 34, Math.sin(a) * 34, 4.9, r(0, 1)); }))];
const VELAS = cada(5, (i) => { const a = -Math.PI / 2 + (i - 2) * 0.45; return [Math.cos(a) * 16, Math.sin(a) * 14.6 + 1.4] as const; });
const G = ['#f9c62f', '#2fa39a', '#e2442b', '#6d4bb0'], libres = cada(90, () => { const a = r(0, V), q = Math.sqrt(r(0, 1)) * 20; return [Math.cos(a) * q, Math.sin(a) * q, r(0, Math.PI)] as const; }).filter(([x, y]) => !(Math.abs(y - 3.4) < 7.4 && Math.abs(x) < 18.4) && !VELAS.some(([u, v]) => Math.hypot(x - u, (y - v + 2) * 0.5) < 2.8)).filter(([x, y], i, t) => !t.slice(0, i).some(([u, v]) => Math.hypot(x - u, y - v) < 2.4));
const gragea = ([x, y, a]: readonly [number, number, number]) => pincelada([[x - Math.cos(a) * 0.7, y - Math.sin(a) * 0.7, 0.75], [x + Math.cos(a) * 0.7, y + Math.sin(a) * 0.7, 0.75]]);
export default { order: 4, id: 'fiesta-boton-torta-2', name: 'Torta de casa', style: 'Ilustrado', occasion: 'Cumpleaños',
  make: (s: any) => boton(s, C.merengue, () => [
    linea('Espátula', C.surco, 0.8, cada(5, (i) => { const q = 5 + i * 3.9, a = i * 1.7; return cada(2, (j) => { const b = a + j * Math.PI, e = b + 2.1; return `M${n(Math.cos(b) * q)} ${n(Math.sin(b) * q)}A${n(q)} ${n(q * 0.97)} 0 0 1 ${n(Math.cos(e) * q)} ${n(Math.sin(e) * q)}`; }).join(''); })),
    pon('Rosas de manga, sombra', C.surco, ruedo.map((_, i) => i < 19 ? ov(Math.cos(i * V / 19 + 0.1) * 24.4 + 0.2, Math.sin(i * V / 19 + 0.1) * 24.4 + 0.6, 4.5) : '')), pon('Rosas de manga', C.rosa, L(ruedo.map((q) => q.fuera))), pon('Rosas, surcos', C.hondo, L(ruedo.slice(0, 19).map((q) => q.surcos))), pon('Rosas de afuera, surcos', C.hondo, L(ruedo.slice(19).map((q) => q.surcos))), pon('Rosas, brillo', C.luz, L(ruedo.map((q) => q.luz))),
    ...G.map((c, i) => pon(`Grageas ${i + 1}`, c, L(libres.filter((_, j) => j % 4 === i).map(gragea)))),
    pon('Velas, sombra', C.surco, L(VELAS.map(([x, y]) => pincelada([[x + 0.2, y + 2.8, 2], [x + 3, y + 4, 1.4]])))), pon('Velas', C.vela, L(VELAS.map(([x, y]) => pincelada([[x, y + 2.6, 1.8], [x, y - 1.4, 1.7]])))), pon('Velas, rayas', '#ffffff', VELAS.map(([x, y]) => cada(3, (i) => `M${n(x - 0.88)} ${n(y - 0.6 + i * 1.25)}l1.76 -0.7v0.5l-1.76 0.7Z`).join(''))),
    pon('Llamas', '#f47a1c', L(VELAS.map(([x, y], i) => curva([[x - 1.1, y - 3.4], [x - 0.7, y - 5], [x + (i % 2 ? 0.5 : -0.4), y - 7, 1], [x + 0.85, y - 4.9], [x + 1.1, y - 3.4], [x, y - 2.3]])))), pon('Llamas, centro', '#ffe27a', VELAS.map(([x, y]) => ov(x, y - 3.4, 0.5, 0.8))),
    text('Piero', { name: 'Nombre', font: 'Pacifico', size: 14.6, color: C.letra, y: 3.8, rot: -5, maxW: 33, shadowX: 0.5, shadowY: 0.8, shadowBlur: 0, shadowColor: C.surco }),
  ] as Layer[]) };
