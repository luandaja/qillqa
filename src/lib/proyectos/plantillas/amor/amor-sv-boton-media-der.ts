import { bg, dims, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const GAJOS_PEPITAS = 'M-7.4-16.18L-6.14-16.18L-6.14-2.59C-5.73-2.39-5.39-2.1-5.11-1.75L1.09-12.45C1.38-12.95 2.17-12.52 1.87-11.99L-4.58-0.86L6.8-5.09C7.35-5.29 7.66-4.45 7.12-4.25L-4.31 0L2.04 2.36C2.2 2.33 2.34 2.39 2.44 2.51L7.12 4.25C7.66 4.45 7.35 5.29 6.8 5.09L2.52 3.5C2.41 3.86 2 4.58 1.52 4.41C1.04 4.23 1.19 3.41 1.34 3.06L-4.58 0.86L1.87 11.99C2.16 12.5 1.4 12.96 1.09 12.45L-5.11 1.75C-5.39 2.1-5.73 2.39-6.14 2.59L-6.14 16.18L-7.4 16.18ZM1.74-4.42C1.13-5.69 2.27-6.24 2.88-4.96C3.49-3.69 2.35-3.14 1.74-4.42Z';

export default {
  order: 4,
  id: 'amor-sv-boton-media-der', name: 'Media naranja (derecha)', style: 'Ilustrado', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#fbe8d0' }),
      layers: [
        drawing('M-8.99-17.98A17.98 17.98 0 0 1-8.99 17.98Z', [17.98, 35.96], { name: 'Cáscara', x: -0.29, y: -0.29, fill: '#ec7f12', group: 'naranja' }),
        drawing('M-8.99-17.98A17.98 17.98 0 0 1-8.99 17.98Z', [17.98, 35.96], { name: 'Parte blanca', w: 16.18, h: 32.36, x: -1.19, y: -0.29, fill: '#fff4dd', group: 'naranja' }),
        drawing('M-8.99-17.98A17.98 17.98 0 0 1-8.99 17.98Z', [17.98, 35.96], { name: 'Pulpa', w: 14.92, h: 29.84, x: -1.82, y: -0.29, fill: '#f7a531', group: 'naranja' }),
        drawing(GAJOS_PEPITAS, [14.8, 32.36], { name: 'Gajos y pepitas', x: -1.88, y: -0.29, fill: '#fff4dd', group: 'naranja' }),
        text('NARANJA', { name: 'Frase', font: 'Fredoka Variable', size: 5.51, weight: 700, color: '#1f3b6e', spacing: 0.33, ...(round ? { y: -23.21, curve: 86.17, maxW: 40.6 } : { y: -22.8, maxW: 46.4, x: 0.16 }) }),
        text('José', { name: 'Nombre', font: 'Pacifico', size: 5.8, color: '#1f3b6e', y: 22.5, maxW: 21.7 }),
      ],
    });
  },
} satisfies Template;
