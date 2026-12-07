// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { band, bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 5,
  // insignia de equipo: banda con texto en aro y número grande al centro
  id: 'varsity-equipo', occasion: 'Deportes', name: 'Equipo 07', style: 'Varsity',
  make: (s) => {
    const { F, R } = dims(s);
    const size = 4.2, inset = 3.5, width = size + 2.8;
    const inner = R - inset - width;
    return {
      bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#ffffff', b: '#E84A27', alpha: 0.16, tile: 8 }),
      layers: [
        shape('circle', inner * 2, { fill: '#FFF5E6', name: 'Centro' }),
        ...band(s, 'EQUIPO', 'CAMPEONES', { inset, size, color: '#2A4F86', ink: '#FFF5E6', font: 'Alfa Slab One', spacing: 0.5 }),
        shape('star', 3.4, { x: -(R - inset - width / 2), fill: '#E84A27', name: 'Estrella' }),
        shape('star', 3.4, { x: R - inset - width / 2, fill: '#E84A27', name: 'Estrella' }),
        text('07', { font: 'Alfa Slab One', size: inner * 0.95, color: '#1D3557', y: 0.5, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#E84A27' }),
      ],
    };
  },
};

export default plantilla;
