import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

export default {
  order: 2,
  id: 'nin-polo-museo', name: 'Su dibujo en el polo', style: 'Fotos', occasion: 'Día del Niño',
  product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({
    layers: [
      hueco('rect', 220, 0, -38, { h: 170, name: 'Dibujo' }),
      text('Mateo Quispe, 5 años', { name: 'Artista', font: 'Space Grotesk Variable', weight: 700, size: 15, color: '#161616', y: 62, maxW: 226 }),
      text('Mi familia en la playa', { name: 'Obra', font: 'Instrument Serif', size: 21, color: '#161616', y: 84, maxW: 226 }),
      text('Plumón sobre papel, 2026', { name: 'Técnica', font: 'Space Grotesk Variable', size: 12, color: '#161616', y: 104, maxW: 226 }),
    ],
  }),
} satisfies AreaTemplate;
