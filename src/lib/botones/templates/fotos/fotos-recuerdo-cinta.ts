// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

const plantilla: Template = {
  order: 5,
  // recuerdo pegado con cinta: kraft + papel blanco + tinta azul de lapicero (contraste cálido/frío).
  id: 'fotos-recuerdo-cinta', name: 'Recuerdo con cinta', style: 'Punk', occasion: 'Viajes',
  make: (s) => {
    const { round } = dims(s);
    const w = round ? 36 : 37, h = round ? 30 : 30, y = round ? -4 : -4.5;
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#C49A64', b: '#DDBB8A', tile: 8, alpha: 0.35, grain: 0.35 }),
      layers: [
        hole('rect', w, 0, y, { h, stroke: 2.6, color: '#FFFDF7', filter: look({ sat: -15, bright: 4, contrast: 6 }) }),
        shape('cinta-adhesiva', 15, { y: y - h / 2 - 0.5, x: -6, rot: -9, fill: '#F4EDE1', opacity: 0.88, name: 'Cinta' }),
        text('verano 2026', { font: 'Permanent Marker', size: round ? 6 : 6.4, color: '#22304A', rot: -3, y: round ? 18.6 : 18.2 }),
      ],
    };
  },
};

export default plantilla;
