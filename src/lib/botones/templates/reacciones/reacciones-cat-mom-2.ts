import { azar, boton, linea, n, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// la ropa negra de quien tiene gato
const pelos = (semilla: number, k: number, l0: number, l1: number) => { const r = azar(semilla), out: string[] = []; while (out.length < k) { const x = r(-31, 31), y = r(-31, 31), a = r(0, 6.28), l = r(l0, l1), c = r(-0.24, 0.24) * l, u = Math.cos(a) * l, v = Math.sin(a) * l, h = r(-0.1, 0.1);
  if ([0, 0.25, 0.5, 0.75, 1].some((t) => Math.abs(x + u * t) < 23 && Math.abs(y + v * t - 13.4) < 5) && r() > 0.04) continue; out.push(`M${n(x)} ${n(y)}c${n(u * 0.3 - v * c / l)} ${n(v * 0.3 + u * c / l)} ${n(u * 0.7 - v * (c / l + h))} ${n(v * 0.7 + u * (c / l + h))} ${n(u)} ${n(v)}`); } return out; };
export default { order: 9, id: 'reacciones-cat-mom-2', name: 'Mamá de gata (pelos)', style: 'Kawaii', occasion: 'Mascotas',
  make: (s: any) => boton(s, '#17151a', () => [
    linea('Pelos, oscuros', '#9c4e1f', 0.2, pelos(5, 50, 5, 13)), linea('Pelos', '#e8862f', 0.22, pelos(17, 76, 6, 16)), linea('Pelos, claros', '#f9cf98', 0.2, pelos(29, 44, 4, 12)), linea('Pelos, gruesos', '#ee9238', 0.34, pelos(83, 12, 8, 17)),
    text('mamá de Pelusa', { name: 'Bordado', font: 'Pacifico', size: 6, color: '#f7efe2', y: 14, maxW: 44 }),
  ] as Layer[]) };
