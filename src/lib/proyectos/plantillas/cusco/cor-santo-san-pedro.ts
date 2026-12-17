// San Pedro, de su templo junto al mercado de San Pedro: vestido de papa, con la tiara de tres coronas y las dos llaves cruzadas.
import { CUERPO, P, curva, mano, n, punto, santo, vestido, type Lienzo, type Nodo } from './_corpus';

/** Tiara: tres coronas una sobre otra en un bonete que se angosta, con la cruz arriba. */
const tiara = (l: Lienzo, x: number, y0: number) => {
  const y = y0;
  l.pinta('Tiara', P.blanco, curva([[x - 2.1, y, 1], [x + 2.1, y, 1], [x + 2, y - 2.1], [x + 1.4, y - 4], [x, y - 4.8], [x - 1.4, y - 4], [x - 2, y - 2.1]]));
  for (const [v, w] of [[-0.55, 2.15], [-2.2, 1.95], [-3.7, 1.45]] as const) {
    l.pinta('Tiara, coronas', P.oro, curva([[x - w, y + v + 0.4, 1], [x + w, y + v + 0.4, 1], [x + w, y + v - 0.5, 1], [x + w * 0.6, y + v - 0.75, 1], [x + w * 0.3, y + v - 0.45], [x, y + v - 0.95, 1], [x - w * 0.3, y + v - 0.45], [x - w * 0.6, y + v - 0.75, 1], [x - w, y + v - 0.5, 1]]));
    l.pinta('Piedras', P.carmin, punto(x, y + v, 0.2), punto(x - w * 0.55, y + v + 0.05, 0.17), punto(x + w * 0.55, y + v + 0.05, 0.17));
  }
  l.pinta('Tiara, coronas', P.oro, punto(x, y - 4.9, 0.45), `M${n(x - 0.18)} ${n(y - 5.2)}h0.36v-0.7h0.5v-0.36h-0.5v-0.4h-0.36v0.4h-0.5v0.36h0.5Z`);
};
/** Llave grande de ojo trebolado y paletón dentado. */
const llave = (l: Lienzo, nombre: string, color: string, sombra: string, x: number, y: number, g: number) => {
  const a = (g * Math.PI) / 180, e = (u: number, v: number): [number, number] => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
  const c = (pts: readonly (readonly [number, number])[]) => curva(pts.map(([u, v]): Nodo => [...e(u, v), 1]));
  l.pinta(nombre, color, c([[-0.3, -0.25], [7.2, -0.25], [7.2, 0.25], [-0.3, 0.25]]), ...[[-0.9, 0], [-1.9, -0.75], [-1.9, 0.75]].map(([u, v]) => punto(...e(u, v), 0.85)),
    c([[5.4, 0.2], [7.1, 0.2], [7.1, 1.9], [6.7, 1.9], [6.7, 1.3], [6.2, 1.3], [6.2, 1.9], [5.8, 1.9], [5.8, 1.3], [5.4, 1.3]]));
  l.pinta(`${nombre}, ojo`, sombra, ...[[-0.9, 0], [-1.9, -0.75], [-1.9, 0.75]].map(([u, v]) => punto(...e(u, v), 0.36)));
};

export default santo({
  id: 'san-pedro', nombre: 'San Pedro', orden: 9, sale: 'Parroquia de San Pedro', fondo: 0,
  dibujo: (l) => {
    vestido(l, { forma: 'capa', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.carmin, mantoSombra: P.carminOscuro, cara: 'cana', manos: [null, [3.3, -4.6, -100]] });
    tiara(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.6);
    // las llaves, cruzadas en la mano: una de oro y otra de plata
    llave(l, 'Llave de plata', P.plata, P.plataOscura, -4.3, -1.7, -76);
    llave(l, 'Llave de oro', P.oro, P.oroOscuro, -2.5, -1.7, -104);
    mano(l, -3.7, -3.4, -20, 1.05, 'Mano con las llaves');
  },
});
