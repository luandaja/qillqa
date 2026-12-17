// Awqa chileno: sátira de los soldados chilenos de la Guerra del Pacífico, que dejaron desmanes y terror en los pueblos (IRA-PUCP).
// Máscara de pasta rosada, de ojos azules, mejillas rojas, bigote rubio en rulos y piocha (fotos del IRA); sombrero de paja,
// camisa y chaleco (Andina 2015).
import { H, curva, danza, par, punto, rostro, sim, sombrero, traje } from './_paucartambo';

const PAJA = '#efd497', PAJA_OSCURA = '#bd9a55', RUBIO = '#e9c25c';

export default danza({
  id: 'awqa-chileno', nombre: 'Awqa chileno', orden: 9, que: 'Sátira del invasor', fondo: 0,
  dibujo: (l) => {
    traje(l, { ropa: H.blanco, sombra: '#d6cdb9', oro: H.azul, cuello: H.blanco, pecho: (l) => {
      // el chaleco con su fila de botones, el pañuelo al cuello
      l.pinta('Chaleco', H.azul, par((s) => curva(sim([[0.6, 3.4], [5.4, 2.4], [11.6, 5.2], [10.6, 12.6, 1], [0.6, 12.6, 1]], s))));
      l.raya('Chaleco, ribete', H.rojo, 0.45, par((s) => curva(sim([[0.6, 3.4], [5.4, 2.4], [11.6, 5.2]], s), true)), 'M0 3.4V12.6');
      l.pinta('Chaleco, botones', H.oro, ...[5.2, 7.4, 9.6, 11.8].map((y) => punto(1.4, y, 0.42)));
      l.pinta('Pañuelo', H.rojo, curva([[-3.4, 2.2], [0, 3.4], [3.4, 2.2], [0.8, 6.6, 1], [-0.8, 6.6, 1]]));
    } });
    rostro(l, { tecnica: 'pasta', piel: '#f2b597', sombra: '#d38c6f', ojos: { iris: '#3d86c9' }, cejas: { color: RUBIO, forma: 'gruesa' }, nariz: 'larga', boca: 'chica', chapas: '#e0474a', bigote: { color: RUBIO, forma: 'rulos' }, piocha: RUBIO, filo: '#b26f57', y0: -10.4, y1: 2.6 });
    sombrero(l, { y: -9.4, ala: 13, copa: 5.4, alto: 4.6, color: PAJA, sombra: PAJA_OSCURA, cinta: H.rojo, paja: true });
    l.raya('Sombrero, barbiquejo', H.negro, 0.22, par((s) => curva(sim([[5.6, -9], [6, -4], [3.4, 3.4]], s), true)));
  },
});
