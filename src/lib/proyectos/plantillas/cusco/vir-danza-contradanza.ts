// Contradanza: sátira del baile de salón colonial; para sus danzantes es devoción: son los que sacan a la Virgen y la devuelven al
// altar (Smithsonian 2015). La máscara del machu tiene la nariz larguísima que ningún mascarero puede cambiar (Martínez-Sagredo y
// Pino-Vergara 2025), un lunar grande, mejillas rosadas, sonrisa y el bigote largo de crin de caballo o mula (Kawsay Ukhunchay,
// OSU). Chullo y coraza bordados con pedrería y lentejuelas (Andina 2015); en la mano, el mazo adornado.
import { H, curva, danza, gota, n, par, punto, puno, rostro, sim, traje, vara, type Lienzo } from './_paucartambo';

/** Chullo bordado, con orejeras y borla. */
const chullo = (l: Lienzo) => {
  l.pinta('Chullo', H.granate, curva([[-7, -8.2], [-6.8, -13.6], [-3.6, -17.2], [0, -18.2], [3.6, -17.2], [6.8, -13.6], [7, -8.2], [7.4, -3.6, 1], [5.6, -3.6, 1], [5.4, -9.6], [0, -11.6], [-5.4, -9.6], [-5.6, -3.6, 1], [-7.4, -3.6, 1]]));
  for (const [y, c] of [[-13.4, H.amarillo], [-15.6, H.verde]] as const) l.raya(`Chullo, franja ${c}`, c, 0.6, curva([[-6.6, y + 1.8], [0, y], [6.6, y + 1.8]], true));
  l.pinta('Chullo, pedrería', H.plata, ...[-4.6, -2.3, 0, 2.3, 4.6].map((x) => punto(x, -14.6 + Math.abs(x) * 0.22, 0.45)));
  l.pinta('Chullo, borla', H.amarillo, punto(0, -18.8, 1.2), par((s) => gota([s * 6.5, -3.8], [s * 6.5, -1.2], 0.9)));
};

export default danza({
  id: 'contradanza', nombre: 'Contradanza', orden: 5, que: 'El machu', fondo: 0,
  dibujo: (l) => {
    traje(l, { ropa: H.verde, sombra: H.verdeOscuro, pecho: (l) => {
      // la coraza: un peto bordado con espejos y pedrería
      l.pinta('Coraza', H.azul, curva([[-6.4, 3.4], [0, 2.2], [6.4, 3.4], [5.8, 12.6, 1], [-5.8, 12.6, 1]]));
      l.raya('Coraza, galón', H.oro, 0.55, curva([[-6.4, 3.4], [0, 2.2], [6.4, 3.4], [5.8, 12.6], [-5.8, 12.6]]));
      for (const [x, y] of [[0, 6], [-3.4, 8.4], [3.4, 8.4], [0, 10.6]]) { l.pinta('Coraza, espejos', H.espejo, punto(x, y, 0.95)); l.raya('Coraza, cordón', H.oro, 0.35, punto(x, y, 1.25)); }
      l.pinta('Coraza, pedrería', H.rojo, ...[[-3.4, 5], [3.4, 5], [-1.6, 10.4], [1.6, 10.4]].map(([x, y]) => punto(x, y, 0.4)));
    } });
    chullo(l);
    rostro(l, { tecnica: 'pasta', piel: '#f2b195', sombra: '#d58d75', ojos: { iris: '#3f6f9e' }, cejas: { color: H.negro, forma: 'gruesa' }, nariz: 'enorme', boca: 'sonrisa', lunar: true, chapas: H.chapa, bigote: { color: '#e8c36a', forma: 'crin' }, filo: '#b9765f', y0: -11.4, y1: 2.4 });
    // el mazo adornado, al hombro
    l.pinta('Mazo', H.cafe, vara(-12.4, 8.6, -15.6, -9.8, 0.75));
    l.pinta('Mazo, cabeza', H.cafeOscuro, curva([[-19.6, -11.6, 1], [-13.4, -14.4, 1], [-12.2, -11.8, 1], [-18.4, -9, 1]]));
    l.pinta('Mazo, zunchos', H.oro, curva([[-18.6, -12, 1], [-17.6, -12.5, 1], [-16.4, -9.9, 1], [-17.4, -9.4, 1]]), curva([[-15.2, -13.6, 1], [-14.2, -14, 1], [-13, -11.5, 1], [-14, -11, 1]]));
    l.raya('Mazo, cintas', H.rojo, 0.4, 'M-15.6 -10.6c-1 2 0.6 3.4 -0.6 5.6');
    l.raya('Mazo, cintas verdes', H.amarillo, 0.4, 'M-15.2 -10.8c0.8 2 -0.4 3 0.6 5');
    puno(l, -12.6, 6.6);
  },
});
