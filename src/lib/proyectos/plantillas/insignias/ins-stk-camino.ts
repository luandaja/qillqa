import type { AreaTemplate } from '../../../botones/templates/kit';
import { escudo } from '../_trazos';
import { gradas } from './_dibujos';
import { bordada, grueso, tejido } from './_parche';

const MERROW = '#7a2330', TELA = '#e8d8b2', HILO = '#3a2a22';

export default {
  order: 12,
  id: 'ins-stk-camino', name: 'Camino Inca (escudo bordado)', style: 'Insignia', occasion: 'Insignias y medallas', also: ['Viajes'],
  product: 'sticker', zone: 'contorno', base: MERROW, edge: 1.2,
  make: () => ({
    layers: grueso([
      escudo(48, 58, { name: 'Borde', fill: MERROW, ...tejido(MERROW, 0.8, 1) }),
      escudo(42.4, 52.4, { name: 'Sarga', fill: TELA, ...tejido(TELA, 0.94, 1) }),
      escudo(39.4, 49.4, { name: 'Pespunte', filled: false, stroke: 0.42, strokeColor: MERROW, dash: 1 }),
      bordada('CAMINO', { name: 'Logro', size: 5.4, color: HILO, y: -18.2, maxW: 32 }),
      bordada('INCA', { name: 'Lugar', font: 'Alfa Slab One', size: 9, color: MERROW, y: -10.6, maxW: 32 }),
      ...gradas(0.85, '#8d8574', HILO, 5.2),
      bordada('4 DÍAS · 42 KM', { name: 'Dato', size: 3.3, color: HILO, y: 12, maxW: 30 }),
      bordada('2027', { name: 'Fecha', size: 3.6, color: MERROW, y: 17.4, maxW: 16 }),
    ]),
  }),
} satisfies AreaTemplate;
