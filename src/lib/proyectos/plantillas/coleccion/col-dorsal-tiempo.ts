import { text, type Template } from '../../../botones/templates/kit';
import { cerca } from '../_coleccion';
import { dorsal } from './_dorsal';

export default {
  order: 12,
  id: 'col-dorsal-tiempo', name: 'Dorsal con tu tiempo', style: 'Colección', occasion: 'Deportes',
  fits: ['square'],
  make: () => dorsal(
    [text('52:10', { name: 'Tiempo', font: 'Anton', size: 18, color: cerca, y: 2, maxW: 44 })],
    { carrera: 'VALLE SAGRADO', distancia: '10 km', tiempo: '52:10', ritmo: '5:13', fecha: 'may 2026' }, 'Tiempo',
  ),
} satisfies Template;
