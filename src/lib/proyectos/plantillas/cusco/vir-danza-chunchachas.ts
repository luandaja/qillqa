// Ch'unchachas: las mujeres del valle de Qosñipata que subían a venerar a la Virgen; la única comparsa solo de mujeres (Andina 2015
// y 2019). Sin máscara; corona de amazona con cabellera, pechera con la imagen de la Virgen, ch'uspas con wayruros y la chonta.
import { H, curva, danza, gota, hoja, n, punto, rostro, traje, vara, type Lienzo, type Pt } from './_paucartambo';

const PLUMAS = [H.verde, H.amarillo, H.rojo, H.celeste];
/** La corona de amazona: una banda bordada con plumas cortas en abanico. */
const corona = (l: Lienzo) => {
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (1.12 + (i / 12) * 0.76), c = PLUMAS[i % 4], o: Pt = [0, -7.6], p = (q: number): Pt => [o[0] + Math.cos(a) * q, o[1] + Math.sin(a) * q];
    l.pinta(`Plumas ${c}`, c, hoja(p(4.4), p(11.8 - Math.abs(i - 6) * 0.25), 1.5, 0, 0.6));
  }
  l.pinta('Corona', H.oro, curva([[-6.6, -9], [-6.2, -11.8], [0, -13.4], [6.2, -11.8], [6.6, -9], [0, -10.6]]));
  l.pinta('Corona, espejos', H.espejo, ...[-4.4, -2.2, 0, 2.2, 4.4].map((x) => punto(x, -11 - (4.4 - Math.abs(x)) * 0.22, 0.5)));
  l.pinta('Corona, wayruros', H.rojo, ...[-5.4, -3.3, -1.1, 1.1, 3.3, 5.4].map((x) => punto(x, -10.1 - (5.4 - Math.abs(x)) * 0.18, 0.34)));
};
/** La Virgen bordada en la pechera: manto en triángulo, corona y la carita. */
const virgen = (l: Lienzo, x: number, y: number) => {
  l.pinta('Pechera', H.blanco, curva([[x - 4.2, y - 4.2], [x + 4.2, y - 4.2], [x + 4.6, y + 5, 1], [x, y + 6.2], [x - 4.6, y + 5, 1]]));
  l.raya('Pechera, galón', H.oro, 0.5, curva([[x - 4.2, y - 4.2], [x + 4.2, y - 4.2], [x + 4.6, y + 5], [x, y + 6.2], [x - 4.6, y + 5], [x - 4.2, y - 4.2]], true));
  l.pinta('Pechera, Virgen', '#6b3a22', curva([[x, y - 2.6], [x + 2.6, y + 4.4, 1], [x - 2.6, y + 4.4, 1]]));
  l.pinta('Pechera, Virgen, manto', H.azul, curva([[x, y - 2.2], [x + 2.4, y + 4.2, 1], [x + 0.9, y + 4.2, 1], [x, y]]), curva([[x, y - 2.2], [x - 2.4, y + 4.2, 1], [x - 0.9, y + 4.2, 1], [x, y]]));
  l.pinta('Pechera, Virgen, cara', H.piel, punto(x, y - 1.6, 0.6));
  l.pinta('Pechera, Virgen, corona', H.oro, `M${n(x - 0.7)} ${n(y - 2)}l0.2 -1l0.5 0.5l0.5 -0.7l0.5 0.7l0.5 -0.5l0.2 1Z`, punto(x, y - 1.6, 1.25));
};

export default danza({
  id: 'chunchachas', nombre: 'Ch’unchachas', orden: 15, que: 'Mujeres de Qosñipata', fondo: 2,
  dibujo: (l) => {
    l.pinta('Cabellera', H.negro, curva([[-6.4, -8.6], [0, -11.4], [6.4, -8.6], [7.6, 0], [7.8, 8.6], [5, 6.4], [0, 2], [-5, 6.4], [-7.8, 8.6], [-7.6, 0]]));
    // la chonta y la ch'uspa con wayruros, a un costado
    l.pinta('Chonta', H.cafeOscuro, vara(-15.2, 12.6, -16, -16, 0.85));
    l.pinta('Chonta, plumas', H.verde, gota([-16, -15.2], [-17.8, -19], 0.7, 0.3), gota([-15.9, -15.2], [-14.2, -19], 0.7, -0.3));
    traje(l, { ropa: H.verde, sombra: H.verdeOscuro, pecho: (l) => {
      virgen(l, 0, 7.4);
      // la ch'uspa colgada con su fleco y sus wayruros
      l.raya('Ch’uspa, cordón', H.rojo, 0.35, curva([[5.4, 2.6], [9.6, 4.6], [12, 6.4]], true));
      l.pinta('Ch’uspa', H.rojo, curva([[10, 6.2], [14.2, 6.2], [14.4, 10.6, 1], [9.8, 10.6, 1]]));
      l.pinta('Ch’uspa, fleco', H.amarillo, ...Array.from({ length: 6 }, (_, i) => `M${n(10 + i * 0.8)} 10.5h0.4v1.6h-0.4Z`));
      l.pinta('Wayruros', H.rojo, ...[[10.9, 7.9], [12.1, 7.9], [13.3, 7.9], [11.5, 9.1], [12.7, 9.1]].map(([x, y]) => punto(x, y, 0.42)));
      l.pinta('Wayruros, ojo', H.negro, ...[[10.9, 7.9], [12.1, 7.9], [13.3, 7.9], [11.5, 9.1], [12.7, 9.1]].map(([x, y]) => punto(x + 0.15, y - 0.12, 0.22)));
    } });
    rostro(l, { tecnica: 'cara', piel: '#d9a17c', sombra: '#ba825f', ojos: { iris: H.rasgo }, cejas: { color: H.negro }, boca: 'chica', chapas: '#d8706a', y0: -9.8, y1: 2.2, ancho: 5.1 });
    l.pinta('Cabellera, flequillo', H.negro, curva([[-5.3, -6.4], [-4.6, -9.6], [0, -10.6], [4.6, -9.6], [5.3, -6.4], [2.6, -8], [0, -8.2], [-2.6, -8]]));
    corona(l);
  },
});
