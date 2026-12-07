// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';

/* ---------- Fiesta ---------- */
const plantilla: Template = {
  order: 9,
  style: 'Fiesta', id: 'fiesta-navidad', occasion: 'Navidad', name: 'Feliz Navidad',
  make: (s) => {
    const { F, round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#FFF4E0', b: '#1B6441', c: '#FFD23F', tile: 10, alpha: 0.22 }),
      layers: [
        shape('star', 11, { name: 'Estrella', fill: '#FFD23F', y: round ? -15 : -13.5 }),
        text('Feliz', { font: 'Shrikhand', size: 8.5, color: '#FFD23F', y: round ? -3 : -2.5 }),
        text('NAVIDAD', { font: 'Bebas Neue', size: round ? 14 : 12.5, color: '#FFF4E0', spacing: 0.6, y: round ? 9 : 9, shadowX: 0.9, shadowY: 0.9, shadowBlur: 0, shadowColor: '#D62828' }),
      ],
    };
  },
};

export default plantilla;
