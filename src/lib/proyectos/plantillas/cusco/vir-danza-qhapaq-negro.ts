// Qhapaq Negro: la danza de los esclavos traídos a las minas, que bailan en devoción a la Virgen por su liberación y recuerdan
// con paso lento el dolor de sus ancestros; llevan cadenas en las manos (Instituto Riva-Agüero, PUCP). Gorro y batón celestes
// con lentejuelas (Andina 2015). La máscara del caporal lleva lágrimas blancas, un rasgo que ningún mascarero cambia
// (Martínez-Sagredo y Pino-Vergara 2025). Se dibuja la máscara como lo que es: una pieza de pasta negra con filetes de oro, con su
// borde a la vista; nada se exagera. Ver docs/v2/santos-y-danzas.md.
import { H, curva, danza, n, par, punto, puno, rostro, sim, traje, type Lienzo } from './_paucartambo';

const CELESTE = '#7fc1e8', CELESTE_OSCURO = '#4f93c4';
/** Cadena de eslabones ovalados, que alternan de frente y de canto. */
const cadena = (l: Lienzo, pts: readonly [number, number][]) => {
  const d: string[] = [], e: string[] = [];
  for (let i = 0; i < pts.length - 1; i++) for (let t = 0; t < 1; t += 0.25) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], x = ax + (bx - ax) * t, y = ay + (by - ay) * t, g = Math.atan2(by - ay, bx - ax), k = (i * 4 + t * 4) % 2;
    const c = Math.cos(g), s = Math.sin(g), at = (u: number, v: number) => `${n(x + u * c - v * s)} ${n(y + u * s + v * c)}`;
    if (k < 1) d.push(`M${at(-0.75, 0)}A0.75 0.45 ${n((g * 180) / Math.PI)} 1 1 ${at(0.75, 0)}A0.75 0.45 ${n((g * 180) / Math.PI)} 1 1 ${at(-0.75, 0)}Z`);
    else e.push(`M${at(-0.7, 0)}L${at(0.7, 0)}`);
  }
  l.raya('Cadenas', '#b9c0c8', 0.32, ...d); l.raya('Cadenas, de canto', '#8b939d', 0.42, ...e);
};

export default danza({
  id: 'qhapaq-negro', nombre: 'Qhapaq Negro', orden: 3, que: 'Devoción por la libertad', fondo: 2,
  dibujo: (l) => {
    // el gorro celeste, alto y bordado
    l.pinta('Gorro', CELESTE, curva([[-6.6, -9.6], [-6.4, -15], [-3.6, -19.4], [0, -20.6], [3.6, -19.4], [6.4, -15], [6.6, -9.6]]));
    l.pinta('Gorro, sombra', CELESTE_OSCURO, curva([[3.8, -10], [4.8, -15.6], [3, -19.2], [5.8, -15.6], [6.5, -10]]));
    l.raya('Gorro, galón', H.oro, 0.6, curva([[-6.4, -11], [0, -12.4], [6.4, -11]], true), curva([[0, -20.4], [0, -12.2]], true));
    l.pinta('Gorro, lentejuelas', H.plata, ...[-15.6, -13.6].flatMap((y) => [-4, -2, 2, 4].map((x) => punto(x * (1 - (y + 13.6) * -0.05), y, 0.42))), punto(0, -21, 0.9));
    traje(l, { ropa: CELESTE, sombra: CELESTE_OSCURO, pecho: (l) => {
      for (const s of [-1, 1]) for (let i = 0; i < 5; i++) l.pinta('Batón, lentejuelas', H.plata, punto(s * (4 + i * 2.6), 4.2 + i * 1.5, 0.5));
      l.raya('Batón, bordado', H.oro, 0.35, par((s) => curva(sim([[2.4, 3.2], [3.4, 6.4], [2.2, 9.4], [3.6, 12.4]], s), true)));
    } });
    rostro(l, { tecnica: 'pasta', piel: '#24201f', sombra: '#3a3433', ojos: { iris: '#6fa6c9' }, cejas: { color: H.oro, forma: 'filete' }, boca: 'cerrada', lagrimas: true, filo: H.oroOscuro, y0: -11, y1: 2.6, ancho: 5.6 });
    // las amarras de la máscara, a los lados
    l.raya('Amarras', H.blanco, 0.35, par((s) => curva(sim([[5.6, -6.4], [7.4, -7], [7.2, -9.8]], s), true)));
    // las manos con las cadenas
    cadena(l, [[-9.2, 7.2], [-4.6, 9.6], [0, 10.4], [4.6, 9.6], [9.2, 7.2]]);
    puno(l, -9.6, 7); puno(l, 9.6, 7);
    cadena(l, [[-10.4, 8], [-12, 11.4], [-12.4, 12.6]]);
  },
});
