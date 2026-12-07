// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 1,
  // sol saliendo del borde de abajo, rodeado de arcoíris; palabra gorda arriba
  id: 'retro-sol', name: 'Buena onda', style: 'Retro',
  make: (s) => {
    const { side, round } = dims(s);
    const k = round ? 1.1 : 1;
    const base = side / 2; // los arcos nacen en el borde del corte
    const rings: [number, string][] = [[27, '#6A040F'], [23.5, '#E85D04'], [20, '#FFBA08'], [16.5, '#FFF3B0'], [14.5, '#E85D04']];
    return {
      bg: bg({ a: '#FFF3B0' }),
      layers: [
        ...rings.map(([r0, fill]) => {
          const r = r0 * k;
          return shape('semicirculo', 2 * r, { h: r, y: base - r / 2, fill, name: 'Arco' });
        }),
        text('BUENA\nONDA', { font: 'Shrikhand', size: 10.5, color: '#6A040F', y: round ? -8 : -10, shadowX: 0.8, shadowY: 0.8, shadowBlur: 0, shadowColor: '#E85D04' }),
      ],
    };
  },
};

export default plantilla;
