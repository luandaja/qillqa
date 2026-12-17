import { boton, hueco, text } from '../../../proyectos/plantillas/_taller/_b';
// dos tomas del fotomatón, encimadas: lo único blanco es el canto que las separa
export default { order: 9, id: 'familia-amigas-polaroid-2', name: 'Amigas x siempre (fotomatón)', style: 'Fotos', occasion: 'Amistad',
  make: (s: any) => boton(s, '#f7f5f0', () => [
    { ...hueco('rect', 62, 0, -19.4, { h: 40, rot: -7, name: 'Foto 1' }), photo: '', muestra: 'amigas@500,560,420,190' }, { ...hueco('rect', 66, 1.4, 20.6, { h: 41, rot: 6, stroke: 1.5, color: '#ffffff', name: 'Foto 2' }), photo: '', muestra: 'salon@500,425,420,190' },
    text('x siempre', { name: 'Frase', font: 'Permanent Marker', size: 10.4, color: '#1c46c9', x: -1, y: 0.6, rot: -9, maxW: 50 }),
  ]) };
