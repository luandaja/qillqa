import { curva, linea, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const C = '#f3e6c8', V = '#2f5d4a';
const ESC = (k: number, dy = 0): Nodo[] => [[-30, -37, 1], [0, -40, 1], [30, -37, 1], [30.6, -6], [24, 17], [12, 31], [0, 39.5, 1], [-12, 31], [-24, 17], [-30.6, -6]].map(([x, y, e]): Nodo => e ? [x * k, y * k + dy, 1] : [x * k, y * k + dy]);
const MITAD: Nodo[] = [[0, -35.6, 1], [0, 34.6, 1], [-10.6, 27.6], [-21, 15], [-26.8, -6], [-26.4, -33.6, 1]];
// media mitad llena y media al aire: la letra cambia de color al cruzar
export default { order: 2, id: 'dep-polo-escudo', name: 'Escudo en el pecho', style: 'Insignia', occasion: 'Deportes', product: 'polo', tech: 'impreso', zone: 'pecho', base: V,
  make: () => ({ layers: justas([
    linea('Contorno', C, 2.4, curva(ESC(1))), pon('Mitad llena', C, curva(MITAD)),
    text('L', { name: 'Inicial 1', font: 'Alfa Slab One', size: 31, color: V, x: -13.4, y: -10, maxW: 22 }), text('S', { name: 'Inicial 2', font: 'Alfa Slab One', size: 31, color: C, x: 13.4, y: -10, maxW: 22 }),
    text('20', { name: 'Año, primera mitad', font: 'Alfa Slab One', size: 13.5, color: V, x: -9.2, y: 14.4, maxW: 16 }), text('11', { name: 'Año, segunda mitad', font: 'Alfa Slab One', size: 13.5, color: C, x: 8.2, y: 14.4, maxW: 16 }),
  ]) }) };
