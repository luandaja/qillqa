import { bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { CURVE_K } from '../../../botones/model';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

/** Brillo del vinilo: dos cuñas opuestas que nacen del centro. */
const BRILLO = 'M0 0L-30 -17L-19 -28ZM0 0L30 17L19 28Z';

export default {
  order: 30,
  id: 'fam-foto-disco-papa', name: 'Grandes éxitos de papá', style: 'Fotos', occasion: 'Día del Padre',
  make: (s) => {
    const { round } = dims(s);
    // redondo: el botón es el disco; cuadrado: el disco sobre su carátula
    const R = round ? 36 : 27, letra = { font: 'Bebas Neue', size: 5.6, spacing: 0.7, color: '#f5c24c' }, r = 23.2;
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#f2a541', b: '#d9572b', pattern: 'rayos', tile: 9 }),
      layers: [
        shape('circle', 2 * R, { name: 'Vinilo', fill: '#17130f' }),
        ...[26.6, 19.8, 18.6].map((q, i) => ring('circle', 2 * q, 0.35, '#4a4036', { name: `Surco ${i + 1}` })),
        drawing(BRILLO, [60, 56], { name: 'Brillo', w: round ? 60 : 50, h: round ? 56 : 46.7, fill: '#ffffff', opacity: 0.13 }),
        shape('circle', 35, { name: 'Etiqueta', fill: '#d9402b' }),
        ring('circle', 32.6, 0.5, '#f5c24c', { name: 'Filete' }),
        hueco('circle', 27.5, 0, 0, { stroke: 1.2, color: '#fff3dc' }),
        text('GRANDES ÉXITOS', { name: 'Título', ...letra, y: -r, curve: CURVE_K / r }),
        text('DE PAPÁ', { name: 'De quién', ...letra, y: r, curve: -CURVE_K / r }),
      ],
    });
  },
} satisfies Template;
