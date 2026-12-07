// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { band, bg, dims, shape, type Template } from '../kit';
import { punch, sq } from './_comun';

const plantilla: Template = {
  order: 3,
  style: 'Chicha', id: 'chicha-gran-baile', name: 'Gran baile',
  make: (s) => {
    const { R } = dims(s);
    const size = 5;
    const mid = R - 3.5 - (size + 2.8) / 2;
    const inner = mid - (size + 2.8) / 2;
    const z = sq(s) ? 13 : 15;
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFE500', b: '#E4007C', tile: 7 }),
      layers: [
        shape('circle', inner * 2 + 0.4, { fill: '#FFE500', name: 'Centro' }),
        ...band(s, 'GRAN BAILE', 'SÁB · 9 PM', { inset: 3.5, size, color: '#662D91', ink: '#FFE500', font: 'Bungee', spacing: 0.5 }),
        punch('12', 'Bungee', z, -3, { color: '#662D91', shadowX: 0.9, shadowY: 0.9, shadowColor: '#F06EAA' }),
        punch('DIC', 'Bungee', 5, inner * 0.55, { color: '#662D91', spacing: 0.6 }),
      ],
    };
  },
};

export default plantilla;
