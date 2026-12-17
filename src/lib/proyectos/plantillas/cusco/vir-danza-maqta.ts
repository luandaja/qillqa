// Maqt'a: el joven campesino bufón que anima la fiesta de principio a fin, y que viene de los maqtillos que cuidaban el orden
// (IRA-PUCP; El Búho 2025). Máscara de pasta alegre: cara rosada, ojos turquesa, fosas nasales caladas, cejas grises y una sonrisa
// ancha (fotos del IRA); chullo vistoso, chaleco de colores sobre la camisa blanca, y el látigo de soguilla de lana (Andina 2015).
import { H, curva, danza, n, par, pincelada, punto, puno, rostro, sim, traje, type Lienzo } from './_paucartambo';

const FRANJAS = [H.rojo, H.amarillo, H.verde, H.fucsia, H.azul];
/** Chullo tejido a franjas, con orejeras largas, pallay de rombos y la borla arriba. */
const chullo = (l: Lienzo) => {
  l.pinta('Chullo', H.rojo, curva([[-6.8, -6.8], [-6.6, -12.6], [-3.4, -16.8], [0, -17.8], [3.4, -16.8], [6.6, -12.6], [6.8, -6.8], [7.4, -0.6, 1], [5.4, -0.6, 1], [5.2, -8.4], [0, -10.4], [-5.2, -8.4], [-5.4, -0.6, 1], [-7.4, -0.6, 1]]));
  FRANJAS.slice(1).forEach((c, i) => { const y = -11.4 - i * 1.4; l.raya(`Chullo, franja ${c}`, c, 0.7, curva([[-6.6 + i * 0.4, y + 1.6], [0, y], [6.6 - i * 0.4, y + 1.6]], true)); });
  l.pinta('Chullo, rombos', H.blanco, ...[-4.4, -2.2, 0, 2.2, 4.4].map((x) => { const y = -10.3 + (x * x) / 70; return `M${n(x)} ${n(y - 0.55)}l0.5 0.55l-0.5 0.55l-0.5 -0.55Z`; }));
  l.pinta('Chullo, borla', H.amarillo, punto(0, -18.4, 1.2));
  for (const s of [-1, 1]) l.pinta('Chullo, tiras', FRANJAS[(s + 2) % 5], pincelada([[s * 6.4, -0.8, 0.5], [s * 6.8, 3, 0.4], [s * 6.2, 6.4, 0.25]]));
};

export default danza({
  id: 'maqta', nombre: 'Maqt’a', orden: 14, que: 'El bufón de la fiesta', fondo: 1,
  dibujo: (l) => {
    traje(l, { ropa: H.blanco, sombra: '#d6cdb9', oro: H.fucsia, cuello: H.blanco, pecho: (l) => {
      // el chaleco de colores, bordado de piñi (mostacilla blanca)
      l.pinta('Chaleco', H.verde, par((s) => curva(sim([[1.4, 2.8], [5.6, 2.4], [10.8, 5], [10, 12.6, 1], [2.4, 12.6, 1], [1.6, 6]], s))));
      l.pinta('Chaleco, franja', H.fucsia, par((s) => curva(sim([[1.4, 2.8], [5.6, 2.4], [10.8, 5], [10.6, 6.6], [5.4, 4.2], [2.6, 4.6]], s))));
      l.pinta('Chaleco, piñi', H.blanco, ...[[3.6, 7.6], [6, 8.6], [8.4, 9.6], [4, 10.4], [6.6, 11.4]].flatMap(([x, y]) => [punto(x, y, 0.32), punto(-x, y, 0.32)]));
      l.raya('Chaleco, bordado', H.amarillo, 0.35, par((s) => curva(sim([[3, 6.4], [5.6, 6.8], [8.6, 7.8]], s), true)));
    } });
    rostro(l, { tecnica: 'pasta', piel: '#f5b3a3', sombra: '#d78e80', ojos: { iris: '#25b3ae' }, cejas: { color: '#9d9aa2', forma: 'gruesa' }, nariz: 'larga', boca: 'sonrisa', chapas: '#e55f68', filo: '#b86f63', y0: -10.4, y1: 2.6 });
    chullo(l);
    // el látigo de soguilla de lana, trenzado, que sube y se enrosca
    puno(l, 13.6, 6.4);
    l.pinta('Látigo', H.blanco, pincelada([[13.8, 5.4, 0.55], [14.6, -0.6, 0.5], [17, -6.4, 0.42], [15.4, -12, 0.35], [11.8, -14.4, 0.28], [10.2, -12.6, 0.15]]));
    l.raya('Látigo, trenza', H.rojo, 0.18, ...[[14.2, 2.4], [15.2, -2.4], [16.4, -6.4], [15.6, -10.4]].map(([x, y]) => `M${n(x - 0.5)} ${n(y)}l1 -0.6`));
  },
});
