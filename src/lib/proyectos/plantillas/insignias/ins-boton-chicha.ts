import type { Template } from '../../../botones/templates/kit';
import { chicheria } from './_dibujos';
import { acento, hilo, insignia } from './_parche';

export default {
  order: 5,
  id: 'ins-boton-chicha', name: 'Mi primera chicha', style: 'Insignia', occasion: 'Insignias y medallas',
  fits: ['round'],
  // en el Cusco, la bandera roja en un palo avisa que en esa casa hay chicha
  make: () => insignia({
    logro: 'MI PRIMERA TANDA', fecha: 'CHICHA DE JORA · 2027',
    dibujo: chicheria(1.05, acento, hilo, '#c8232c', '#ffffff', 1.2),
  }),
} satisfies Template;
