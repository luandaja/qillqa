import { bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

/** Los cuatro dedos: centro, giro. */
const DEDOS = [[-18.6, -8.6, -28], [-7.2, -19.4, -9], [7.2, -19.4, 9], [18.6, -8.6, 28]] as const;

export default {
  order: 33,
  id: 'fam-foto-huella', name: 'Foto en la huella', style: 'Fotos', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#ffc94d', b: '#ffd97a', pattern: 'lunares', tile: 7 }),
      layers: [
        ...DEDOS.map(([x, y, rot], i) => shape('circle', 10.4, { name: `Dedo ${i + 1}`, h: 13.6, x, y, rot, fill: '#2b3a67', group: 'huella' })),
        shape('circle', 34, { name: 'Almohadilla', h: 32, y: 4.6, fill: '#2b3a67', group: 'huella' }),
        hueco('circle', 27.6, 0, 4.4, { stroke: 1, color: '#ffffff' }),
        shape('cinta', round ? 38 : 46, { name: 'Cinta', h: 10, y: round ? 20 : 21.6, fill: '#e4572e' }),
        text('LUNA', { name: 'Nombre', font: 'Titan One', size: 6.4, color: '#ffffff', y: round ? 19.2 : 20.8, maxW: 25 }),
      ],
    });
  },
} satisfies Template;
