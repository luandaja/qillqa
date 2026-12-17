// San Blas, de su barrio: bendice con el índice y el medio de la mano derecha (Andina 2019). Las fuentes leídas no describen su
// vestido; va de obispo, como lo pinta la tradición del santo, con mitra, capa y báculo. Ver docs/v2/santos-y-danzas.md.
import { baculo, cur, rot } from './_atributos';
import { P, CUERPO, aureola, mano, punto, santo, vestido, type Lienzo } from './_corpus';

const mitra = (l: Lienzo, x: number, y: number) => {
  const e = rot(x, y, 0);
  l.pinta('Mitra', P.blanco, cur(e, [[-2.1, 0, 1], [2.1, 0, 1], [2.3, -3.2], [1.2, -5.2], [0, -6.6, 1], [-1.2, -5.2], [-2.3, -3.2]]));
  l.pinta('Mitra, galones', P.oro, cur(e, [[-2.15, -0.1, 1], [2.15, -0.1, 1], [2.2, -1, 1], [-2.2, -1, 1]]), cur(e, [[-0.45, -1, 1], [0.45, -1, 1], [0.45, -6.1, 1], [0, -6.5, 1], [-0.45, -6.1, 1]]));
  l.pinta('Piedras', P.verde, punto(...e(0, -3.4), 0.34), punto(...e(-1.3, -0.55), 0.22), punto(...e(1.3, -0.55), 0.22));
};
/** La mano que bendice: dos dedos arriba, los otros recogidos. */
const bendice = (l: Lienzo, x: number, y: number) => {
  const e = rot(x, y, 0);
  l.pinta('Mano que bendice', P.carne, cur(e, [[-0.7, 0.9], [-0.75, -0.2], [-0.55, -1.9], [-0.2, -2], [-0.05, -0.6], [0.1, -2.1], [0.45, -2], [0.45, -0.3], [0.75, 0.1], [0.6, 0.9]]));
  l.raya('Mano que bendice, dedos', P.carneSombra, 0.12, `M${e(-0.05, -0.55).join(' ')}L${e(-0.05, 0.2).join(' ')}`);
};

export default santo({
  id: 'san-blas', nombre: 'San Blas', orden: 8, sale: 'Parroquia de San Blas', fondo: 3,
  dibujo: (l) => {
    vestido(l, { forma: 'capa', tunica: P.blanco, tunicaSombra: P.blancoSombra, manto: P.verde, mantoSombra: P.verdeOscuro, cara: 'barba', manos: [null, null] });
    mitra(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 2.4);
    baculo(l, 4.2, 5.4, -19.4);
    mano(l, 4, -4.6, -170, 1.05, 'Mano con el báculo');
    // el brazo derecho sube y la mano bendice a la altura del hombro
    l.pinta('Manga', P.verde, cur(rot(0, 0, 0), [[-3.4, -9.4], [-5, -9.8], [-6.1, -8.6], [-5.6, -7.2], [-4.2, -7.6]]));
    l.pinta('Manga, puño', P.blanco, cur(rot(0, 0, 0), [[-5.2, -9.9], [-6.3, -10.2], [-6.5, -8.9], [-5.9, -8.7]]));
    bendice(l, -5.9, -10.6);
  },
});
