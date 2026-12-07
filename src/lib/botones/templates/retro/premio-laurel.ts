// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { arc, bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 7,
  // laurel con nota 20 al centro y texto en aro arriba y abajo
  id: 'premio-laurel', occasion: 'Día del Maestro', name: 'Mejor profe', style: 'Premios',
  make: (s) => {
    const { round } = dims(s);
    const lw = round ? 46 : 38, ly = 3;
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#FFF8E7', b: '#1E6F66', alpha: 0.14, tile: 9 }),
      layers: [
        shape('laurel', lw, { fill: '#E9C46A', y: ly, name: 'Laurel' }),
        text('20', { font: 'Abril Fatface', size: round ? 13 : 11.2, color: '#FFF8E7', y: ly - 0.8, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#0F3F3A' }),
        arc(s, 'MEJOR PROFE', 'top', { font: 'Alfa Slab One', size: 4.8, color: '#FFF8E7', spacing: 0.4 }),
      ],
    };
  },
};

export default plantilla;
