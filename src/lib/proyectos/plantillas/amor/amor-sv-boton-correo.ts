import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { SOMBRA } from './_dibujos';

const MATASELLOS = 'M-15.08 0A5.8 5.8 0 1 1-3.48 0A5.8 5.8 0 1 1-15.08 0ZM-5.8-2.9Q-4.49-4.35-3.19-2.9Q-1.89-1.45-0.58-2.9Q0.73-4.35 2.03-2.9Q3.33-1.45 4.64-2.9Q5.95-4.35 7.25-2.9Q8.55-1.45 9.86-2.9Q11.17-4.35 12.47-2.9Q13.77-1.45 15.08-2.9M-5.8 0Q-4.49-1.45-3.19 0Q-1.89 1.45-0.58 0Q0.73-1.45 2.03 0Q3.33 1.45 4.64 0Q5.95-1.45 7.25 0Q8.55 1.45 9.86 0Q11.17-1.45 12.47 0Q13.77 1.45 15.08 0M-5.8 2.9Q-4.49 1.45-3.19 2.9Q-1.89 4.35-0.58 2.9Q0.73 1.45 2.03 2.9Q3.33 4.35 4.64 2.9Q5.95 1.45 7.25 2.9Q8.55 4.35 9.86 2.9Q11.17 1.45 12.47 2.9Q13.77 4.35 15.08 2.9';

export default {
  order: 1,
  id: 'amor-sv-boton-correo', name: 'Correo del amor', style: 'Retro', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#c8283a' }),
      layers: [
        drawing(...SOMBRA, { name: 'Sombra', x: 0.78, y: 1.86, fill: '#000000', opacity: 0.2, group: 'estampilla' }),
        drawing(...SOMBRA, { name: 'Estampilla', y: 0.87, fill: '#fbf4ea', group: 'estampilla' }),
        shape('rect', 17.98, { name: 'Interior', h: 22.12, y: 0.87, rot: 176, fill: '#f7d3d8', group: 'estampilla' }),
        shape('heart', 19.2, { name: 'Corazón', h: 17.12, y: 0.42, rot: -4, fill: '#c8283a', group: 'estampilla' }),
        text('14', { name: 'Valor', font: 'Alfa Slab One', size: 4.35, color: '#c8283a', x: -6.16, y: -6.78, rot: -4, maxW: 7.4, group: 'estampilla' }),
        drawing(MATASELLOS, [30.16, 11.6], { name: 'Matasellos', x: 19.51, y: -7.68, filled: false, stroke: 0.7, strokeColor: '#4a0f1a', opacity: 0.55 }),
        text('CON AMOR', { name: 'Frase', font: 'Alfa Slab One', size: 4.64, color: '#fbf4ea', spacing: 0.37, ...(round ? { y: -24.05, curve: 83.16, maxW: 36 } : { y: -20.53, maxW: 46.4, x: 0.19 }) }),
        text('Andrea', { name: 'Nombre', font: 'Pacifico', size: 6.67, color: '#fbf4ea', y: 23.52, maxW: 14.2 }),
      ],
    });
  },
} satisfies Template;
