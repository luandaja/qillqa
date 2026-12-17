import { arco, boton, text } from '../../../proyectos/plantillas/_taller/_b';
// las oes dan toda la vuelta hasta alcanzar a la ge
export default { order: 16, id: 'emojis-gol-2', name: 'Gooool', style: 'Varsity', occasion: 'Deportes',
  make: (s: any) => boton(s, '#0f4a2f', () => [arco('gooooooooooooooooooool', 21, 'arriba', { name: 'Grito', font: 'Anton', size: 12.2, color: '#f8f5ea', rot: 0, maxW: 131 }), text('2 a 1', { name: 'Marcador', font: 'Anton', size: 7, color: '#f5c62c', y: 0.4, maxW: 24 })]) };
