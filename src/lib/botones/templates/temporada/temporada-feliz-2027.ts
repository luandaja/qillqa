// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, frame, inside, text, type Template } from '../kit';
import { crisp } from './_comun';

/* ---------- Año Nuevo ---------- */
const plantilla: Template = {
  order: 4,
  // serpentinas alrededor, ventana dorada con el año grande
  style: 'Fiesta', occasion: 'Año Nuevo', id: 'temporada-feliz-2027', name: '¡Feliz 2027!',
  make: (s) => {
    const fr = frame('serpentinas', { b: '#FF1F8E', c: '#1D3557', d: '#FFD23F' });
    const w = inside(s, fr);
    const { round } = dims(s);
    const navy = '#1D3557';
    const big = round ? 13 : 11;
    return {
      bg: bg({ a: '#FFD23F' }),
      layers: [
        text('feliz', { font: 'Pacifico', size: big * 0.5, color: navy, x: w.x, y: w.y - big * 0.62 }),
        text('2027', { font: 'Titan One', size: big, color: navy, x: w.x, y: w.y + big * 0.3, ...crisp(0.9, '#FF1F8E') }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
