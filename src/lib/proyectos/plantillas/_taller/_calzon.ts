import { cada, curva, linea, pon, redonda, type Layer, type Nodo } from './_b';
/** Calzón tendido en un cordel con dos ganchos. Ancho 2 × 20 en su propia escala; `k` la agranda. */
export const tendido = (k: number, y: number, c: { tela: string; canto: string; gancho: string; cordel: string; largo: number }, dos = false): Layer[] => {
  const s = (v: number) => v * k, q = (p: Nodo[]) => curva(p.map(([a, b, e]): Nodo => e ? [s(a), s(b) + y, 1] : [s(a), s(b) + y]));
  const L = c.largo, caida = (x: number) => y - s(9) + s(1.1) * (1 - (x / L) ** 2);
  return [
    linea('Cordel', c.cordel, s(0.62), `M${-L} ${caida(L)}Q0 ${y - s(9) + s(2.4)} ${L} ${caida(L)}`),
    pon('Calzón', c.tela, q([[-19.6, -7, 1], [-10, -5.8], [0, -5.5], [10, -5.8], [19.6, -7, 1], [20.4, -1], [20.2, 4.6, 1], [12.6, 6.6], [6.6, 11], [4, 16.4, 1], [0, 17.2], [-4, 16.4, 1], [-6.6, 11], [-12.6, 6.6], [-20.2, 4.6, 1], [-20.4, -1]])),
    pon('Elástico', c.canto, q([[-20, -3.1, 1], [-10, -2.1], [0, -1.8], [10, -2.1], [20, -3.1, 1], [20, -2.1, 1], [10, -1.1], [0, -0.8], [-10, -1.1], [-20, -2.1, 1]])),
    linea('Costura', c.canto, s(0.8), [-1, 1].map((e) => `M${s(e * 20.2)} ${s(2.2) + y}C${s(e * 12.6)} ${s(3.2) + y} ${s(e * 4.6)} ${s(8) + y} ${s(e * 1.9)} ${s(16.9) + y}`)),
    pon('Ganchos', c.gancho, [-15.5, 15.5].map((x) => redonda(s(x) - s(1.5), y - s(12.4), s(1.25), s(9), s(0.5)) + redonda(s(x) + s(0.25), y - s(12.4), s(1.25), s(9), s(0.5)) )),
    ...(dos ? [] : [pon('Resorte', c.canto, [-15.5, 15.5].map((x) => redonda(s(x) - s(1.9), y - s(8.7), s(3.8), s(0.9), s(0.4))))]),
  ];
};
