// San José, de la parroquia de Belén, que acompaña a la Mamacha Belén al salir y al volver: lleva al Niño de la mano y un
// cayado (Andina 2019). Túnica verde y manto ocre, como se le pinta en el Cusco.
import { baculo, nino } from './_atributos';
import { P, CUERPO, aureola, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'san-jose', nombre: 'San José', orden: 10, sale: 'Parroquia de Belén', fondo: 1,
  dibujo: (l) => {
    baculo(l, -4.6, 5.4, -18.6, true);
    aureola(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 0.6, 3.7);
    vestido(l, { forma: 'santo', tunica: P.verde, tunicaSombra: P.verdeOscuro, manto: P.ocre, mantoSombra: '#97631f', forro: P.carmin, brocado: 'flor', cara: 'barba', manos: [null, null] });
    mano(l, -4.4, -4.8, -15, 1.05, 'Mano con el cayado');
    // el Niño, de pie a su lado, de la mano
    nino(l, 6.7, -1.8, 'pie', 1.05, P.rosa, 'aureola');
    mano(l, 5.2, -2.6, -110, 1, 'Manos juntas');
  },
});
