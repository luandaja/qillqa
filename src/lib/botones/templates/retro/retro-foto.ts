// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, photo, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 3,
  // foto en arco sobre rayos de sol, banda sólida abajo con el texto
  id: 'retro-foto', name: 'Ya fue (foto)', style: 'Retro',
  make: (s) => {
    const { F, side, round } = dims(s);
    const k = F / 50;
    const m = round ? 40 : 36;
    const top = (round ? 11 : 10);
    const p = photo(m + 2, { y: -1 });
    p.mask = { shape: 'arch', size: m, stroke: 1.2, color: '#F7E7CE' };
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#E89B4A', b: '#D9822B', tile: 7 }),
      layers: [
        p,
        shape('rect', side, { h: side / 2 - top, y: (side / 2 + top) / 2, fill: '#8C3B1F', name: 'Banda' }),
        text('YA FUE', { font: 'Shrikhand', size: 10 * k, color: '#F7E7CE', y: top + 6.5 * k, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#5A2412' }),
      ],
    };
  },
};

export default plantilla;
