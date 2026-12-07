// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { type Layer } from '../../model';
import { bg, photo, shape, text, type Template } from '../kit';
import { capAt, sq } from './_comun';

const plantilla: Template = {
  order: 9,
  style: 'Andino', id: 'andino-ayllu', name: 'Ayllu (foto)',
  make: (s) => {
    const a = sq(s) ? 36 : 38;
    const p = photo(a + 2);
    p.mask = { shape: 'arch', size: a, stroke: 1.2, color: '#D9542B' };
    const cw = sq(s) ? 38 : 42;
    const ch = cw * 0.34;
    const cy = sq(s) ? 15 : 16.5;
    return {
      bg: bg({ kind: 'pattern', pattern: 'kene', a: '#7A1F1F', b: '#E8D9B5', tile: 12, alpha: 0.7 }),
      layers: [
        p,
        shape('cinta', cw, { h: ch, y: cy, fill: '#7A1F1F', name: 'Cinta' }),
        text('AYLLU', { font: 'Anton', size: 7.5, spacing: 0.8, color: '#E8D9B5', y: capAt('Anton', 7.5, cy - ch * 0.125) }),
      ] as Layer[],
    };
  },
};

export default plantilla;
