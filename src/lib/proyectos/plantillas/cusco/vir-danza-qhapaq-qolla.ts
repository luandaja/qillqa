// Qhapaq Qolla: los arrieros de llamas del Qollao, mitad hombre y mitad llama, que le cantan a la Virgen en quechua. La cara se
// cubre con el waq'ollo, tejido de lana blanca con bordado rojo y negro; el caporal lleva una cruz bordada en la frente (RVM
// 084-2018; Tello 2020). Montera con aqarapi, los flecos que son la granizada del camino (Martínez-Sagredo y Pino-Vergara 2025),
// y el chicote wichu wichu.
import { H, caraDe, curva, danza, gota, malla, n, par, pincelada, poly, punto, puno, sim, traje, type Lienzo } from './_paucartambo';

const ROSTRO = { tecnica: 'cara', piel: H.blanco, y0: -12.4, y1: 2.2, ancho: 5.8 } as const;
/** El waq'ollo: punto tejido en hileras, los ojos calados con su bordado y la cruz del caporal. */
const waqollo = (l: Lienzo) => {
  const pol = caraDe(ROSTRO);
  l.pinta('Waq’ollo', H.blanco, poly(pol));
  // el punto: hileras de uves
  const d: string[] = [];
  for (let y = -12; y < 2.2; y += 0.8) for (let x = -6 + ((y * 10) % 2 ? 0.4 : 0); x < 6; x += 0.8) d.push(`M${n(x - 0.28)} ${n(y)}l0.28 0.34l0.28 -0.34`);
  l.raya('Waq’ollo, punto', '#d8cfbd', 0.12, ...d);
  l.pinta('Waq’ollo, bordado', H.rojo, par((s) => curva(sim([[0.8, -6.6], [2.4, -7.9], [4.2, -6.6], [2.4, -5.2]], s))), curva([[-2.2, -1.2], [0, -1.8], [2.2, -1.2], [0, -0.2]]));
  l.pinta('Waq’ollo, ojos', H.negro, par((s) => curva(sim([[1.4, -6.6], [2.4, -7.3], [3.5, -6.6], [2.4, -6]], s))));
  l.pinta('Waq’ollo, bordado negro', H.negro, par((s) => curva(sim([[0.6, -3.6], [1.8, -4.2], [3.4, -3.8], [1.8, -3.1]], s))), ...[-4.6, -3.2, 3.2, 4.6].map((x) => punto(x, -1.2, 0.35)));
  l.pinta('Waq’ollo, cruz', H.rojo, 'M-0.45 -11.6h0.9v1.5h1.5v0.9h-1.5v1.6h-0.9v-1.6h-1.5v-0.9h1.5Z');
};
/** Montera de copa baja y ala ancha, con flecos de aqarapi alrededor. */
const montera = (l: Lienzo) => {
  l.pinta('Montera', H.granate, curva([[-11.6, -12.4], [0, -14.8], [11.6, -12.4], [11.2, -11], [0, -12.6], [-11.2, -11]]), curva([[-5.6, -13.6], [-5, -17.6], [0, -18.8], [5, -17.6], [5.6, -13.6]]));
  l.pinta('Montera, galón', H.oro, curva([[-11.6, -12.4], [0, -14.8], [11.6, -12.4], [11.6, -12], [0, -14.3], [-11.6, -12]]), curva([[-5.5, -14.6], [0, -15.6], [5.5, -14.6], [5.5, -13.8], [0, -14.8], [-5.5, -13.8]]));
  l.pinta('Montera, lentejuelas', H.plata, ...[-3.4, -1.7, 0, 1.7, 3.4].map((x) => punto(x, -16.6 + Math.abs(x) * 0.12, 0.42)));
  // aqarapi: flecos blancos que caen del ala, como granizo
  l.pinta('Aqarapi', H.blanco, ...Array.from({ length: 23 }, (_, i) => { const x = -11 + i, y = -11.4 - Math.cos((x / 11.6) * 1.5) * 1.9; return gota([x, y], [x, y + 2.6 + (i % 2) * 0.6], 0.45); }));
  l.pinta('Aqarapi, bolitas', H.rojo, ...Array.from({ length: 12 }, (_, i) => { const x = -11 + i * 2, y = -11.4 - Math.cos((x / 11.6) * 1.5) * 1.9; return punto(x, y + 3.2, 0.36); }));
};

export default danza({
  id: 'qhapaq-qolla', nombre: 'Qhapaq Qolla', orden: 2, que: 'Arrieros del Qollao', fondo: 1,
  dibujo: (l) => {
    traje(l, { ropa: H.negro, sombra: '#000000', pecho: (l) => {
      // la lliclla tejida sobre los hombros y la chalina
      l.pinta('Lliclla', H.granate, curva([[-14, 4.6], [0, 2.4], [14, 4.6], [16.4, 9], [0, 6.2], [-16.4, 9]]));
      l.raya('Lliclla, pallay', H.amarillo, 0.4, curva([[-15, 6.8], [0, 4.2], [15, 6.8]], true));
      l.raya('Lliclla, pallay verde', H.verde, 0.4, curva([[-15.3, 7.8], [0, 5.2], [15.3, 7.8]], true));
      // la chalina de lana al cuello, con una punta que cae por delante
      l.pinta('Chalina', H.blanco, curva([[-4.6, 1.8], [0, 3.2], [4.6, 1.8], [5, 3.4], [0, 5.2], [-5, 3.4]]), curva([[2.2, 4.2], [4.4, 3.6], [5.4, 11.4, 1], [3, 11.8, 1]]));
      l.raya('Chalina, listas', H.rojo, 0.35, 'M2.6 7.4L5 7', 'M2.8 9L5.2 8.6');
      l.pinta('Chalina, fleco', H.blanco, ...Array.from({ length: 4 }, (_, i) => `M${n(3.1 + i * 0.6)} ${n(11.7 - i * 0.1)}h0.3v1.2h-0.3Z`));
    } });
    waqollo(l);
    montera(l);
    // el chicote wichu wichu: mango y trenza de lana
    l.pinta('Chicote', H.cafe, `M-15.2 12.4L-14.2 12.6L-16.6 1.6L-17.5 1.8Z`);
    l.raya('Chicote, trenza', H.blanco, 0.55, 'M-17 1.8C-18.6 -3 -14.4 -6 -16.4 -10.6');
    puno(l, -15.6, 6);
  },
});
