import { arco, boton, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { LANA, tejido, telar } from '../../../proyectos/plantillas/_taller/_cusco-tela';
// doce puntas, hilo por hilo: crema sobre cochinilla oscura y el ojo del medio en añil
const E = 10, en = (x: number, y: number, m = 0) => { const a = Math.abs(x - 41.5), b = Math.abs(y - 41.5), u = E - m; return (a < u + 0 && b < 3 * E + 1 - m) || (a < 2 * E + 0.5 - m && b < 2 * E + 0.5 - m) || (a < 3 * E + 1 - m && b < u); };
const giro = (t: string, g: number, o: object) => { const a = arco(t, 24.8, 'arriba', { font: 'DM Serif Display', size: 4.7, color: LANA.c, spacing: 0.35, ...o }); const r = (g * Math.PI) / 180; return { ...a, x: Math.sin(r) * 24.8, y: -Math.cos(r) * 24.8, rot: g }; };
export default { order: 7, style: 'Andino', id: 'andino-chakana-2', name: 'Chakana tejida',
  make: (s: any) => boton(s, LANA.s, () => { const t = telar('s');
    t.donde(0, 84, (x, y) => en(x, y) && 'c');
    t.donde(0, 84, (x, y) => en(x, y, 2.5) && !en(x, y, 3.5) && 'r');
    // el ojo y sus cuatro caminos de rombos
    t.donde(0, 84, (x, y) => { const d = Math.hypot(x - 41.5, y - 41.5); return d < 7 ? 'a' : d < 8.4 ? 'r' : null; });
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const [k, r] of [[15, 3], [23, 3]]) { const cx = 41.5 + a * k, cy = 41.5 + b * k; t.donde(0, 84, (x, y) => { const d = Math.abs(x - cx) + Math.abs(y - cy); return d < r + 1 ? (d < 1.6 ? 'y' : d < 2.6 ? 'c' : 'r') : null; }); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) t.donde(0, 84, (x, y) => { const u = Math.abs(x - 41.5 - a * 13), v = Math.abs(y - 41.5 - b * 13); return Math.max(u, v) < 3 ? (Math.max(u, v) < 1 ? 'c' : 'a') : null; });
    return [...tejido(t), giro('allin', -45, { name: 'Palabra 1', maxW: 18.5 }), giro('kawsay', 45, { name: 'Palabra 2', maxW: 18.5 })] as Layer[]; }) };
