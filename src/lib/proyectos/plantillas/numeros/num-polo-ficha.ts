import { caja, pon, text, type Layer } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// el rótulo pegado a la izquierda y el dato a la derecha, como en una placa; cada uno crece hacia el centro
const R = '#c3242f', M = '#1f2b4d', X = -121;
const filas: [string, string][] = [['MODELO', '1994'], ['MOTOR', '2 piernas'], ['COMBUSTIBLE', 'chicharrón'], ['FRENOS', 'no tiene']];
export default { order: 2, id: 'num-polo-ficha', name: 'Ficha técnica de quien lo usa', style: 'Números', occasion: 'Números y récords', product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: justas([
    text('FICHA TÉCNICA', { name: 'Título', font: 'Archivo Black', size: 27.4, color: R, x: X - 1, align: 'left', y: -106, maxW: 242 }),
    pon('Rayas', M, [caja(X, -80, 242, 6), ...[0, 1, 2].map((i) => caja(X, -30 + i * 50, 242, 2.4)), caja(X, 120, 242, 6)]),
    ...filas.flatMap(([a, b], i): Layer[] => [text(a, { name: `Rótulo ${i + 1}`, font: 'Bebas Neue', size: 19, color: M, x: X, align: 'left', y: -50 + i * 50, maxW: 84 }), text(b, { name: `Valor ${i + 1}`, font: 'Archivo Black', size: 25.4, color: M, x: -X, align: 'right', y: -52.4 + i * 50, maxW: 150 })]),
  ]) }) };
