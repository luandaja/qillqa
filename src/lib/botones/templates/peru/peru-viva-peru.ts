// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, frame, onBand, type Template } from '../kit';
import { cap, sq } from './_comun';

/* ---------- Fiestas Patrias ---------- */
const plantilla: Template = {
  order: 4,
  style: 'Fiesta', occasion: 'Fiestas Patrias', id: 'peru-viva-peru', name: '¡Viva el Perú! (escarapela)',
  make: (s) => {
    const fr = frame('bandera', { gap: 'both' });
    const z = sq(s) ? 14 : 16.5;
    const hy = sq(s) ? 4.5 : 5; // centro de mayúsculas de PERÚ
    const band = { font: 'Bebas Neue', size: 5, spacing: 0.45, color: '#D91023' };
    return {
      bg: bg({ a: '#D91023' }),
      frame: fr,
      layers: [
        cap('¡VIVA EL', 'Bebas Neue', sq(s) ? 6 : 6.6, hy - 0.43 * z - 0.24 * z - 4.2, { color: '#FFFFFF', spacing: 1.1 }),
        cap('PERÚ', 'Anton', z, hy, { color: '#FFFFFF', spacing: 0.4 }),
        onBand(s, fr, '28 DE JULIO', 'top', band),
        onBand(s, fr, '1821 · 2026', 'bottom', band),
      ],
    };
  },
};

export default plantilla;
