import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';

type Sitio = [number, number, number, number];
/** `n` sitios sobre un círculo de radio `r`, desde `desde` grados; las flores miran hacia afuera. */
const ronda = (n: number, r: number, size: number, desde: number, giro = 0): Sitio[] =>
  Array.from({ length: n }, (_, i) => {
    const g = desde + (i * 360) / n, a = (g * Math.PI) / 180;
    return [r * Math.sin(a), -r * Math.cos(a), size, g + giro];
  });

export default {
  order: 40,
  id: 'amor-vec-corona-mama', name: 'Corona de flores', style: 'Ilustrado', occasion: 'Día de la Madre',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'solid', a: '#123f3a' }),
    layers: [
      ...repetir('hoja', 'Hoja oscura', ronda(12, 22.4, 11, 15, -45), { tint: '#2f7d5b', group: 'corona' }),
      ...repetir('hoja', 'Hoja clara', ronda(12, 17.2, 7.6, 0, 130), { tint: '#6fb07a', group: 'corona' }),
      ...repetir('tulipan', 'Tulipán', ronda(4, 21.6, 12, 45), { group: 'corona' }),
      ...repetir('rosa', 'Rosa', ronda(4, 21.8, 11.6, 22.5), { group: 'corona' }),
      ...repetir('flor-cerezo', 'Flor', ronda(4, 21.4, 8.6, 67.5), { group: 'corona' }),
      ...repetir('girasol', 'Girasol', ronda(4, 20.8, 13, 0), { group: 'corona' }),
      shape('circle', 30.6, { name: 'Centro', fill: '#fff4dc' }),
      text('feliz día', { name: 'Frase', font: 'Pacifico', size: 5.6, color: '#d8326a', y: -5.6 }),
      text('MAMÁ', { name: 'Para quién', font: 'Abril Fatface', size: 8, color: '#123f3a', y: 4, maxW: 24 }),
    ],
  }),
} satisfies Template;
