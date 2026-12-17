import type { Template } from '../../../botones/templates/kit';
import { libros } from './_dibujos';
import { acento, hilo, insignia, merrow, otro } from './_parche';

export default {
  order: 4,
  id: 'ins-boton-libros', name: 'Leí 12 libros', style: 'Insignia', occasion: 'Insignias y medallas',
  fits: ['round'],
  make: () => insignia({
    logro: 'LEÍ 12 LIBROS', fecha: 'EN 2027',
    dibujo: libros(1.1, [acento, otro, hilo, merrow], 8.6),
  }),
} satisfies Template;
