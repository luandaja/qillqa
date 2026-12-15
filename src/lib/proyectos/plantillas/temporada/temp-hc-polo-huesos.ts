import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CALAVERA } from './_dibujos';

const SOMBRERO = 'M-43.05 9.87L-42.55-27.35C-30.41-35.52-18.99-35.66-5.95-29.39C5.19-38.63 16.31-41.26 30.07-36.27L39.56-0.27C47.24-0.62 54.94-0.79 62.63-0.63C66.75-0.55 97.61 0.04 96.84 7.73C96.48 11.28 90.09 14.22 87.36 15.49C84.61 16.76 81.78 17.86 78.93 18.86C73.96 20.6 68.91 22.08 63.82 23.42C47.89 27.63 31.63 30.59 15.34 32.97C-3.7 35.75-22.89 37.68-42.12 38.45C-49.72 38.75-57.34 38.87-64.96 38.64C-69.59 38.51-74.22 38.25-78.83 37.73C-82.72 37.3-94.75 35.94-96.62 31.67C-98.46 27.49-88.96 23.28-86.37 22.13C-73.07 16.22-57.27 12.75-43.05 9.87Z';

export default {
  order: 21,
  id: 'temp-hc-polo-huesos', name: 'Criollo hasta los huesos', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('CRIOLLO', { name: 'Título', font: 'Anton', size: 50.8, color: '#ea7b2e', x: 2.49, y: -115.96, spacing: 4.98, maxW: 204.18 }),
      drawing(...CALAVERA, { name: 'Calavera', y: 38, fill: '#f8f8f6', group: 'calavera', holes: true }),
      drawing(SOMBRERO, [193.7, 77.52], { name: 'Sombrero', y: -35.3, fill: '#ea7b2e', group: 'calavera', holes: true }),
      drawing('M-5.76-0.1Q-0.04 0.32 5.41-1.47L5.77-0.07Q0.16 1.91-5.77 1.35Z', [11.53, 2.95], { name: 'Cinta', w: 87.88, h: 22.47, x: -0.16, y: -22.38, fill: '#f8f8f6', group: 'calavera' }),
      text('HASTA LOS HUESOS', { name: 'Frase', font: 'Anton', size: 28.42, color: '#f8f8f6', x: 1.25, y: 136.1, spacing: 2.49, maxW: 234.46 }),
    ],
  }),
} satisfies AreaTemplate;
