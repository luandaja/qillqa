// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';

/* ---------- Eventos ---------- */
const plantilla: Template = {
  order: 7,
  style: 'Eventos', id: 'evento-hola-soy', name: 'Hola, soy (etiqueta)',
  make: (s) => {
    const { F, side, round } = dims(s);
    const bandEnd = round ? -10 : -9;
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        shape('rect', side + 4, { name: 'Banda', h: side / 2 + bandEnd + 2, y: (bandEnd - side / 2 - 2) / 2, fill: '#D62839' }),
        text('HOLA, SOY', { font: 'Bungee', size: 6.4, color: '#FFFFFF', y: round ? -17 : -16, shadowX: 0.7, shadowY: 0.7, shadowBlur: 0, shadowColor: '#1D3557' }),
        text('Ximena', { font: 'Permanent Marker', size: 14, maxW: round ? 44 : 41, color: '#1D3557', y: round ? 5 : 6.5, rot: -3 }),
        shape('rect', side + 4, { name: 'Franja', h: 14, y: (round ? 19 : 20) + 7, fill: '#D62839' }),
      ],
    };
  },
};

export default plantilla;
