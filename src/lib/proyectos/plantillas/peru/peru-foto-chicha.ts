import { bg, dims, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

const ROSA = '#ff2e93', VERDE = '#39e75f', AMARILLO = '#ffe81a', CELESTE = '#2bd4ff', NEGRO = '#111014';

export default {
  order: 31,
  id: 'peru-foto-chicha', name: 'Cartel chicha: gran fiestón', style: 'Chicha', occasion: 'Fiestas Patrias',
  make: (s) => {
    const { round } = dims(s), y = round ? -4.6 : -3.4;
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: ROSA, b: NEGRO, pattern: 'rayos', tile: 7, alpha: 0.9 }),
      layers: [
        shape('estallido', 44, { name: 'Estallido', points: 20, inner: 0.82, y, fill: AMARILLO }),
        ring('circle', 33, 1.6, NEGRO, { name: 'Aro negro', y }),
        hueco('circle', 29.6, 0, y, { stroke: 2, color: CELESTE }),
        shape('rect', 72, { name: 'Franja de arriba', h: round ? 18 : 19, y: round ? -30.4 : -31.4, fill: NEGRO }),
        text('28 DE JULIO', { name: 'Fecha', font: 'Bungee', size: round ? 3.9 : 4.8, color: VERDE, y: round ? -23.8 : -25, maxW: round ? 27 : 40 }),
        shape('rect', 78, { name: 'Banda verde', h: 13.4, y: 13.2, rot: -4, fill: VERDE }),
        shape('rect', 78, { name: 'Banda negra', h: 11, y: 13.2, rot: -4, fill: NEGRO }),
        text('LOS QUISPE', { name: 'Artista', font: 'Titan One', size: 8.4, color: AMARILLO, outline: 0.5, outlineColor: ROSA, y: 13, rot: -4, maxW: 45 }),
        text('¡EN VIVO!', { name: 'En vivo', font: 'Bungee', size: 4.6, color: '#ffffff', outline: 0.9, outlineColor: NEGRO, y: 22.8, rot: -4, maxW: 28 }),
      ],
    });
  },
} satisfies Template;
