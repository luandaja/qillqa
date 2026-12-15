import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

const X = [-21.5, -12.9, -4.3, 4.3, 12.9, 21.5];
const ventana = (x: number) => `M${x - 3.8} -9h7.6v14h-7.6Z`;
// cada tambor es un texto: se cambia cifra por cifra
export default {
  order: 5,
  id: 'num-stk-odometro', name: 'Odómetro', style: 'Números', occasion: 'Números y récords',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      placa(56, 33, 4, { name: 'Tablero', fill: '#1b1d22' }),
      drawing(X.slice(0, 5).map(ventana).join(''), [56, 33], { name: 'Tambores', fill: '#f3efe3' }),
      drawing(ventana(X[5]), [56, 33], { name: 'Último tambor', fill: '#d8412f' }),
      ...[...'128450'].map((c, i) => text(c, { name: `Cifra ${i + 1}`, font: 'Anton', size: 9.6, color: i === 5 ? '#f3efe3' : '#1b1d22', x: X[i], y: -0.6, maxW: 7 })),
      drawing('M-28 -2.2h56v0.4h-56Z', [56, 33], { name: 'Pliegue', fill: '#1b1d22', opacity: 0.35 }),
      text('km y sigue andando', { name: 'Frase', font: 'Space Grotesk Variable', weight: 700, size: 4, color: '#f3efe3', y: 10.8, maxW: 50 }),
    ],
  }),
} satisfies AreaTemplate;
