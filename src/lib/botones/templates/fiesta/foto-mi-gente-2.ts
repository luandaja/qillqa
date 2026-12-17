import { bg } from '../kit';
import { boton, look, photo, shape, text } from '../../../proyectos/plantillas/_taller/_b';
// afiche de fiesta chicha: trama negra sobre el degradado, como sale de la malla
export default { order: 2, id: 'foto-mi-gente-2', name: 'Mi gente (trama)', style: 'Fotos',
  make: (s: any) => ({ ...boton(s, '#ff5a1f', () => [
    photo(66, { photo: '', muestra: 'salon@500,340,540,320', y: -1, filter: look({ mode: 'halftone', dark: '#150a12', light: '#ff4f5e', dots: 128, contrast: 34, bright: 12 }) }),
    shape('rect', 74, { name: 'Tinta fucsia', h: 37, y: -18.5, fill: '#ff1f8f', fill2: '#ff1f8f00', gradient: true, opacity: 0.5 }), shape('rect', 74, { name: 'Tinta naranja', h: 37, y: 18.5, fill: '#ff8a0000', fill2: '#ff9a00', gradient: true, opacity: 0.7 }),
    text('mi gente', { name: 'Frase', font: 'Shrikhand', size: 13.4, color: '#fff4d9', y: 14.6, rot: -4, maxW: 42, outline: 1.1, outlineColor: '#150a12' }),
  ]) }) };
