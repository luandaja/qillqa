import { boton, cada, caja, girar, linea, n, pon, text, type Layer } from '../_taller/_b';
// la pila de borradores: cada hoja jura que es la última y solo la de encima lleva sello
const P = ['#d9c6a0', '#e6d6b4', '#f0e4c8', '#f8efda'], T = '#2b2420', R = '#c3271f';
const hoja = (i: number, g: number, x: number, y: number, titulo: string, tx: number, maxW: number): Layer[] => girar([
  pon(`Hoja ${i + 1}, sombra`, '#b39a6e', caja(-38, -2.3, 76, 70)), pon(`Hoja ${i + 1}`, P[i], caja(-38, -1.6, 76, 70)),
  text(titulo, { name: `Título ${i + 1}`, font: 'Special Elite', size: 5.6, color: T, x: tx, y: 4.2, maxW }) ], g, x, y);
export default { order: 18, id: 'fiesta-boton-logre-2', name: 'Ahora sí final', style: 'Ilustrado', occasion: 'Graduación',
  make: (s: any) => boton(s, '#6b4a35', () => [
    ...hoja(0, 1.6, 0, -25.4, 'tesis final', 0.5, 36), ...hoja(1, -2, 0, -16, 'tesis final 2', -3, 44), ...hoja(2, 1.2, 0, -6.6, 'tesis final final', 0, 53), ...hoja(3, -1.8, 0, 3.4, 'ahora sí final', 0, 53),
    ...girar([ linea('Renglones', '#c9b68e', 0.5, cada(4, (i) => `M-21 ${n(9.6 + i * 3.6)}H${n([21, 18, 21, 9][i])}`)) ], -1.8, 0, 3.4),
    ...girar([ pon('Sello, marco', R, caja(-17, -5, 34, 10) + caja(-16, -4, 32, 8), { holes: true }), text('APROBADO', { name: 'Sello', font: 'Archivo Black', size: 5.1, color: R, y: 0.2, spacing: 0.2, maxW: 30 }) ], -9, 0.6, 16.9),
  ]) };
