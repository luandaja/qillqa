// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, dims, shape, type Template } from '../kit';
import { punch, sq } from './_comun';

/* ---------- Chicha ---------- */
const plantilla: Template = {
  order: 1,
  style: 'Chicha', id: 'chicha-habla-causa', name: 'Habla causa',
  make: (s) => {
    const { side } = dims(s);
    const z = sq(s) ? 12 : 13; // tamaño de letra
    const gap = sq(s) ? 5.6 : 6.1; // medio paso entre líneas (centro de mayúsculas)
    return {
      bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#FFC400', b: '#FFE500', tile: 8 }),
      layers: [
        shape('rect', side, { h: sq(s) ? 27 : 29, fill: '#B5006A', name: 'Franja' }),
        punch('HABLA', 'Bungee', z, -gap, { color: '#FFE500', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
        punch('CAUSA', 'Bungee', z, gap, { color: '#FFFFFF', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
      ],
    };
  },
};

export default plantilla;
