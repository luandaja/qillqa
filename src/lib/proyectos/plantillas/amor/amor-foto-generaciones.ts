import { arc, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

const ARCOS = [
  { quien: 'Abuela', x: -18.2, y: 0, w: 15.6, color: '#e8a24a' },
  { quien: 'Mamá', x: 0, y: -3.4, w: 18.6, color: '#f6dcc0' },
  { quien: 'Yo', x: 18.2, y: 0, w: 15.6, color: '#e27d60' },
];

export default {
  order: 36,
  id: 'amor-foto-generaciones', name: 'Tres generaciones (3 fotos)', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s) => {
    const { round } = dims(s);
    const sube = round ? 2 : 3.6;
    const titulo = { name: 'Título', font: 'Archivo Black', size: 3.9, spacing: 0.3, color: '#f6dcc0' };
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#5d1f3a' }),
      layers: [
        shape('semicirculo', 64, { name: 'Loma', h: 30, y: 24, fill: '#7c2b48' }),
        ...ARCOS.map((a) => ({ ...a, y: a.y - sube })).flatMap(({ quien, x, y, w, color }) => [
          shape('arch', w + 2.6, { name: `Marco de ${quien}`, h: w + 8.4, x, y: y + 2.9, fill: color }),
          hueco('arch', w, x, y, { name: `Foto de ${quien}` }),
          text(quien.toUpperCase(), { name: quien, font: 'Archivo Black', size: 3.1, color: '#5d1f3a', x, y: y + w / 2 + 3, maxW: w }),
        ]),
        round ? arc('round', 'TRES GENERACIONES', 'top', titulo) : text('TRES GENERACIONES', { ...titulo, size: 4.9, y: -22.4, maxW: 51 }),
        text('un solo corazón', { name: 'Frase', font: 'Pacifico', size: round ? 5.6 : 7, color: '#f6dcc0', y: round ? 19 : 20.6 }),
      ],
    });
  },
} satisfies Template;
