// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, dims, frame, onBand, photo, type Template } from '../kit';
import { look } from './_comun';

const plantilla: Template = {
  order: 3,
  style: 'Fotos', occasion: 'Día del Cusco', id: 'peru-qosqo-foto', name: 'Qosqo 24·06 (foto tocapu)',
  make: (s) => {
    const { side } = dims(s);
    const fr = frame('tocapu', { gap: 'bottom' });
    return {
      bg: bg({ a: '#F4EDE1' }),
      frame: fr,
      layers: [
        photo(side + 2, { filter: look({ contrast: 8, sat: 8 }) }),
        onBand(s, fr, 'QOSQO · 24·06', 'bottom', { font: 'Anton', size: 4.2, spacing: 0.5, color: '#B3122E' }),
      ],
    };
  },
};

export default plantilla;
