// San Jerónimo, «el Doctor», de su distrito: de rojo como un cardenal, con la pluma de oro en la derecha y la capilla de plata
// sobre el libro en la izquierda (Millones 2000; Congreso). El león a sus pies lo cuenta Andina. La talla, de Luis Ramírez (1698).
import { capilla, cur, libro, pluma, rot } from './_atributos';
import { P, aureola, CUERPO, gota, mano, pincelada, punto, santo, vestido, type Lienzo } from './_corpus';

/** León echado, de frente, con melena de mechones. */
const leon = (l: Lienzo, x: number, y: number) => {
  const e = rot(x, y, 0, 1);
  l.pinta('León', P.ocre, cur(e, [[-3.3, 0, 1], [3.6, 0, 1], [3.4, -1.6], [1.8, -2.4], [-1.4, -2.3], [-3, -1.5]]));
  l.pinta('León, melena', '#8a5620', ...Array.from({ length: 11 }, (_, i) => { const a = -Math.PI * 0.95 + (i / 10) * Math.PI * 1.9; return gota(e(-2.2 + Math.cos(a) * 0.4, -2.6 + Math.sin(a) * 0.4), e(-2.2 + Math.cos(a) * 2.2, -2.6 + Math.sin(a) * 2.1), 0.9); }));
  l.pinta('León, cara', P.ocre, cur(e, [[-3.4, -2.8], [-2.2, -3.9], [-1, -2.8], [-1.4, -1.3], [-2.2, -0.9], [-3, -1.3]]));
  l.pinta('León, rasgos', P.rasgo, punto(...e(-2.65, -2.85), 0.17), punto(...e(-1.75, -2.85), 0.17), cur(e, [[-2.5, -1.85], [-1.9, -1.85], [-2.2, -1.5]]));
  l.raya('León, cola', '#8a5620', 0.35, `M${e(3.4, -0.8).join(' ')}c1 -0.4 1.2 -1.6 0.6 -2.6`);
  l.pinta('León, patas', '#e0a84f', cur(e, [[-3.4, 0.1, 1], [-1.4, 0.1, 1], [-1.6, -0.7], [-3.1, -0.7]]));
};

export default santo({
  id: 'san-jeronimo', nombre: 'San Jerónimo', orden: 2, sale: 'Parroquia de San Jerónimo', fondo: 1,
  dibujo: (l) => {
    aureola(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 0.6, 3.7);
    vestido(l, { forma: 'capa', tunica: P.bermellon, tunicaSombra: '#a8331d', manto: P.carmin, mantoSombra: P.carminOscuro, cara: 'cana', manos: [null, null] });
    // muceta corta sobre los hombros
    l.pinta('Muceta', P.carmin, cur(rot(0, -11.4, 0), [[-4.2, -0.4], [0, -1], [4.2, -0.4], [3.4, 2.2], [0, 3], [-3.4, 2.2]]));
    l.raya('Galones de oro', P.oro, 0.5, cur(rot(0, -11.4, 0), [[-3.4, 2.2], [0, 3], [3.4, 2.2]]).replace(/Z$/, ''));
    pluma(l, [-3.6, -3.8], [-5.4, -10.4]);
    mano(l, -3.5, -4.4, -60, 1.05, 'Mano con la pluma');
    libro(l, 3.7, -5.4, 0, 0.95);
    capilla(l, 3.4, -6.4, 0.85);
    mano(l, 3.6, -3.9, -160, 1, 'Mano con la capilla');
  },
  delante: (l) => leon(l, -5.2, 5.5),
});
