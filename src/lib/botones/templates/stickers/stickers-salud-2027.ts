// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, text, type Template } from '../kit';
import { crisp } from './_comun';

/* ---------- Año Nuevo ---------- */
const plantilla: Template = {
  order: 3,
  // copas chocando grandes arriba, «¡SALUD!» gordo y el año chiquito
  style: 'Fiesta', occasion: 'Año Nuevo', id: 'stickers-salud-2027', name: '¡Salud! 2027 (brindis)',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const gold = '#FFD23F';
    return {
      bg: bg({ kind: 'pattern', pattern: 'confeti', a: gold, b: '#6A3696', c: '#FF5FA2', tile: 10, alpha: 0.35 }),
      layers: [
        asset('brindis', 26 * k, { y: -8 * k }),
        text('¡SALUD!', { font: 'Anton', size: 12 * k, color: '#FFFFFF', spacing: 0.4, y: 11 * k, ...crisp(0.9, '#E4007C') }),
        text('2027', { font: 'Bungee', size: 4.6 * k, color: gold, spacing: 0.8, y: 20 * k }),
      ],
    };
  },
};

export default plantilla;
