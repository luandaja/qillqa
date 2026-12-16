import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { ESTAMPILLA } from './_dibujos';

export default {
  order: 11,
  id: 'amor-sv-tomatodo-correo', name: 'Correo del amor', style: 'Retro', occasion: 'San Valentín',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      text('CON AMOR', { name: 'Frase', font: 'Bebas Neue', size: 12.04, color: '#c3242f', x: 0.72, y: -47.42, spacing: 1.45, maxW: 69.3 }),
      drawing(...ESTAMPILLA, { name: 'Estampilla', y: -4.18, fill: '#c3242f', holes: true }),
      shape('heart', 52.69, { name: 'Corazón', h: 47, y: -3.97, fill: '#ef8fb1' }),
      text('Andrea', { name: 'Nombre', font: 'Pacifico', size: 18.06, color: '#c3242f', y: 47.05, maxW: 69.3 }),
    ],
  }),
} satisfies AreaTemplate;
