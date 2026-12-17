import type { Template } from '../../../botones/templates/kit';
import { nevado } from './_dibujos';
import { bordada, hilo, insignia } from './_parche';

export default {
  order: 2,
  id: 'ins-boton-nevado', name: 'Subí al Ausangate', style: 'Insignia', occasion: 'Insignias y medallas',
  fits: ['round'],
  make: () => insignia({
    logro: 'SUBÍ AL AUSANGATE', fecha: 'JULIO 2027',
    dibujo: [
      ...nevado(1.02, hilo, '#ffffff', -1.2),
      bordada('6384 m', { name: 'Altura', font: 'Archivo Black', size: 4.6, color: hilo, y: 12, maxW: 26 }),
    ],
  }),
} satisfies Template;
