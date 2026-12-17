// Santa Bárbara, de Poroy: en la mano derecha una capillita de plata y en la izquierda la palma de plata del martirio (Congreso).
// Va siempre junto a Santa Ana. Se le pide por los rayos.
import { capilla, palma } from './_atributos';
import { P, CUERPO, corona, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'santa-barbara', nombre: 'Santa Bárbara', orden: 5, sale: 'Parroquia de Poroy', fondo: 0,
  dibujo: (l) => {
    vestido(l, { forma: 'campana', tunica: P.rosa, tunicaSombra: '#cf6f86', manto: P.azul, mantoSombra: P.azulOscuro, marco: 'pelo', manos: [null, null] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 0.95);
    capilla(l, -4.9, -5.6, 1.05);
    mano(l, -3.4, -4.8, -40, 1, 'Mano con la capilla');
    palma(l, 'Palma de plata', P.plata, P.plataOscura, [3.4, -4.4], [6.6, -17.6], -1);
    mano(l, 3.4, -4.6, -140, 1, 'Mano con la palma');
  },
});
