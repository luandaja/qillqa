import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CARA, OREJAS, PARCHE_CEJA_BOCA } from './_dibujos';

export default {
  order: 14,
  id: 'fam-polo-perro', name: 'Mi perro', style: 'Ilustrado', occasion: 'Mascotas',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...OREJAS, { name: 'Orejas', w: 235, h: 131.03, y: -59.57, fill: '#ea7b2e', group: 'perro' }),
      drawing(...CARA, { name: 'Cara', y: -38.59, fill: '#f8f8f6', group: 'perro', holes: true }),
      drawing(...PARCHE_CEJA_BOCA, { name: 'Parche, ceja y boca', x: 7.94, y: -27.34, fill: '#ea7b2e', group: 'perro' }),
      text('BONDI', { name: 'Nombre', font: 'Titan One', size: 60, color: '#f8f8f6', y: 84.81, maxW: 225 }),
      text('MI MEJOR AMIGO', { name: 'Frase', font: 'Bebas Neue', size: 22.5, color: '#ea7b2e', x: 2.5, y: 124.76, spacing: 5, maxW: 225 }),
    ],
  }),
} satisfies AreaTemplate;
