import type { Template } from '../../../botones/templates/kit';
import { n } from '../_trazos';
import { acento, bordada, hilo, insignia, pieza } from './_parche';

// la meta: dos filas de cuadros, como la banda de llegada, bajo la cifra
const META = Array.from({ length: 16 }, (_, i) => `M${n(-16 + i * 2)} ${i % 2 ? -2 : 0}h2v2h-2Z`).join('');

export default {
  order: 1,
  id: 'ins-boton-10k', name: 'Mis primeros 10K', style: 'Insignia', occasion: 'Insignias y medallas', also: ['Deportes'],
  fits: ['round'],
  make: () => insignia({
    logro: 'MIS PRIMEROS', fecha: 'CUSCO · MAYO 2027',
    dibujo: [
      bordada('10K', { name: 'Cifra', font: 'Alfa Slab One', size: 16, color: acento, y: -2.6, maxW: 34 }),
      pieza(META, [32, 4], hilo, { name: 'Meta', y: 8.4, stroke: 0 }),
    ],
  }),
} satisfies Template;
