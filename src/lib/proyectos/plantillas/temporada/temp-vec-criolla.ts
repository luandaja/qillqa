import { arc, bg, ring, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';
import { cajonPeruano } from './_criollos';

const ORO = '#f5c24c', CREMA = '#fff1d6', MORADO = '#4b1d5e';

export default {
  order: 41,
  id: 'temp-vec-criolla', name: 'Guitarras y cajón', style: 'Insignia', occasion: 'Halloween y Canción Criolla',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'pattern', a: '#5b2670', b: MORADO, pattern: 'rayos', tile: 8 }),
    layers: [
      ring('circle', 40, 0.6, ORO, { name: 'Aro' }),
      ...repetir('guitarra-icono', 'Guitarra', [[-11.2, 0.6, 22, -56], [11.2, 0.6, 22, -34]], { tint: CREMA }),
      ...cajonPeruano(1, 0.8, 5, { tinta: '#2c0a33', tapa: '#e08a3c', lado: '#8f4722' }),
      ...repetir('flor', 'Clavel', [[-8, 15, 5.6], [8.4, 15, 5.6], [0, -10.6, 6.6]], { tint: '#e6334f' }),
      ...repetir('hoja', 'Hoja', [[-3.6, 16.4, 4.4, 130], [4, 16.4, 4.4, 140], [-5, -12.4, 4.4, -70], [5, -12.4, 4.4, -20]], { tint: '#6fbf73' }),
      arc('round', 'CANCIÓN CRIOLLA', 'top', { name: 'Título', font: 'Alfa Slab One', size: 5.2, spacing: 0.5, color: ORO, inset: 4.8 }),
      arc('round', '31 DE OCTUBRE', 'bottom', { name: 'Fecha', font: 'Bebas Neue', size: 5.2, spacing: 1, color: CREMA, inset: 4.6 }),
    ],
  }),
} satisfies Template;
