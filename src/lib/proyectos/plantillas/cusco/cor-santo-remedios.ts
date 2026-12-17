// Virgen de los Remedios, del monasterio de Santa Catalina: lleva tres niños sonrientes, a los costados y a la espalda
// (Andina 2019). Sale en el Corpus desde 1980, y en la Catedral va al centro (Flores Ochoa y otros 2009).
import { nino } from './_atributos';
import { P, CUERPO, corona, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'remedios', nombre: 'Virgen de los Remedios', orden: 12, sale: 'Monasterio de Santa Catalina', fondo: 3, pie: { corre: 1.6 },
  dibujo: (l) => {
    // el de la espalda se asoma por encima del hombro
    nino(l, -4.4, -12.4, 'brazos', 0.85, P.rosa, 'corona', ' de atrás');
    vestido(l, { forma: 'campana', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.celeste, mantoSombra: '#4f7fb6', brocado: 'flor', manos: [[-2.6, -5.6, -30], [2.6, -5.6, -150]] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 1);
    for (const s of [-1, 1]) nino(l, s * 8.1, -1.2, 'pie', 0.95, s < 0 ? P.rosa : P.verde);
  },
});
