import { bg, dims, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const GAJOS_PEPITAS = 'M6.14-16.18L7.4-16.18L7.4 16.18L6.14 16.18L6.14 2.59C5.73 2.39 5.39 2.1 5.11 1.75L-1.09 12.45C-1.4 12.96-2.16 12.5-1.87 11.99L4.58 0.86L-1.34 3.06C-1.19 3.41-1.04 4.23-1.52 4.41C-2 4.58-2.41 3.86-2.52 3.5L-6.8 5.09C-7.35 5.29-7.66 4.45-7.12 4.25L-2.44 2.51C-2.34 2.39-2.2 2.33-2.04 2.36L4.31 0L-7.12-4.25C-7.66-4.45-7.35-5.29-6.8-5.09L4.58-0.86L-1.87-11.99C-2.17-12.52-1.38-12.95-1.09-12.45L5.11-1.75C5.39-2.1 5.73-2.39 6.14-2.59ZM-2.88-4.96C-2.27-6.24-1.13-5.69-1.74-4.42C-2.35-3.14-3.49-3.69-2.88-4.96Z';

export default {
  order: 3,
  id: 'amor-sv-boton-media-izq', name: 'Media naranja (izquierda)', style: 'Ilustrado', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#fbe8d0' }),
      layers: [
        drawing('M8.99-17.98A17.98 17.98 0 0 0 8.99 17.98Z', [17.98, 35.96], { name: 'Cáscara', x: 0.29, y: -0.29, fill: '#ec7f12', group: 'naranja' }),
        drawing('M8.99-17.98A17.98 17.98 0 0 0 8.99 17.98Z', [17.98, 35.96], { name: 'Parte blanca', w: 16.18, h: 32.36, x: 1.19, y: -0.29, fill: '#fff4dd', group: 'naranja' }),
        drawing('M8.99-17.98A17.98 17.98 0 0 0 8.99 17.98Z', [17.98, 35.96], { name: 'Pulpa', w: 14.92, h: 29.84, x: 1.82, y: -0.29, fill: '#f7a531', group: 'naranja' }),
        drawing(GAJOS_PEPITAS, [14.8, 32.36], { name: 'Gajos y pepitas', x: 1.88, y: -0.29, fill: '#fff4dd', group: 'naranja' }),
        text('MI MEDIA', { name: 'Frase', font: 'Fredoka Variable', size: 5.51, weight: 700, color: '#1f3b6e', spacing: 0.33, ...(round ? { y: -23.21, curve: 86.17, maxW: 40.6 } : { y: -22.8, maxW: 46.4, x: 0.16 }) }),
        text('Ana', { name: 'Nombre', font: 'Pacifico', size: 5.8, color: '#1f3b6e', y: 22.79, maxW: 20.3 }),
      ],
    });
  },
} satisfies Template;
