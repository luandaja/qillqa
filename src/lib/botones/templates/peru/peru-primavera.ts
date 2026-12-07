// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, frame, inside, onBand, shape, type Template } from '../kit';
import { cap, sq } from './_comun';

/* ---------- Primavera / Día de la Juventud ---------- */
const plantilla: Template = {
  order: 9,
  style: 'Retro', occasion: 'Primavera', id: 'peru-primavera', name: 'Primavera ¡llegó! (flores)',
  make: (s) => {
    const fr = frame('flores', { gap: 'both', a: '#F7E7CE', b: '#E07A5F', c: '#474B6C', d: '#F2CC8F' });
    const win = inside(s, fr);
    const z = sq(s) ? 10.5 : 12.5;
    const hy = sq(s) ? 5.5 : 6.5;
    const m = sq(s) ? 13 : 15; // margarita
    const band = { font: 'Bebas Neue', size: 5, spacing: 0.5, color: '#474B6C' };
    return {
      bg: bg({ a: '#474B6C' }),
      frame: fr,
      layers: [
        shape('margarita', m, { points: 16, inner: 0.34, y: hy - 0.43 * z - 0.25 * z - 2 - m / 2, fill: '#F2CC8F', name: 'Margarita' }),
        cap('¡LLEGÓ!', 'Anton', z, hy, { color: '#F7E7CE', spacing: 0.4 }),
        onBand(s, fr, 'PRIMAVERA', 'top', band),
        onBand(s, fr, '23 SETIEMBRE', 'bottom', band),
      ],
    };
  },
};

export default plantilla;
