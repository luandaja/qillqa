// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, shape, text, type Template } from '../kit';
import { capAt, sq } from './_comun';

/* ---------- Andino ---------- */
const plantilla: Template = {
  order: 6,
  style: 'Andino', id: 'andino-tocapu-kusi', name: 'Tocapu kusi',
  make: (s) => {
    const t = sq(s) ? 10 : 11;
    return {
      bg: bg({ kind: 'pattern', pattern: 'tocapu', a: '#B3122E', c: '#1D3557', b: '#F2B705', tile: t }),
      layers: [
        shape('rect', t * 3, { fill: '#F4EDE1', name: 'Placa' }),
        text('KUSI', { font: 'Anton', size: t * 1.45, color: '#B3122E', y: capAt('Anton', t * 1.45, -t * 0.28) }),
        text('ALEGRÍA', { font: 'Anton', size: t * 0.48, spacing: 0.9, color: '#1D3557', y: capAt('Anton', t * 0.48, t * 0.98) }),
      ],
    };
  },
};

export default plantilla;
