// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, frame, inside, shape, text, type Template } from '../kit';
import { bandText } from './_comun';

const plantilla: Template = {
  order: 3,
  // taza de chocolate con crema bajo las luces rosadas; «CHOCOLATADA» en el tramo liso de arriba
  style: 'Fiesta', occasion: 'Navidad', id: 'temporada-chocolatada', name: 'Chocolatada 2026',
  make: (s) => {
    const fr = frame('luces', { width: 7.2, a: '#D6336C', b: '#FFFFFF', c: '#BFEEDB', d: '#FFFFFF', gap: 'top' });
    const w = inside(s, fr);
    const k = w.r / 18.5;
    const brown = '#7A3E26', mint = '#BFEEDB';
    const mx = w.x - 2 * k, my = w.y + 4.5 * k, mw = 20 * k, mh = 16 * k;
    return {
      bg: bg({ a: mint }),
      layers: [
        shape('circle', 9 * k, { x: mx + mw / 2, y: my, filled: false, stroke: 2.6 * k, strokeColor: brown, name: 'Asa' }),
        shape('rounded', mw, { h: mh, x: mx, y: my, fill: brown, name: 'Taza' }),
        shape('nube', mw + 3 * k, { x: mx, y: my - mh / 2 - 2.2 * k, fill: '#FFFFFF', name: 'Crema' }),
        text('2026', { font: 'Bungee', size: 5.2 * k, color: '#FFFFFF', x: mx, y: my + 1.5 * k }),
        bandText(s, fr, 'CHOCOLATADA', 'top', { font: 'Bebas Neue', size: 5.4, spacing: 0.4, color: '#FFFFFF' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
