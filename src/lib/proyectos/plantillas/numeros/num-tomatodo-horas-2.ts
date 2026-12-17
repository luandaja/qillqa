import { caja, pon, text, type Layer } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const A = '#2763b3', R = '#c3242f', F = { font: 'Space Grotesk Variable', weight: 700, size: 8.7 };
// de arriba abajo, como baja el agua: la hora y la excusa de esa hora; la raya crece mientras queda menos
const H: [string, string][] = [['8 am', 'ya voy'], ['10 am', 'falta poco'], ['12 m', 'baño'], ['2 pm', 'otra vez'], ['4 pm', 'casi'], ['6 pm', 'llénalo']];
export default { order: 9, id: 'num-tomatodo-horas-2', name: 'Agua por horas, con excusas', style: 'Números', occasion: 'Números y récords', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => { const y = (i: number) => -41 + i * 18.4; return { layers: justas([
    pon('Rayas', A, H.map((_, i) => caja(-37.5, y(i), 24 + i * 10.2, 2.2))), pon('Canto de la escala', A, caja(-37.5, -54, 1.2, 107.4)),
    ...H.flatMap(([h, e], i): Layer[] => [text(h, { ...F, name: `Hora ${i + 1}`, color: A, x: -34, align: 'left', y: y(i) - 5, maxW: 26 }), text(e, { ...F, name: `Excusa ${i + 1}`, color: R, x: 37, align: 'right', y: y(i) - 5, maxW: 44 })]),
  ]) }; } };
