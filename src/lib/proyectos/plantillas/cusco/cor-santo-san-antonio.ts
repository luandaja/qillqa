// San Antonio Abad, de la parroquia de San Cristóbal: abre la procesión. Báculo de plata, libro y el cerdito a sus pies
// (Congreso, muestra del Corpus; Andina 2019). Hábito de ermitaño, barba cana.
import { baculo, cur, libro, rot } from './_atributos';
import { P, aureola, CUERPO, gota, mano, punto, santo, vestido, type Lienzo } from './_corpus';

/** Cerdito de pie, de perfil, como los que se tallan para el anda. */
const cerdito = (l: Lienzo, x: number, y: number, s: 1 | -1) => {
  const e = rot(x, y, 0, 1), m = (u: number, v: number) => e(s * u, v);
  l.pinta('Cerdito', P.rosa, cur(m, [[-2.6, -1.5], [-1, -2.3], [1.4, -2.2], [2.6, -1.7], [3.25, -1.55, 1], [3.3, -0.75, 1], [2.6, -0.5], [2.2, 0, 1], [1.7, 0, 1], [1.5, -0.5], [-1.3, -0.5], [-1.5, 0, 1], [-2, 0, 1], [-2.2, -0.6], [-2.8, -1]]));
  l.pinta('Cerdito, sombra', '#c86a80', cur(m, [[-1.5, -0.55], [1.5, -0.55], [1.2, -1.1], [-1.2, -1.1]]), cur(m, [[2.1, -2.2], [2.6, -2.9, 1], [2.7, -1.9]]));
  l.pinta('Cerdito, ojo', P.rasgo, punto(...m(2.5, -1.75), 0.17), punto(...m(3.05, -1.15), 0.1));
  l.raya('Cerdito, cola', '#c86a80', 0.2, `M${m(-2.7, -1.4).join(' ')}c${-s * 0.5} -0.2 ${-s * 0.6} -0.8 ${-s * 0.2} -0.9c${s * 0.3} 0 ${s * 0.2} 0.5 ${-s * 0.15} 0.5`);
};

export default santo({
  id: 'san-antonio-abad', nombre: 'San Antonio Abad', orden: 1, sale: 'Parroquia de San Cristóbal', fondo: 0,
  dibujo: (l) => {
    aureola(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 0.6, 3.7);
    vestido(l, { forma: 'santo', tunica: P.pardo, tunicaSombra: P.pardoOscuro, manto: P.negro, mantoSombra: '#000000', forro: P.pardo, brocado: 'rama', cara: 'cana', manos: [null, null] });
    // capucha caída sobre los hombros
    l.pinta('Capucha', P.negro, cur(rot(0, -11.8, 0), [[-3.6, -0.2], [0, 0.9], [3.6, -0.2], [2.4, 1.8], [0, 2.4], [-2.4, 1.8]]));
    baculo(l, -3.7, 5.4, -20.2);
    mano(l, -3.5, -4.8, -10, 1.05, 'Mano con el báculo');
    libro(l, 3.6, -4.8, -12, 1.05);
    mano(l, 3.4, -4, -170, 1, 'Mano con el libro');
    l.pinta('Tau', P.celeste, gota([2.9, -9], [2.9, -10.2], 0.6));
  },
  delante: (l) => cerdito(l, 5.6, 5.5, -1),
});
