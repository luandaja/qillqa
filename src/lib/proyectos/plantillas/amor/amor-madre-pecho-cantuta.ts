import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { RAMA_CALICES } from './_dibujos';

const CANTUTAS = 'M-24.06-19.34C-26.91-8.64-29.94-1.79-33.7 2.6C-36.57 4.93-39.78 5.64-40.5 8.51A4.61 4.61 0 0 0-33.34 10.3A4.61 4.61 0 0 0-26.18 12.08A4.61 4.61 0 0 0-19.02 13.87C-18.3 11-20.81 8.86-22.25 5.46C-23.5-0.18-22.97-7.66-20.46-18.44ZM-2.05-20.42C-2.28-6.65-3.89 2.52-7.1 8.95C-9.86 12.62-13.53 14.46-13.53 18.13A5.74 5.74 0 0 0-4.35 18.13A5.74 5.74 0 0 0 4.83 18.13A5.74 5.74 0 0 0 14.01 18.13C14.01 14.46 10.34 12.62 7.58 8.95C4.37 2.52 2.76-6.65 2.53-20.42ZM20.99-18.45C23.43-7.94 23.95-0.66 22.73 4.83C21.33 8.14 18.88 10.24 19.58 13.02A4.49 4.49 0 0 0 26.55 11.28A4.49 4.49 0 0 0 33.53 9.54A4.49 4.49 0 0 0 40.51 7.81C39.82 5.02 36.68 4.32 33.89 2.05C30.23-2.23 27.27-8.9 24.49-19.33Z';

export default {
  order: 22,
  id: 'amor-madre-pecho-cantuta', name: 'Cantuta para mamá', style: 'Andino', occasion: 'Día de la Madre',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('MAMÁ', { name: 'Palabra', font: 'Fraunces Variable', size: 22.91, weight: 900, color: '#1f8a4c', y: 34.43, maxW: 81.1 }),
      drawing(CANTUTAS, [81.01, 40.84], { name: 'Cantutas', x: -0.24, y: -14.88, fill: '#c3242f' }),
      drawing(...RAMA_CALICES, { name: 'Rama y cálices', y: -34.98, fill: '#1f8a4c' }),
    ],
  }),
} satisfies AreaTemplate;
