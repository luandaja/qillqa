// peru: Fechas peruanas: Día del Cusco / Inti Raymi, Fiestas Patrias, Carnaval, Pascua y Primavera.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  style: 'Chicha', occasion: 'Carnaval', id: 'peru-agua-va', name: '¡Agua va! (gota)',
  make: (s) => {
    const { round } = dims(s);
    const w = round ? 42 : 38, h = w * 1.3;
    const y = round ? -5 : -4.5; // la punta sale por arriba
    const r = Math.min(w / 2, h * 0.38), cy = y + h / 2 - r; // centro de la parte redonda
    const z = round ? 11 : 10;
    return {
      bg: bg({ kind: 'pattern', pattern: 'ondas', a: '#3CC8EC', b: '#6FD8F2', tile: 9 }),
      layers: [
        shape('gota', w + 2.6, { h: h + 2.6, x: 1.1, y: y + 1.1, fill: '#0057B8', name: 'Sombra' }),
        shape('gota', w + 2.6, { h: h + 2.6, y, fill: '#FFFFFF', name: 'Borde' }),
        shape('gota', w, { h, y, fill: '#0057B8', name: 'Gota' }),
        text('¡AGUA\nVA!', { font: 'Anton', size: z, color: '#FFE500', spacing: 0.4, y: cy + 0.149 * z + 3.6 }),
      ],
    };
  },
};

export default plantilla;
