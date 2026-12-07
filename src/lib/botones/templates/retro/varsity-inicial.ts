// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { arc, bg, dims, ring, text, type Template } from '../kit';

const plantilla: Template = {
  order: 4,
  // inicial gigante con doble contorno, costura y nombre en arco
  id: 'varsity-inicial', name: 'Inicial varsity', style: 'Varsity',
  make: (s) => {
    const { F, round } = dims(s);
    const k = F / 50;
    return {
      bg: bg({ a: '#23704F' }),
      layers: [
        ring(round ? 'circle' : 'rounded', F - 7, 0.6, '#F5F0E1', { dash: 1.2, name: 'Costura' }),
        text('M', { font: 'Alfa Slab One', size: 30, color: '#F5F0E1', y: round ? -2 : -3, outline: 1, outlineColor: '#E0B43A', shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#0E3B29' }),
        arc(s, 'MARTINA', 'bottom', { font: 'Alfa Slab One', size: 5, color: '#F5F0E1', spacing: 0.5, inset: 6.6 }),
      ],
    };
  },
};

export default plantilla;
