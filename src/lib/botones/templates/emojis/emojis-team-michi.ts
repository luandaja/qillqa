// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 13,
  // complementaria: gato naranja sobre azul aciano con lunares; azul marino para el texto
  id: 'emojis-team-michi', name: 'Team michi (gato)', style: 'Varsity', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const navy = '#1B2F6B';
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#9DBEF2', b: '#BCD3F8', tile: 9 }),
      layers: [
        asset('gato', 28 * k, { y: -3 * k }),
        asset('huellitas', 9 * k, { x: 13 * k, y: -13 * k, rot: 20 }),
        text('TEAM', { font: 'Archivo Black', size: 5, color: navy, spacing: 1, y: -20 * k }),
        text('MICHI', { font: 'Alfa Slab One', size: round ? 10.5 : 9.5, color: navy, spacing: 0.5, y: round ? 19 : 17, ...drop('#FFFFFF', 0.7) }),
      ],
    };
  },
  // a 25 mm «TEAM» quedaría en 2 mm: va solo el gato, más grande, y MICHI (medidas de la cara de 25)
  variants: {
    round25: () => ({
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#9DBEF2', b: '#BCD3F8', tile: 4.5 }),
      layers: [
        asset('gato', 15.5, { y: -2.2 }),
        text('MICHI', { font: 'Alfa Slab One', size: 4.6, color: '#1B2F6B', spacing: 0.3, y: 8.4, ...drop('#FFFFFF', 0.4) }),
      ],
    }),
  },
};

export default plantilla;
