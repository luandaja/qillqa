// Panaderos: el oficio del pan de horno de leña, en clave satírica; el panadero viejo, dueño del horno, la dama y los ayudantes
// (Andina 2019). Máscara de yeso de expresión satírica, gorro y mandil blancos para todos; el jefe lleva una pala de horno enorme
// (Andina 2015).
import { H, curva, danza, gota, n, par, punto, puno, rostro, sim, traje, vara, type Lienzo } from './_paucartambo';

const HARINA = '#efe8da', HARINA_SOMBRA = '#cfc6b2', MADERA = '#a8743f', MADERA_OSCURA = '#6b4524';
/** El gorro: una bolsa de tela blanca, abullonada, que cae a un lado. */
const gorro = (l: Lienzo) => {
  l.pinta('Gorro', HARINA, curva([[-6.6, -8.6], [-7.6, -13.2], [-4, -17.4], [1.6, -18], [6.6, -15.6], [8.4, -12.4], [6.8, -8.6], [0, -10]]));
  l.pinta('Gorro, pliegues', HARINA_SOMBRA, curva([[1.6, -17.6], [5.4, -15.2], [7.8, -12.2], [5.6, -12.6], [3, -15.4]]), curva([[-5.4, -15.4], [-3, -14], [-1.4, -10.4], [-3.6, -11.6], [-6.4, -12.6]]));
  l.pinta('Gorro, vincha', H.blanco, curva([[-6.8, -9.6], [0, -11], [6.8, -9.6], [6.8, -8], [0, -9.4], [-6.8, -8]]));
};
/** El pan, redondo y con su cruz. */
const pan = (l: Lienzo, x: number, y: number, r: number) => {
  l.pinta('Pan', '#d49a4f', punto(x, y, r, r * 0.72));
  l.pinta('Pan, tostado', '#a86c2f', curva([[x - r, y + 0.1], [x, y + r * 0.72], [x + r, y + 0.1], [x, y + r * 0.4]]));
  l.raya('Pan, cruz', '#f2d6a2', 0.28, `M${n(x - r * 0.5)} ${n(y - 0.2)}H${n(x + r * 0.5)}M${n(x)} ${n(y - r * 0.5)}V${n(y + r * 0.2)}`);
};

export default danza({
  id: 'panaderos', nombre: 'Panaderos', orden: 13, que: 'El horno de leña', fondo: 0,
  dibujo: (l) => {
    // la pala de horno, larga, cruzada detrás, con un pan en la paleta
    l.pinta('Pala', MADERA, vara(-14.2, 12.6, 11.6, -13.4, 0.9));
    l.pinta('Pala, paleta', MADERA, curva([[9.8, -12.4], [13.6, -16.8], [17.8, -18.6], [19.4, -16.4], [17.2, -12.6], [12.6, -10.6]]));
    l.raya('Pala, veta', MADERA_OSCURA, 0.2, 'M12.8 -12.4Q15.4 -15.2 18.2 -16.8', 'M13.6 -11.4Q16.2 -13.4 18.4 -14.4');
    pan(l, 16.2, -16, 1.9);
    traje(l, { ropa: '#6b6f78', sombra: '#4c4f57', oro: HARINA_SOMBRA, cuello: H.blanco, pecho: (l) => {
      // el mandil blanco, con su peto y las tiras al cuello, enharinado
      l.pinta('Mandil', HARINA, curva([[-5.4, 4.4], [5.4, 4.4], [6.4, 12.6, 1], [-6.4, 12.6, 1]]));
      l.raya('Mandil, tiras', HARINA, 0.6, par((s) => curva(sim([[4.8, 4.6], [3.8, 2.4], [2.6, 1.6]], s), true)));
      l.pinta('Harina', H.blanco, ...[[-3.4, 8.4], [2.6, 6.4], [3.6, 10.4], [-1.2, 11.2], [-7.6, 6.4], [9.4, 8.8]].map(([x, y]) => punto(x, y, 0.55, 0.42)));
      l.raya('Mandil, bolsillo', HARINA_SOMBRA, 0.25, 'M-3 8.6H3L2.8 11.4H-2.8Z');
    } });
    rostro(l, { tecnica: 'pasta', piel: '#f4d2b4', sombra: '#d6ac8c', ojos: { iris: '#5a7a52' }, cejas: { color: '#8f8a84', forma: 'gruesa' }, nariz: 'ganchuda', boca: 'sonrisa', chapas: '#e88a7c', lunar: true, bigote: { color: '#9a958e', forma: 'engominado' }, filo: '#b98c6c', y0: -10.4, y1: 2.6 });
    gorro(l);
    puno(l, -11.4, 9.2);
    l.pinta('Harina, nube', H.blanco, gota([-16, 4], [-14.6, 6.4], 0.9), punto(-17, 6, 0.6), punto(-15.4, 2.6, 0.4));
  },
});
