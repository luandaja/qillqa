import { shape, type Template } from '../../../botones/templates/kit';
import { boton, dato, plena, SANGRE, serif } from '../_foto';

export default {
  order: 44,
  id: 'fiesta-foto-nacio', name: 'Ya llegó', style: 'Fotos', occasion: 'Baby shower',
  make: (s) => boton(s, '#bcd3e6', (round) => [
    plena({ bright: 4 }, { x: 12 }),
    shape('rect', 24, { name: 'Campo', h: SANGRE, x: round ? -21.5 : -23, fill: '#bcd3e6' }),
    serif('Mateo', 12, 0, { name: 'Nombre', x: round ? -16.4 : -17.4, rot: -90, color: '#16304a', maxW: round ? 42 : 50 }),
    dato('3,2 kg, 50 cm', 0, { name: 'Datos', x: round ? -23.8 : -25.6, rot: -90, color: '#16304a', size: 2.5, maxW: round ? 30 : 48 }),
  ]),
} satisfies Template;
