import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { ESFERA } from './_dibujos';

const ZIGZAG = 'M-85.36-53.67L-66.39-70.75L-47.42-53.67L-28.45-70.75L-9.48-53.67L9.48-70.75L28.45-53.67L47.42-70.75L66.39-53.67L85.36-70.75M-83.56 70.76L-64.99 53.68L-46.42 70.76L-27.85 53.68L-9.28 70.76L9.28 53.68L27.85 70.76L46.42 53.68L64.99 70.76L83.56 53.68';
const ESTRELLAS = 'M0-7.73L2.15-2.15L8.12-1.83L3.48 1.94L5.02 7.72L0 4.47L-5.02 7.72L-3.48 1.94L-8.12-1.83L-2.15-2.15ZM-36.6-2.24L-35.16 1.27L-31.38 1.55L-34.28 4L-33.37 7.69L-36.6 5.69L-39.83 7.69L-38.92 4L-41.82 1.55L-38.03 1.27ZM36.6-2.24L38.03 1.27L41.82 1.55L38.92 4L39.83 7.69L36.6 5.69L33.37 7.69L34.28 4L31.38 1.55L35.16 1.27Z';

export default {
  order: 5,
  id: 'temp-nav-polo-esfera', name: 'Esfera con nombre', style: 'Manuscrito', occasion: 'Navidad',
  product: 'polo', zone: 'espalda', base: '#b3202a',
  make: () => ({
    layers: [
      drawing(...ESFERA, { name: 'Esfera', y: -24.36, fill: '#cfa449', holes: true }),
      drawing(ZIGZAG, [170.72, 141.51], { name: 'Zigzag', y: 0.81, filled: false, stroke: 5.49, strokeColor: '#cfa449' }),
      drawing(ESTRELLAS, [83.64, 15.45], { name: 'Estrellas', y: -84.17, fill: '#cfa449' }),
      text('Mateo', { name: 'Nombre', font: 'Pacifico', size: 58.9, color: '#f8f8f6', y: -1.71, maxW: 196 }),
      text('NAVIDAD 2026', { name: 'Fecha', font: 'Bebas Neue', size: 30.6, color: '#f8f8f6', x: 1.68, y: 161.55, spacing: 3.36, maxW: 196 }),
    ],
  }),
} satisfies AreaTemplate;
