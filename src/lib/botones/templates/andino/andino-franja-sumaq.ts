// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, dims, shape, text, type Template } from '../kit';
import { capAt, sq } from './_comun';

const plantilla: Template = {
  order: 8,
  style: 'Andino', id: 'andino-franja-sumaq', name: 'Franja sumaq',
  make: (s) => {
    const { side } = dims(s);
    const t = sq(s) ? 10 : 11;
    const top = -t / 2; // corte justo en el aire entre dos filas de grada
    const z = sq(s) ? 12.5 : 14;
    const mid = sq(s) ? 9 : 9.5;
    return {
      bg: bg({ kind: 'pattern', pattern: 'grada', a: '#2A9D8F', b: '#E9C46A', tile: t }),
      layers: [
        shape('rect', side, { h: side / 2 - top, y: (top + side / 2) / 2, fill: '#2B5361', name: 'Franja' }),
        text('SUMAQ', { font: 'Anton', size: z, spacing: 0.4, color: '#E9C46A', y: capAt('Anton', z, mid) }),
        text('QUÉ BONITO', { font: 'Anton', size: 4.6, spacing: 0.9, color: '#E9C46A', y: capAt('Anton', 4.6, mid + z * 0.43 + 5) }),
      ],
    };
  },
};

export default plantilla;
