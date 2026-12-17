import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CARA, OREJAS, PARCHE_CEJA_BOCA_PERRO } from './_dibujos';

export default {
  order: 15,
  id: 'fam-tomatodo-perro', name: 'Mi perro', style: 'Ilustrado', occasion: 'Mascotas',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      drawing(...OREJAS, { name: 'Orejas', w: 71.44, h: 39.83, y: -20.8, fill: '#ea7b2e', group: 'perro' }),
      drawing(...CARA, { name: 'Cara', w: 46.05, h: 53.58, y: -14.42, fill: '#f8f8f6', group: 'perro', holes: true }),
      drawing(...PARCHE_CEJA_BOCA_PERRO, { name: 'Parche, ceja y boca', x: 2.41, y: -11.01, fill: '#ea7b2e', group: 'perro' }),
      text('KABUBI', { name: 'Nombre', font: 'Titan One', size: 22, color: '#f8f8f6', y: 25.3, maxW: 68.4 }),
      text('MI MEJOR AMIGO', { name: 'Frase', font: 'Bebas Neue', size: 8.7, color: '#ea7b2e', x: 0.76, y: 40.16, spacing: 1.52, maxW: 73 }),
    ],
  }),
} satisfies AreaTemplate;
