// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, shape, text, type Template } from '../kit';
import { carita } from './_comun';

const plantilla: Template = {
  order: 8,
  // nubecita con carita y palabra redonda
  id: 'kawaii-nube', name: 'Tranqui', style: 'Kawaii',
  make: (s) => {
    const { F } = dims(s);
    const k = F / 50;
    const cw = 38 * k, cy = -5 * k;
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#ffffff', b: '#CDB4DB', c: '#FFC8DD', alpha: 0.7, tile: 9 }),
      layers: [
        shape('nube', cw, { fill: '#ffffff', stroke: 0.8, strokeColor: '#3A3042', y: cy, name: 'Nube' }),
        ...carita(0, cy + 2 * k, 1.05 * k, '#3A3042', '#FFC8DD'),
        text('tranqui', { font: 'Fredoka Variable', weight: 700, size: 10 * k, color: '#3A3042', y: 15 * k }),
      ],
    };
  },
};

export default plantilla;
