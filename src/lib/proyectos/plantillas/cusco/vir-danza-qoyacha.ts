// Qoyacha: las jóvenes solteras escogidas, que bailan con sus huaynas; danza mestiza republicana, sin máscara. Ellas llevan la
// montera circular de la que cuelgan cintas de colores, con abalorios y lentejuelas (Andina 2015).
import { H, curva, danza, gota, n, par, pincelada, punto, rostro, sim, traje, type Lienzo } from './_paucartambo';

const CINTAS = [H.fucsia, H.amarillo, H.verde, H.celeste, H.naranja, H.blanco];
/** Montera plana y redonda, vista un poco de abajo: el plato, su forro y el galón; de su borde cuelgan las cintas. */
const montera = (l: Lienzo) => {
  for (let i = 0; i < 12; i++) {
    const s = i < 6 ? -1 : 1, k = i % 6, x = s * (6.4 + k * 0.9), y = -11.4 + k * 0.25;
    l.pinta(`Cintas ${CINTAS[k]}`, CINTAS[k], pincelada([[x, y, 0.55], [x + s * (0.6 + k * 0.25), y + 6, 0.62], [x + s * (0.2 + k * 0.35), y + 12 - k * 0.8, 0.5], [x + s * (0.7 + k * 0.3), y + 16.5 - k * 1.1, 0.4]]));
  }
  l.pinta('Montera', H.granate, curva([[-11.6, -12], [-6, -14.6], [0, -15.2], [6, -14.6], [11.6, -12], [6, -10.6], [0, -10.2], [-6, -10.6]]));
  l.pinta('Montera, forro', H.rojo, curva([[-11.2, -11.7], [0, -12.4], [11.2, -11.7], [6, -10.7], [0, -10.3], [-6, -10.7]]));
  l.raya('Montera, galón', H.oro, 0.55, curva([[-11.6, -12], [-6, -14.6], [0, -15.2], [6, -14.6], [11.6, -12], [6, -10.6], [0, -10.2], [-6, -10.6]]), curva([[-8, -13.3], [0, -14.3], [8, -13.3]], true));
  l.pinta('Montera, lentejuelas', H.plata, ...Array.from({ length: 9 }, (_, i) => { const x = -8 + i * 2; return punto(x, -13.9 + (x * x) / 110, 0.42); }));
  l.pinta('Montera, abalorios', H.blanco, ...Array.from({ length: 13 }, (_, i) => { const x = -10.8 + i * 1.8; return punto(x, -10.9 + Math.abs(x) * -0.06 + 0.5, 0.3); }));
};

export default danza({
  id: 'qoyacha', nombre: 'Qoyacha', orden: 6, que: 'Las jóvenes solteras', fondo: 1,
  dibujo: (l) => {
    // el pelo negro, con raya al medio y dos trenzas al pecho
    l.pinta('Pelo', H.negro, curva([[-6, -6], [-5.6, -10.6], [0, -11.8], [5.6, -10.6], [6, -6], [6.4, -1.4], [4.4, 0], [0, -2], [-4.4, 0], [-6.4, -1.4]]));
    for (const s of [-1, 1]) {
      l.pinta('Trenzas', H.negro, pincelada(([[5.4, -1.6, 1], [5.9, 3, 1.05], [5.6, 8, 0.9], [5.2, 11.6, 0.55]] as const).map(([x, y, w]) => [s * x, y, w] as const)));
      l.raya('Trenzas, tejido', '#3d3436', 0.2, ...[0.8, 3, 5.2, 7.4, 9.4].map((y) => `M${n(s * 4.8)} ${n(y)}l${n(s * 1)} 1`));
      l.pinta('Trenzas, mismis', H.fucsia, gota([s * 5.2, 11.4], [s * 5.2, 13], 0.7));
    }
    traje(l, { ropa: H.fucsia, sombra: '#9d2152', cuello: H.blanco, pecho: (l) => {
      // la lliclla con su pallay y el tupu de plata que la cierra
      l.raya('Lliclla, pallay', H.amarillo, 0.5, par((s) => curva(sim([[3.2, 4], [9, 5.6], [14.6, 9.4], [17, 12.6]], s), true)));
      l.raya('Lliclla, pallay verde', H.verde, 0.5, par((s) => curva(sim([[3.4, 5.4], [8.6, 7], [13.6, 10.6], [15.2, 12.6]], s), true)));
      l.pinta('Tupu', H.plata, punto(0, 6.2, 1.25), 'M-0.3 7.2h0.6l-0.1 5.2h-0.4Z');
      l.pinta('Tupu, ojo', H.plataOscura, punto(0, 6.2, 0.45));
    } });
    rostro(l, { tecnica: 'cara', piel: H.piel, chapas: H.chapa, ojos: { iris: H.rasgo }, cejas: { color: H.negro }, boca: 'chica', y0: -10.6, y1: 2.2, ancho: 5.2 });
    l.pinta('Pelo, raya', H.negro, curva([[-5.2, -7.6], [-3, -10.4], [0, -10.8], [3, -10.4], [5.2, -7.6], [3, -9], [0.2, -9.4], [0, -10.2], [-0.2, -9.4], [-3, -9]]));
    montera(l);
  },
});
