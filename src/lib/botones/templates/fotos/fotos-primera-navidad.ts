// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

/* ---------- Navidad ---------- */
const plantilla: Template = {
  order: 15,
  // verde pino + oro viejo (frío contra cálido) con crema: la foto es la bola del árbol.
  id: 'fotos-primera-navidad', name: 'Mi primera Navidad (bola)', style: 'Fiesta', occasion: 'Navidad',
  make: (s) => {
    const { side, round } = dims(s);
    const d = round ? 35 : 32, y = round ? -5.5 : -2.5;
    const capY = y - d / 2 - 1.6;
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#E9C46A', b: '#1E6B3A', c: '#E9C46A', tile: 10, alpha: 0.35 }),
      layers: [
        shape('rect', 0.7, { h: side / 2 + capY, y: (capY - side / 2) / 2, fill: '#E9C46A', name: 'Hilo' }),
        shape('rounded', 8, { h: 4.2, y: capY, fill: '#E9C46A', name: 'Tapita' }),
        hole('circle', d, 0, y, { stroke: 1.6, color: '#E9C46A', filter: look({ sat: 8, contrast: 5, bright: 3 }) }),
        text('MI 1.ª NAVIDAD', { font: 'Anton', size: 5.6, spacing: 0.5, color: '#FFF4E0', y: round ? 17.4 : 19.4 }),
      ],
    };
  },
};

export default plantilla;
