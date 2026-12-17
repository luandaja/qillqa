// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, photo, shape, text, type Template } from '../kit';
import { turn, look } from './_comun';

const plantilla: Template = {
  order: 6,
  style: 'Fiesta', id: 'fiesta-promo', occasion: 'Graduación', also: ['Grupo de amigos', 'Viajes'], name: 'Promo 2026 (polaroid)',
  make: (s) => {
    const { round } = dims(s);
    const W = round ? 36.5 : 37, H = W * 1.17, rot = -5;
    const ph = W - 6;
    const [px, py] = turn(0, -H / 2 + 3 + ph / 2, rot);
    const [cx, cy] = turn(0, H / 2 - (H - ph - 6) / 2 - 0.6, rot);
    const [tx, ty] = turn(0, -H / 2, rot);
    return {
      bg: bg({ kind: 'pattern', pattern: 'confeti', a: '#F5F0E1', b: '#1F6B4F', c: '#E9C46A', tile: 9, alpha: 0.9 }),
      layers: [
        shape('rect', W, { name: 'Sombra', h: H, x: 1.4, y: 1.4, rot, fill: '#123F2E' }),
        shape('rect', W, { name: 'Polaroid', h: H, rot, fill: '#FFFDF5' }),
        photo(ph, { x: px, y: py, rot, filter: look({ contrast: 8 }) }),
        text('PROMO 2026', { font: 'Permanent Marker', size: 5.2, color: '#1F6B4F', x: cx, y: cy, rot }),
        shape('cinta-adhesiva', 15, { name: 'Cinta', h: 5, x: tx + 1, y: ty, rot: rot + 9, fill: '#E9C46A', opacity: 0.92 }),
      ],
    };
  },
};

export default plantilla;
