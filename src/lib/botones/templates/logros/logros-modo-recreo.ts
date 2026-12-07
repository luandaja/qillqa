// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, shape, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Día del Niño ---------- */
const plantilla: Template = {
  order: 6,
  // «modo» con interruptor encendido y la palabra gorda abajo
  id: 'logros-modo-recreo', name: 'Modo recreo', style: 'Kawaii', occasion: 'Día del Niño',
  make: (s) => {
    const { round } = dims(s);
    const ty = round ? -10 : -9.5;
    const pw = 15, ph = 8, px = 11.4; // fila «MODO + interruptor» centrada (20,3 + 2,5 + 15 mm)
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#A9D6F5', b: '#FFF7CC', tile: 6, alpha: 0.8 }),
      layers: [
        text('MODO', { font: 'Titan One', size: 6, color: '#2D3142', spacing: 0.4, x: -8.75, y: ty }),
        shape('circle', ph, { x: px - (pw - ph) / 2, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
        shape('rect', pw - ph, { h: ph, x: px, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
        shape('circle', ph, { x: px + (pw - ph) / 2, y: ty, fill: '#3BA55C', name: 'Interruptor' }),
        shape('circle', ph - 2, { x: px + (pw - ph) / 2, y: ty, fill: '#FFFFFF', name: 'Botón' }),
        text('RECREO', { font: 'Titan One', size: round ? 11 : 9.6, color: '#2D3142', spacing: 0.3, y: round ? 6 : 5.5, ...drop('#FF5FA2', 0.9) }),
      ],
    };
  },
};

export default plantilla;
