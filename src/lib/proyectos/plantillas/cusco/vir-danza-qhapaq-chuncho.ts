// Qhapaq Ch'unchu: los guerreros de la selva de Kosñipata, guardianes de la Virgen. Máscara de malla metálica, clara, de ojos
// siempre azules con una línea roja en el párpado y a veces una monedita en la nariz (Kawsay Ukhunchay, OSU); cabellera larga,
// el ch'uku, un tocado redondo de plumas de colores, y la lanza de chonta (Andina 2015).
import { H, curva, danza, gota, hoja, n, punto, puno, rostro, traje, vara, type Lienzo, type Pt } from './_paucartambo';

const PLUMAS = [H.rojo, H.amarillo, H.azul, H.verde, H.naranja];
/** El ch'uku: un abanico de plumas alrededor de la cabeza, en dos coronas, con la vincha de espejitos. */
const chuku = (l: Lienzo) => {
  const o: Pt = [0, -7.4];
  for (const [r, k, w, f] of [[13.6, 19, 1.7, 0], [10.6, 15, 1.5, 1]] as const) for (let i = 0; i < k; i++) {
    const a = Math.PI * (1.02 + (i / (k - 1)) * 0.96), c = PLUMAS[(i + f * 2) % PLUMAS.length];
    const p = (q: number): Pt => [o[0] + Math.cos(a) * q, o[1] + Math.sin(a) * q];
    l.pinta(`Plumas ${f ? 'de adentro' : 'de afuera'} ${c}`, c, hoja(p(4), p(r), w, 0, 0.6));
    l.raya(`Plumas ${f ? 'de adentro' : 'de afuera'}, cañón`, H.blanco, 0.16, `M${p(5).map(n).join(' ')}L${p(r - 1).map(n).join(' ')}`);
  }
  l.pinta('Vincha', H.oro, curva([[-6.4, -10.6], [0, -13.2], [6.4, -10.6], [6.2, -9.2], [0, -11.6], [-6.2, -9.2]]));
  for (let i = -4; i <= 4; i++) l.pinta('Vincha, espejos', H.espejo, punto(i * 1.4, -11.4 + Math.abs(i) * 0.22, 0.42));
};

export default danza({
  id: 'qhapaq-chuncho', nombre: 'Qhapaq Ch’unchu', orden: 1, que: 'Guardianes de la Virgen', fondo: 0,
  dibujo: (l) => {
    // la cabellera larga, que cae a los hombros
    l.pinta('Cabellera', H.negro, curva([[-6.6, -9], [0, -12.4], [6.6, -9], [7.8, 0], [7.4, 6.4], [4.6, 4], [0, 2], [-4.6, 4], [-7.4, 6.4], [-7.8, 0]]));
    chuku(l);
    traje(l, { ropa: H.rojo, sombra: '#a31f26', pecho: (l) => {
      // el unku con su franja de tocapus y collares de semillas
      l.pinta('Unku, franja', H.amarillo, curva([[-6.4, 7.6], [0, 6.6], [6.4, 7.6], [6.8, 9.8], [0, 8.8], [-6.8, 9.8]]));
      for (let i = -5; i <= 5; i++) l.pinta('Unku, tocapus', H.azulOscuro, `M${n(i * 1.2 - 0.3)} ${n(7.6 + Math.abs(i) * 0.09 - 0.3)}h0.6v0.6h-0.6Z`);
      l.raya('Collares', H.blanco, 0.42, curva([[-5.2, 2.8], [0, 5.2], [5.2, 2.8]], true));
      l.pinta('Collares, semillas', H.rojo, ...[-3.6, -1.8, 0, 1.8, 3.6].map((x) => punto(x, 5.2 - Math.abs(x) * 0.38, 0.45)));
    } });
    rostro(l, { tecnica: 'malla', piel: '#f4d6c4', sombra: '#d9b29e', ojos: { iris: '#3d8fd6', parpado: H.rojo }, cejas: { color: H.rasgo, forma: 'arco' }, chapas: '#efa2a2', lunar: true, moneda: true, boca: 'chica', filo: H.plataOscura, y0: -11.4, y1: 2.4 });
    // la lanza de chonta, de pie, con su punta y su borla de plumas
    l.pinta('Chonta', H.cafeOscuro, vara(14.6, 12.6, 15.8, -17.6, 0.9));
    l.pinta('Chonta, punta', H.cafe, curva([[15.3, -17.4, 1], [16.4, -17.3, 1], [15.9, -21, 1]]));
    l.pinta('Chonta, plumas', H.rojo, gota([15.5, -15.6], [17.4, -12.6], 0.7, 0.3), gota([15.6, -15.2], [14.2, -12.2], 0.7, -0.3));
    puno(l, 15.4, 3.8);
  },
});
