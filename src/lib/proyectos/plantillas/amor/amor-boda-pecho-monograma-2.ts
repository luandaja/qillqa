import { letra } from '../../../botones/templates/kit';
import { HILO_ROJO } from '../_taller/_boda-puntocruz';
// las mismas iniciales del botón, en una tinta: 72 mm de ancho. Impreso: el punto es más fino que lo que corta el vinil textil
export default { order: 15, id: 'amor-boda-pecho-monograma-2', name: 'Monograma de ajuar', style: 'Bordado', occasion: 'Boda', product: 'polo', zone: 'pecho', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: letra('cruz-iniciales', 'E + Y', { rotulo: 'Iniciales', caja: [43, 24], paso: 1.68, aire: 0.16 }, [
    ['abajo', { name: 'Iniciales, puntada de abajo', stroke: 0.62, strokeColor: HILO_ROJO }], ['encima', { name: 'Iniciales, puntada de encima', stroke: 0.62, strokeColor: HILO_ROJO }]]) }) };
