// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

/* ---------- Día del Padre ---------- */
const plantilla: Template = {
  order: 8,
  // tríada primaria de cómic: azul (dominante, en rayos), amarillo (borde de la estrella) y rojo (banda).
  id: 'fotos-papa-heroe', name: 'Papá héroe (estrella)', style: 'Chicha', occasion: 'Día del Padre',
  make: (s) => {
    const { side, round } = dims(s);
    const st = round ? 47 : 45, sy = round ? -3 : -3.5;
    const by = round ? 15.5 : 15;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#2E5A96', b: '#24467A', tile: 9 }),
      layers: [
        hole('star', st, 0, sy, { stroke: 1.6, color: '#F2B705', filter: look({ contrast: 10, sat: 12 }) }),
        shape('rect', side + 6, { h: 10.5, y: by, rot: -5, fill: '#D62828', name: 'Banda' }),
        text('PAPÁ HÉROE', { font: 'Bungee', size: round ? 6.2 : 5.8, color: '#FFFFFF', y: by, rot: -5, spacing: 0.3 }),
      ],
    };
  },
};

export default plantilla;
