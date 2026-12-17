import { caja, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// el letrero de cuarto de cualquier ventana de Lima, la noche en que tocaron María y José
const R = '#c3161c', N = '#1b1b1d', B = '#f4f2ec';
export default { order: 53, id: 'nav-lima-polo-cuarto', name: 'Se alquila cuarto', style: 'Tipográfico', occasion: 'Navidad', product: 'polo', tech: 'impreso', zone: 'frente', base: B,
  make: () => ({ layers: justas([
    pon('Letrero', R, caja(-122, -136, 244, 150) + caja(-122, 93, 244, 8)),
    text('SE ALQUILA', { name: 'Título 1', font: 'Anton', size: 50, color: B, y: -98, spacing: 1, maxW: 224 }), text('CUARTO', { name: 'Título 2', font: 'Anton', size: 90, color: B, y: -24, spacing: 1, maxW: 224 }),
    text('para pareja tranquila,', { name: 'Condición 1', font: 'Permanent Marker', size: 19, color: N, y: 36, rot: -1.5, maxW: 226 }), text('sin niños ni burro', { name: 'Condición 2', font: 'Permanent Marker', size: 23, color: N, y: 67, rot: -1.5, maxW: 226 }),
    text('RAZÓN: BELÉN', { name: 'Razón', font: 'Anton', size: 24, color: R, y: 127, spacing: 1, maxW: 224 }),
  ]) }) };
