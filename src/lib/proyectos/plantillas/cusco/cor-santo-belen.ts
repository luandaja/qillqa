// Virgen de Belén, «Mamacha Belén», patrona jurada del Cusco: talla de vestir con el Niño en brazos, a veces «waltado», fajado
// como se carga a las wawas; corona alta de orfebrería y anda de plata labrada y repujada (Flores Ochoa y otros 2009). El manto
// de triángulo, naranja con flores azules y brocateado de oro, es el de su pintura de 1740–1760 (Maggi y otros, UNLP).
import { nino } from './_atributos';
import { P, CUERPO, corona, mano, santo, vestido } from './_corpus';

export default santo({
  id: 'belen', nombre: 'Virgen de Belén', orden: 14, sale: 'Parroquia de Belén', fondo: 1,
  dibujo: (l) => {
    vestido(l, { forma: 'campana', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: '#e2742c', mantoSombra: '#b4531c', brocado: 'punto', flores: P.azul, manos: [[-2.4, -5.4, -40], null] });
    corona(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.7, 1.2);
    nino(l, 3.1, -8, 'waltado', 1, P.blanco);
    mano(l, 2.2, -4.4, -150, 1, 'Mano que lo sostiene');
  },
});
