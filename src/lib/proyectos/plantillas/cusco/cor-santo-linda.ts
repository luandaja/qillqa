// La Inmaculada de la Catedral, «la Linda», la dueña de casa: las manos juntas al pecho, sin Niño, y a sus pies una media luna
// de plata con dos angelitos (Congreso; Flores Ochoa y otros 2009). Manto azul y vestido blanco, como se pinta la Inmaculada.
import { angelito, luna } from './_atributos';
import { P, CUERPO, corona, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'linda', nombre: 'La Linda', orden: 15, sale: 'Basílica Catedral', fondo: 2,
  dibujo: (l) => {
    vestido(l, { forma: 'campana', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.azul, mantoSombra: P.azulOscuro, brocado: 'estrella', manos: [null, null] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 1.05);
    // las manos juntas, en oración
    mano(l, -0.55, -6.6, -75, 1.05, 'Manos juntas'); mano(l, 0.55, -6.6, -105, 1.05, 'Manos juntas');
  },
  delante: (l) => { luna(l, 0, 5.2, 7.4); angelito(l, -6.6, 2.8, -1, 1.05); angelito(l, 6.6, 2.8, 1, 1.05, P.celeste); },
});
