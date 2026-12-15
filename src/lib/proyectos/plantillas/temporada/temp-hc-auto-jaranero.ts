import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CALAVERA_JARANERO } from './_dibujos';

export default {
  order: 27,
  id: 'temp-hc-auto-jaranero', name: 'Jaranero a bordo', style: 'Gráfico', occasion: 'Halloween y Canción Criolla',
  product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({
    layers: [
      drawing(...CALAVERA_JARANERO, { name: 'Calavera', w: 53.4, h: 55.2, y: -39.6, fill: '#f8f8f6', holes: true }),
      text('JARANERO', { name: 'Título', font: 'Bebas Neue', size: 43.15, color: '#f8f8f6', x: 0.38, y: 15.35, spacing: 0.74, maxW: 139.87 }),
      text('A BORDO', { name: 'Frase', font: 'Bebas Neue', size: 40.18, color: '#f8f8f6', x: 0.89, y: 55.11, spacing: 1.79, maxW: 133.92 }),
    ],
  }),
} satisfies AreaTemplate;
