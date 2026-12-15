import { asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';
import { cajonPeruano } from './_criollos';

export default {
  order: 36,
  id: 'temp-foto-criolla-pena', name: 'Noche de peña', style: 'Fotos', occasion: 'Halloween y Canción Criolla',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#c8202f', b: '#a8141f', pattern: 'rayos', tile: 8 }),
      layers: [
        hueco('arch', 32, 0, round ? -4.8 : -5.4, { stroke: 1.8, color: '#ffd98f', filter: { mode: 'sepia', contrast: 6 } }),
        text('31 DE OCTUBRE', { name: 'Fecha', font: 'Bebas Neue', size: round ? 3.1 : 3.9, spacing: round ? 0.5 : 0.8, color: '#ffd98f', y: round ? -24.8 : -25.4 }),
        asset('guitarra-icono', 25, { name: 'Guitarra', tint: '#2c0a0c', x: -17, y: 2.2, rot: -38 }),
        ...cajonPeruano(0.92, 18.6, 5, { rot: 5 }),
        ...repetir('notas-icono', 'Nota', [[19.6, -10.4, 6, 10], [-20.2, -14, 4.6, -12]], { tint: '#ffd98f' }),
        shape('cinta', round ? 54 : 57, { name: 'Cinta', h: 13.4, y: 16.4, fill: '#2c0a0c' }),
        text('LA PEÑA DE LUCHO', { name: 'Peña', font: 'Alfa Slab One', size: 4.8, color: '#ffd98f', y: 15.3, maxW: round ? 35 : 37.5 }),
        text('¡Esta es tu jarana!', { name: 'Frase', font: 'Pacifico', size: 4, color: '#ffffff', y: round ? 24.2 : 25, maxW: round ? 26 : 42 }),
      ],
    });
  },
} satisfies Template;
