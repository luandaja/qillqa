// Virgen de la Natividad de la Almudena, «Mamacha Nati», de su templo en la Chimba: la talló Juan Tomás Tuyru Tupac en el
// siglo XVII. La gente dice que tiene color de mestiza; su vestido es sencillo. Lleva al Niño en brazos y los dos van coronados
// (Flores Ochoa y otros 2009; Andina 2019).
import { nino } from './_atributos';
import { P, CUERPO, corona, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'natividad', nombre: 'Virgen Natividad', orden: 11, sale: 'Templo de la Almudena', fondo: 2,
  dibujo: (l) => {
    vestido(l, { forma: 'campana', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.azulOscuro, mantoSombra: '#0f1c42', brocado: 'punto', brocadoTunica: 'punto', piel: '#c98d66', manos: [[-2.4, -5.4, -40], null] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 1);
    nino(l, 3.1, -7.2, 'brazos', 1.05, P.blanco);
    mano(l, 2.2, -4.5, -150, 1, 'Mano que lo sostiene');
  },
});
