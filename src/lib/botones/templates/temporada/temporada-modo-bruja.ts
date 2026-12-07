// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, frame, inside, text, type Template } from '../kit';
import { crisp, bandText } from './_comun';

/* ---------- Halloween ---------- */
const plantilla: Template = {
  order: 7,
  // calabazas y velas alrededor; «¿DULCE O TRUCO?» en el tramo liso de abajo
  style: 'Fiesta', occasion: 'Halloween', id: 'temporada-modo-bruja', name: 'Modo bruja (calabazas)',
  make: (s) => {
    const fr = frame('halloween', { width: 7.2, gap: 'bottom', a: '#5E3A87' });
    const w = inside(s, fr);
    const k = w.r / 18.5;
    return {
      bg: bg({ a: '#F7E9C8' }),
      layers: [
        text('MODO\nBRUJA', { font: 'Anton', size: 10 * k, color: '#4B2A6B', spacing: 0.4, x: w.x, y: w.y - 1 * k, ...crisp(0.8, '#F28C28') }),
        bandText(s, fr, '¿DULCE O TRUCO?', 'bottom', { font: 'Bebas Neue', size: 5.4, spacing: 0.3, color: '#F7E9C8' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
