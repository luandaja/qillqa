import { text, type Template } from '../../../botones/templates/kit';
import { dorsal } from './_dorsal';

export default {
  order: 11,
  id: 'col-dorsal', name: 'Dorsal de carrera', style: 'Colección', occasion: 'Deportes',
  fits: ['square'],
  make: () => dorsal(
    [text('1287', { name: 'Dorsal', font: 'Anton', size: 22, color: '#a83a2f', y: 1.8, maxW: 44 })],
    { carrera: 'MEDIA DE CUSCO', distancia: '21,1 km', tiempo: '1:58:40', ritmo: '5:37', fecha: 'sep 2026' },
  ),
} satisfies Template;
