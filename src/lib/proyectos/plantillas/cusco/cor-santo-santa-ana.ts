// Santa Ana, de su parroquia en Karmenka: la madre de la Virgen, con la Virgen niña en brazos (Congreso). Patrona de las
// picanterías; va siempre junto a Santa Bárbara.
import { nino } from './_atributos';
import { P, CUERPO, aureola, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'santa-ana', nombre: 'Santa Ana', orden: 6, sale: 'Parroquia de Santa Ana', fondo: 1,
  dibujo: (l) => {
    aureola(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 0.4, 3.8);
    vestido(l, { forma: 'campana', tunica: P.ocre, tunicaSombra: '#97631f', manto: P.verde, mantoSombra: P.verdeOscuro, marco: 'toca', manos: [[-2.4, -5.4, -40], null] });
    // la Virgen niña: vestido rosado, manto azul chiquito y su corona
    nino(l, 3.1, -7.4, 'brazos', 1.05, P.rosa);
    mano(l, 2.2, -4.6, -150, 1, 'Mano que la sostiene');
  },
});
