import { boton, photo, pincelada, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
import { look } from '../../../proyectos/plantillas/_taller/_b';
// una sola anotación de plumón sobre la ecografía: el círculo que se pasa de largo al cerrar
const A = '#ffd52b', cx = 0.8, cy = 2;
const vuelta = Array.from({ length: 31 }, (_, i): [number, number, number] => { const t = i / 30, a = -2.1 + t * 7.1, k = 1 + t * 0.07; return [cx + Math.cos(a) * 22.6 * k + Math.sin(a * 2) * 0.5, cy + Math.sin(a) * 12.6 * k, 0.6 + 0.75 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.06))]; });
export default { id: 'familia-ya-viene-2', name: 'Ahí está', style: 'Fotos', occasion: 'Baby shower',
  make: (s: any) => boton(s, '#07080a', () => [
    photo(65, { photo: '', muestra: 'ecografia@500,230,420,170', y: -2.4, filter: look({}) }),
    pon('Círculo de plumón', A, pincelada(vuelta)),
    text('¡ahí está!', { name: 'Anotación', font: 'Permanent Marker', size: 5.8, color: A, x: 1.6, y: 19.7, rot: -4, maxW: 34 }),
    text('14 feb 2027', { name: 'Fecha', font: 'JetBrains Mono', weight: 700, size: 2.9, color: '#e8ecef', y: 25.4, maxW: 22 }),
  ] as Layer[]) };
