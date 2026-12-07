// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  style: 'Eventos', id: 'evento-staff', name: 'Staff',
  make: (s) => {
    const { side, round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#FFD100', b: '#FFFFFF', tile: 9 }),
      layers: [
        shape('rect', side + 4, { name: 'Banda', h: 27, fill: '#0057B8' }),
        text('STAFF', { font: 'Bebas Neue', size: 21, color: '#FFFFFF', spacing: 0.6, y: -2.5, shadowX: 1, shadowY: 1, shadowBlur: 0, shadowColor: '#0B2A5B' }),
        text('ACCESO TOTAL', { font: 'Bebas Neue', size: 5.4, color: '#FFD100', spacing: 1.2, y: 8.5 }),
      ],
    };
  },
};

export default plantilla;
