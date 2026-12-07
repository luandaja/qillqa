// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, dims, shape, type Template } from '../kit';
import { punch, sq } from './_comun';

const plantilla: Template = {
  order: 2,
  style: 'Chicha', id: 'chicha-que-bacan', name: '¡Qué bacán!',
  make: (s) => {
    const { side } = dims(s);
    const k = sq(s) ? 1 : 1.12;
    const rot = -8;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FF9F00', b: '#FFE500', tile: 9 }),
      layers: [
        shape('rect', side * 1.5, { h: 19 * k, rot, y: 3 * k, fill: '#C8006E', name: 'Franja' }),
        punch('¡QUÉ', 'Bungee', 6.2 * k, -12.6 * k, { x: -11.5 * k, rot, color: '#111111' }),
        punch('bacán!', 'Shrikhand', 12 * k, 3 * k, { x: -0.8 * k, rot, color: '#FFFFFF', shadowX: 0.9, shadowY: 0.9, shadowColor: '#111111' }),
      ],
    };
  },
};

export default plantilla;
