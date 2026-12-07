// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { type Layer } from '../../model';
import { bg, frame, inside, shape, type Template } from '../kit';
import { cap, sq } from './_comun';

const plantilla: Template = {
  order: 2,
  style: 'Andino', occasion: 'Día del Cusco', id: 'peru-inti-raymi', name: 'Inti Raymi (chakana)',
  make: (s) => {
    const fr = frame('chakana', { a: '#2A4F86', b: '#F2B705', c: '#B3122E' });
    const win = inside(s, fr);
    const w = win.w * 0.94; // el inti
    const z = sq(s) ? 11 : 13;
    const z2 = sq(s) ? 5 : 5.6;
    const g = 1.6; // aire entre INTI y RAYMI
    const block = 0.86 * z + g + 0.71 * z2;
    const c1 = -block / 2 + 0.43 * z;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#BD1F36', b: '#B3122E', tile: 7 }),
      frame: fr,
      layers: [
        shape('sol', w, { points: 16, inner: 0.76, x: 0.9, y: 0.9, fill: '#1D3557', name: 'Sombra' }),
        shape('sol', w, { points: 16, inner: 0.76, fill: '#F2B705', name: 'Inti' }),
        cap('INTI', 'Anton', z, c1, { color: '#1D3557', spacing: 0.3 }),
        cap('RAYMI', 'Bebas Neue', z2, block / 2 - 0.355 * z2, { color: '#1D3557', spacing: 1 }),
      ].map((l) => ({ ...l, y: l.y + win.y })) as Layer[],
    };
  },
};

export default plantilla;
