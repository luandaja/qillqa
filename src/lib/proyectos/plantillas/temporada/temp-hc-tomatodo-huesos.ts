import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CALAVERA } from './_dibujos';

const SOMBRERO = 'M-12.48 2.87L-12.34-7.92C-8.82-10.29-5.51-10.33-1.73-8.51C1.5-11.19 4.72-11.95 8.7-10.5L11.45-0.07C13.68-0.17 15.9-0.22 18.13-0.18C19.32-0.15 28.29 0.01 28.06 2.24C27.96 3.27 26.1 4.12 25.31 4.49C24.52 4.86 23.7 5.18 22.87 5.47C21.43 5.97 19.97 6.4 18.49 6.79C13.88 8.01 9.16 8.87 4.44 9.55C-1.09 10.36-6.66 10.92-12.25 11.14C-14.48 11.23-16.72 11.27-18.95 11.2C-20.31 11.15-21.68 11.07-23.03 10.92C-27.29 10.42-30.81 9-25.09 6.44C-21.25 4.72-16.59 3.7-12.48 2.87Z';

export default {
  order: 22,
  id: 'temp-hc-tomatodo-huesos', name: 'Criolla hasta los huesos', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      text('CRIOLLA', { name: 'Título', font: 'Anton', size: 18.24, color: '#ea7b2e', x: 0.76, y: -42.48, spacing: 1.52, maxW: 68.4 }),
      drawing(...CALAVERA, { name: 'Calavera', w: 35.34, h: 41.34, y: 3.63, fill: '#f8f8f6', group: 'calavera', holes: true }),
      drawing(SOMBRERO, [56.14, 22.46], { name: 'Sombrero', y: -17.62, fill: '#ea7b2e', group: 'calavera', holes: true }),
      drawing('M-5.76-0.1Q-0.04 0.32 5.41-1.47L5.77-0.07Q0.16 1.91-5.77 1.35Z', [11.53, 2.95], { name: 'Cinta', w: 25.47, h: 6.51, x: -0.04, y: -13.86, fill: '#f8f8f6', group: 'calavera' }),
      text('HASTA LOS\nHUESOS', { name: 'Frase', font: 'Anton', size: 13.68, color: '#f8f8f6', x: 0.38, y: 41.82, spacing: 0.76, maxW: 71.5 }),
    ],
  }),
} satisfies AreaTemplate;
