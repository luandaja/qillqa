// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { type Layer } from '../../model';
import { bg, dims, shape, type Template } from '../kit';
import { cap, sq, CUSCO } from './_comun';

/* ---------- Día del Cusco / Inti Raymi ---------- */
const plantilla: Template = {
  order: 1,
  style: 'Andino', occasion: 'Día del Cusco', id: 'peru-haylli-qosqo', name: '¡Haylli Qosqo! (bandera)',
  make: (s) => {
    const { side } = dims(s);
    const top = sq(s) ? 5 : 6; // empieza la bandera
    const bottom = sq(s) ? 25 : 29; // borde de la cara: la última franja sangra hasta el corte
    const t = (bottom - top) / 7;
    const z = sq(s) ? 15 : 15.5;
    return {
      bg: bg({ a: '#F4EDE1' }),
      layers: [
        ...CUSCO.map((c, i) => {
          const y0 = top + i * t, y1 = i === 6 ? side / 2 + 1 : y0 + t + 0.05;
          return shape('rect', side + 2, { h: y1 - y0, y: (y0 + y1) / 2, fill: c, name: `Franja ${i + 1}` });
        }),
        cap('¡HAYLLI!', 'Bebas Neue', 6.2, sq(s) ? -17.5 : -18, { color: '#1D3557', spacing: 1.2 }),
        cap('QOSQO', 'Anton', z, top - 1.8 - 0.43 * z, { color: '#1D3557', spacing: 0.3 }),
      ] as Layer[],
    };
  },
};

export default plantilla;
