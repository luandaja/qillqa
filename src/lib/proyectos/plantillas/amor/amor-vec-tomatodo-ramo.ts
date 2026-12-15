import { asset, drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { repetir } from '../_piezas';

const B = '#f8f8f6', R = '#ef8fb1';

export default {
  order: 42,
  id: 'amor-vec-tomatodo-ramo', name: 'Ramo para mamá', style: 'Ilustrado', occasion: 'Día de la Madre',
  product: 'tomatodo', zone: 'frente', base: '#3d5a80',
  make: () => ({
    layers: [
      drawing('M0 30L0 -14M0 30C-4 14-12 2-21 -6M0 30C4 14 12 2 21 -6M0 30C-2 18-6 10-11 5M0 30C2 18 6 10 11 5', [42, 44], { name: 'Tallos', y: -8, filled: false, stroke: 1.5, strokeColor: B }),
      ...repetir('hoja', 'Hoja', [[-14.5, 8, 11, 200], [14.5, 8, 11, 70], [-8.6, -6, 10, -70], [8.8, -6, 10, -20]], { tint: B }),
      ...repetir('tulipan-icono', 'Tulipán', [[-23, -24, 21, -22], [23, -24, 21, 22]], { tint: B }),
      asset('flor', 26, { name: 'Flor', tint: R, y: -35 }),
      ...repetir('corazon-icono', 'Corazón', [[-29, 0, 7, -14], [29, 0, 7, 14]], { tint: R }),
      shape('circle', 4, { name: 'Nudo', y: 18.6, fill: R }),
      drawing('M0 0C-4-6-13-7-13-1C-13 5-5 4 0 0ZM0 0C4-6 13-7 13-1C13 5 5 4 0 0Z', [26, 14], { name: 'Lazo', w: 22, h: 11.8, y: 18.8, fill: R }),
      text('mamá', { name: 'Nombre', font: 'Pacifico', size: 23, color: B, y: 38, maxW: 68 }),
    ],
  }),
} satisfies AreaTemplate;
