// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { type Layer } from '../../model';
import { bg, dims, photo, shape, type Template } from '../kit';
import { cap, look } from './_comun';

const plantilla: Template = {
  order: 6,
  style: 'Fotos', occasion: 'Fiestas Patrias', id: 'peru-feliz-28', name: '¡Feliz 28! (escarapela con foto)',
  make: (s) => {
    const { round } = dims(s);
    const ro = round ? 46 : 40; // escarapela (≥ 3,5 mm dentro de la cara)
    const ey = round ? -2.5 : -1.5; // su centro
    const pc = round ? 36 : 31; // foto (≥ 60 % de la cara)
    const p = photo(pc + 2, { y: ey, filter: look({ contrast: 8 }) });
    p.mask = { shape: 'circle', size: pc, stroke: 0, color: '#FFFFFF' };
    const cw = round ? 48 : 46, ch = cw * 0.3;
    const cy = round ? 15.5 : 15; // centro de la cinta
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FBE3E5', b: '#FFFFFF', tile: 8 }),
      layers: [
        shape('sello', ro, { points: 30, inner: 0.9, y: ey, fill: '#D91023', name: 'Escarapela' }),
        shape('circle', pc + 3.6, { y: ey, fill: '#FFFFFF', name: 'Aro blanco' }),
        p,
        shape('cinta', cw, { h: ch, y: cy, fill: '#D91023', name: 'Cinta' }),
        cap('¡FELIZ 28!', 'Bebas Neue', 8, cy - ch * 0.125, { color: '#FFFFFF', spacing: 0.8 }),
      ] as Layer[],
    };
  },
};

export default plantilla;
