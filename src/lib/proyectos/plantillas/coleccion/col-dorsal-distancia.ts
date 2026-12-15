import { text, type Template } from '../../../botones/templates/kit';
import { cerca } from '../_coleccion';
import { dorsal } from './_dorsal';

export default {
  order: 13,
  id: 'col-dorsal-distancia', name: 'Dorsal con la distancia', style: 'Colección', occasion: 'Deportes',
  fits: ['square'],
  make: () => dorsal(
    [text('42,2 km', { name: 'Distancia', font: 'Anton', size: 15, color: cerca, y: 1.8, maxW: 44 })],
    { carrera: 'MARATÓN DE LIMA', distancia: '42,2 km', tiempo: '4:26:00', ritmo: '6:18', fecha: 'may 2027' }, 'Distancia',
  ),
} satisfies Template;
