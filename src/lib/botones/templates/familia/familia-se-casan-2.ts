import { arco, boton, duo, look, penumbra, photo, text } from '../../../proyectos/plantillas/_taller/_b';
const C = '#fbeccb';
export default { id: 'familia-se-casan-2', name: '¡Se casan! (foto)', style: 'Fotos', occasion: 'Boda',
  make: (s: any) => boton(s, '#0e0d0d', () => [
    photo(66, { photo: '', muestra: 'pareja@500,330,500,310', y: -2, filter: look(duo('#100d0c', '#cfc9c0')) }), penumbra('#0c0a0a', 14, 34),
    arco('¡se casan!', 22.9, 'abajo', { name: 'Noticia', font: 'DM Serif Display', size: 11.2, spacing: 0.1, color: C, maxW: 60 }),
    text('12.06.2027', { name: 'Fecha', font: 'DM Serif Display', size: 4, color: C, y: 13, maxW: 24 }),
  ]) };
