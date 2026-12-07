// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

const plantilla: Template = {
  order: 14,
  // acromático + amarillo flúor (máximo contraste): la flecha señala tu foto en blanco y negro.
  id: 'fotos-si-soy-yo', name: '¡Sí, soy yo! (flecha)', style: 'Punk', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const d = round ? 35 : 32, px = round ? -5 : -4.5, py = 5;
    const ax = round ? 19.6 : 18.2;
    return {
      bg: bg({ a: '#FFE500' }),
      layers: [
        hole('circle', d, px, py, { stroke: 1.2, color: '#111111', filter: look({ mode: 'bn', contrast: 18 }) }),
        shape('flecha', 11, { x: ax, y: py, rot: 180, fill: '#111111', name: 'Flecha' }),
        text('¡SÍ, SOY YO!', { font: 'Anton', size: round ? 8.4 : 9, spacing: 0.4, color: '#111111', y: round ? -17 : -17.6 }),
      ],
    };
  },
};

export default plantilla;
