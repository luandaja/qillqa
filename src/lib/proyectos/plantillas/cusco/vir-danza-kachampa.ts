// K'achampa: el guerrero inca, danza de origen prehispánico y la que más ha guardado su traje (Martínez-Sagredo y Pino-Vergara
// 2025). Sin máscara; montera circular sobre un chullo con botones blancos, camisa y chaleco adornados, y domina el blanco. Baila
// con la waraka, la honda (Andina 2015).
import { H, curva, danza, gota, n, par, pincelada, punto, rostro, sim, traje, type Lienzo } from './_paucartambo';

/** Chullo blanco ceñido, con orejeras y una fila de botones blancos de hueso. */
const chullo = (l: Lienzo) => {
  l.pinta('Chullo', '#e9e1d0', curva([[-6.4, -6], [-6, -11], [0, -12.6], [6, -11], [6.4, -6], [6.8, -1.4, 1], [5.2, -1.4, 1], [5, -7.6], [0, -9.4], [-5, -7.6], [-5.2, -1.4, 1], [-6.8, -1.4, 1]]));
  l.raya('Chullo, punto', '#c9bea8', 0.18, ...[-10.6, -9.8].map((y) => curva([[-5.8, y + 1.6], [0, y], [5.8, y + 1.6]], true)));
  l.pinta('Chullo, botones', H.blanco, ...[-4.6, -3, -1.5, 0, 1.5, 3, 4.6].map((x) => punto(x, -9.3 + (x * x) / 40, 0.46)));
  l.raya('Chullo, botones, ojo', '#a99d86', 0.14, ...[-4.6, -3, -1.5, 0, 1.5, 3, 4.6].map((x) => punto(x, -9.3 + (x * x) / 40, 0.2)));
};
/** Montera circular, chata, de copa baja. */
const montera = (l: Lienzo) => {
  l.pinta('Montera', H.negro, curva([[-10.4, -12.4], [-5, -14.4], [0, -14.8], [5, -14.4], [10.4, -12.4], [5, -11.2], [0, -10.9], [-5, -11.2]]));
  l.pinta('Montera, forro', H.rojo, curva([[-10, -12.2], [0, -12.9], [10, -12.2], [5, -11.3], [0, -11], [-5, -11.3]]));
  l.raya('Montera, galón', H.oro, 0.5, curva([[-10.4, -12.4], [-5, -14.4], [0, -14.8], [5, -14.4], [10.4, -12.4]], true));
  l.pinta('Montera, lentejuelas', H.plata, ...[-6, -3, 0, 3, 6].map((x) => punto(x, -13.6 + (x * x) / 90 - 0.2, 0.4)));
};

export default danza({
  id: 'kachampa', nombre: 'K’achampa', orden: 8, que: 'El guerrero inca', fondo: 3,
  dibujo: (l) => {
    // la waraka, girando por encima: una trenza de lana que hace un lazo, y la honda con su piedra
    const W = [[-3, 6.4], [-11.4, 2.6], [-17.4, -6.2], [-15.2, -15.4], [-7.6, -19.2], [-2.6, -16]] as const;
    l.pinta('Waraka', H.blanco, pincelada(W.map(([x, y], i) => [x, y, [0.35, 0.5, 0.55, 0.5, 0.45, 0.3][i]] as const)));
    l.raya('Waraka, trenza', H.rojo, 0.16, ...W.slice(1, 5).map(([x, y]) => `M${n(x - 0.5)} ${n(y - 0.3)}l1 0.6`));
    l.pinta('Waraka, honda', H.rojo, gota([-3.4, -16.4], [-0.4, -15.4], 1.1, 0.2));
    l.pinta('Waraka, borla', H.rojo, gota([-3, 6.4], [-2.2, 10.2], 0.9));
    traje(l, { ropa: H.blanco, sombra: '#d6cdb9', oro: H.rojo, cuello: H.blanco, pecho: (l) => {
      // el chaleco adornado, con su bordado de lana y seda
      l.pinta('Chaleco', H.negro, par((s) => curva(sim([[1.4, 2.6], [5.6, 2.4], [10.6, 5], [9.6, 12.6, 1], [2.6, 12.6, 1], [1.8, 6]], s))));
      l.raya('Chaleco, bordado', H.verde, 0.4, par((s) => curva(sim([[2.2, 4.2], [3.4, 8], [2.8, 12]], s), true)));
      l.pinta('Chaleco, flores', H.rosa, ...[[4.8, 5.6], [7.4, 7.4], [5.4, 9.8], [8.2, 10.8]].flatMap(([x, y]) => [punto(x, y, 0.62), punto(-x, y, 0.62)]));
      l.pinta('Chaleco, botones', H.blanco, ...[4.6, 6.6, 8.6, 10.6].map((y) => punto(1.8 - y * 0.02, y, 0.35)));
    } });
    rostro(l, { tecnica: 'cara', piel: '#d9a17c', sombra: '#b97f5c', ojos: { iris: H.rasgo }, cejas: { color: H.negro, forma: 'gruesa' }, boca: 'cerrada', y0: -9.6, y1: 2.4, ancho: 5.2 });
    chullo(l);
    montera(l);
  },
});
