import { boton, duo, look, penumbra, photo, text, type Layer } from '../_taller/_b';
const C = '#fbe7c8';
export default { order: 37, id: 'temp-foto-hal-naranja-2', name: 'Susto', style: 'Fotos', occasion: 'Halloween y Canción Criolla',
  make: (s: any) => boton(s, '#140a08', () => [
    photo(66, { photo: '', muestra: 'viajera@560,400,430,290', y: 0, filter: look(duo('#1a0a06', '#f08a2c')) }), penumbra('#140a08', 16, 34),
    text('31 de octubre', { name: 'Fecha', font: 'DM Serif Display', size: 3.6, color: C, x: -9.6, y: 4.9, maxW: 22 }),
    text('susto', { name: 'Frase', font: 'DM Serif Display', size: 18.5, color: C, x: 0.4, y: 14.4, maxW: 42 }),
  ] as Layer[]) };
