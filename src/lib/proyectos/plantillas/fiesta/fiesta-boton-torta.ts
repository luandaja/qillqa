import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const BANDERINES_ROSADOS = 'M-32.4-5.58L-26.2-3.8L-29.3 1.82ZM-12.87-1.25L-6.67-0.65L-9.77 5.56ZM6.66-0.64L12.86-1.22L9.76 5.58ZM26.19-3.75L32.39-5.51L29.29 1.88Z';
const BANDERINES_AMARILLOS = 'M-32.39-2.83L-26.19-1.45L-29.29 4.37ZM-12.86 0.26L-6.66 0.46L-9.76 6.87ZM6.67-0.37L12.87-1.35L9.77 5.65ZM26.2-4.72L32.4-6.88L29.3 0.71Z';
const TORTA = 'M-13.57-0.9L13.57-0.9A1.51 1.51 0 0 1 15.08 0.61L15.08 8.45A1.51 1.51 0 0 1 13.57 9.96L-13.57 9.96A1.51 1.51 0 0 1-15.08 8.45L-15.08 0.61A1.51 1.51 0 0 1-13.57-0.9ZM-8.74-9.95L8.75-9.95A1.21 1.21 0 0 1 9.96-8.74L9.96-2.11A1.21 1.21 0 0 1 8.75-0.9L-8.74-0.9A1.21 1.21 0 0 1-9.95-2.11L-9.95-8.74A1.21 1.21 0 0 1-8.74-9.95Z';
const CREMA = 'M-15.08 1.81L15.08 1.81L15.08 4.8Q15.08 7.24 12.57 7.24Q10.05 7.24 10.05 4.8Q10.05 5.61 7.54 5.61Q5.03 5.61 5.03 4.8Q5.03 7.24 2.51 7.24Q0 7.24 0 4.8Q0 5.61-2.51 5.61Q-5.03 5.61-5.03 4.8Q-5.03 7.24-7.54 7.24Q-10.05 7.24-10.05 4.8Q-10.05 5.61-12.57 5.61Q-15.08 5.61-15.08 4.8ZM-9.95-7.24L9.95-7.24L9.95-4.75Q9.95-2.71 7.46-2.71Q4.98-2.71 4.98-4.75Q4.98-4.07 2.49-4.07Q0-4.07 0-4.75Q0-2.71-2.49-2.71Q-4.98-2.71-4.98-4.75Q-4.98-4.07-7.46-4.07Q-9.95-4.07-9.95-4.75Z';
const VELAS = 'M-5.9-3.32L-5.24-3.32A0.5 0.5 0 0 1-4.74-2.82L-4.74 2.82A0.5 0.5 0 0 1-5.24 3.32L-5.9 3.32A0.5 0.5 0 0 1-6.4 2.82L-6.4-2.82A0.5 0.5 0 0 1-5.9-3.32ZM-0.33-3.32L0.33-3.32A0.5 0.5 0 0 1 0.83-2.82L0.83 2.82A0.5 0.5 0 0 1 0.33 3.32L-0.33 3.32A0.5 0.5 0 0 1-0.83 2.82L-0.83-2.82A0.5 0.5 0 0 1-0.33-3.32ZM5.24-3.32L5.9-3.32A0.5 0.5 0 0 1 6.4-2.82L6.4 2.82A0.5 0.5 0 0 1 5.9 3.32L5.24 3.32A0.5 0.5 0 0 1 4.74 2.82L4.74-2.82A0.5 0.5 0 0 1 5.24-3.32Z';
const LLAMAS = 'M-5.57-2.57C-2.92 0.75-3.91 2.57-5.57 2.57C-7.23 2.57-8.23 0.75-5.57-2.57ZM0-2.57C2.65 0.75 1.66 2.57 0 2.57C-1.66 2.57-2.65 0.75 0-2.57ZM5.57-2.57C8.23 0.75 7.23 2.57 5.57 2.57C3.91 2.57 2.92 0.75 5.57-2.57Z';

export default {
  order: 4,
  id: 'fiesta-boton-torta', name: 'Torta con velas', style: 'Ilustrado', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#4cc3b3', kind: 'pattern', pattern: 'lunares', b: '#fff1d6', alpha: 0.2, tile: 5 }),
      layers: [
        drawing('M-34.5-2.9Q0 8.7 34.5-2.9', [69, 5.8], { name: 'Cordel', y: -27.78, filled: false, stroke: 0.4, strokeColor: '#3b2a5c', group: 'banderines' }),
        drawing(BANDERINES_ROSADOS, [64.79, 11.16], { name: 'Banderines rosados', x: -0.1, y: -24.45, fill: '#ff6f91', group: 'banderines' }),
        drawing(BANDERINES_AMARILLOS, [64.79, 13.75], { name: 'Banderines amarillos', x: 6.4, y: -25.34, fill: '#ff9a3c', group: 'banderines' }),
        drawing('M-22.63-3.44L-16.43-2.45L-19.53 3.57ZM-3.1-1.59L3.1-1.78L0 4.82ZM16.43-3.46L22.63-4.83L19.53 2.37Z', [45.26, 9.65], { name: 'Banderines turquesa', x: 3.15, y: -23.29, fill: '#4cc3b3', group: 'banderines' }),
        shape('circle', 32.91, { name: 'Plato', h: 3.71, y: 10.63, fill: '#3b2a5c', group: 'torta' }),
        drawing(TORTA, [30.16, 19.91], { name: 'Torta', w: 26.54, h: 17.52, y: 1.87, fill: '#ff6f91', group: 'torta' }),
        drawing(CREMA, [30.16, 14.48], { name: 'Crema', w: 26.54, h: 12.74, y: -0.52, fill: '#ffffff', group: 'torta' }),
        drawing(VELAS, [12.8, 6.64], { name: 'Velas', w: 11.26, h: 5.84, y: -9.8, fill: '#4cc3b3', group: 'torta' }),
        drawing(LLAMAS, [14.42, 5.14], { name: 'Llamas', w: 12.69, h: 4.52, y: -15.42, fill: '#ffc93c', group: 'torta' }),
        text('HOY CUMPLO', { name: 'Frase', font: 'Alfa Slab One', size: 5.8, color: '#3b2a5c', ...(round ? { y: 23.34, curve: -85.7, spacing: 0.45, maxW: 48.8 } : { y: 19.39, spacing: 0.23, maxW: 46.4, x: 0.12 }) }),
      ],
    });
  },
} satisfies Template;
