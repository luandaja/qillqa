import { ring, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CURVE_K } from '../../../botones/model';

const R = 22.4;
export default {
  order: 1,
  id: 'neg-stk-gracias', name: 'Gracias por tu compra', style: 'Insignia', occasion: 'Tu negocio',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1,
  make: () => ({
    layers: [
      shape('circle', 56, { name: 'Fondo', fill: '#f6c6d3' }),
      ring('circle', 36, 0.5, '#2a3aa8', { name: 'Filete' }),
      text('GRACIAS POR TU COMPRA', { name: 'Arriba', font: 'Space Grotesk Variable', weight: 700, size: 4.8, spacing: 0.35, color: '#2a3aa8', y: -R, curve: CURVE_K / R }),
      text('hecho a mano en Cusco', { name: 'Abajo', font: 'Space Grotesk Variable', weight: 700, size: 4, spacing: 0.1, color: '#2a3aa8', y: R, curve: -CURVE_K / R }),
      text('te lo hizo', { name: 'Frase', font: 'Instrument Serif', size: 5.6, color: '#2a3aa8', y: -6.4, maxW: 27 }),
      text('Ximena', { name: 'Nombre', font: 'Abril Fatface', size: 13, color: '#2a3aa8', y: 3, maxW: 31 }),
    ],
  }),
} satisfies AreaTemplate;
