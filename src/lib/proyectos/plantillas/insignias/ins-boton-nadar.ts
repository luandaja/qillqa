import type { Template } from '../../../botones/templates/kit';
import { olas } from './_dibujos';
import { acento, bordada, insignia, otro } from './_parche';

export default {
  order: 3,
  id: 'ins-boton-nadar', name: 'Aprendí a nadar', style: 'Insignia', occasion: 'Insignias y medallas',
  fits: ['round'],
  make: () => insignia({
    logro: 'APRENDÍ A NADAR', fecha: 'VERANO 2027',
    // el nombre va en cadeneta, la puntada de las letras de mano
    dibujo: [
      bordada('Amaru', { name: 'Nombre', font: 'Pacifico', size: 9, spacing: 0, color: acento, y: -5.4, maxW: 34 }),
      ...olas(34, 1, [otro, '#ffffff', otro], 4.2),
    ],
  }),
} satisfies Template;
