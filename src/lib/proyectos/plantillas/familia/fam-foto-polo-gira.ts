import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

export default {
  order: 34,
  id: 'fam-foto-polo-gira', name: 'Papá en gira', style: 'Fotos', occasion: 'Día del Padre',
  product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({
    layers: [
      text('PAPÁ', { name: 'Título', font: 'Anton', size: 76, color: '#f8f8f6', y: -89, maxW: 230 }),
      hueco('rect', 226, 0, 25, { h: 150, filter: { mode: 'halftone', dark: '#c3242f', light: '#f8f8f6', dots: 80, contrast: 18 } }),
      text('GIRA MUNDIAL 1985–2027', { name: 'Gira', font: 'Space Grotesk Variable', weight: 700, size: 15.5, color: '#f8f8f6', y: 116, maxW: 226 }),
      text('sala, cocina, parrilla, cochera', { name: 'Fechas', font: 'Space Grotesk Variable', weight: 400, size: 11, color: '#f8f8f6', y: 134, maxW: 226 }),
    ],
  }),
} satisfies AreaTemplate;
