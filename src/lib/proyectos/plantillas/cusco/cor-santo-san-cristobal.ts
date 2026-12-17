// San Cristóbal, de su parroquia en Qolqanpata: el gigante que cruza el río con el Niño al hombro izquierdo y un bastón de
// varayoq que remata en palmera en la derecha. Su anda va forrada de tul celeste, como un río, con peces de hilo de oro y espejos
// (Del Castillo y García 2019; Andina 2019; Bernales 1981). Es la imagen más pesada del Corpus.
import { hoja, nino, vara } from './_atributos';
import { P, aureola, CUERPO, gota, mano, pincelada, santo, vestido, type Pt } from './_corpus';

export default santo({
  id: 'san-cristobal', nombre: 'San Cristóbal', orden: 3, sale: 'Parroquia de San Cristóbal', fondo: 2,
  anda: { rio: true },
  dibujo: (l) => {
    // la palmera: el bastón sube por la derecha de la imagen y abre sus hojas arriba
    const X = -6.6, Y = -18.6;
    for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + (i / 8) * Math.PI * 0.9 + (i > 4 ? 0.25 : 0), r = 6.4 - Math.abs(i - 4) * 0.45, p = (q: number): Pt => [X + Math.cos(a) * q, Y + Math.sin(a) * q * 0.75 + (q > 3 ? (q - 3) ** 2 * 0.2 : 0)]; l.pinta('Palmera', P.verde, hoja(p(0.5), p(r), 0.75, i < 4 ? -0.4 : 0.4, 0.45)); l.raya('Palmera, nervio', '#8fbf73', 0.18, `M${p(0.8).join(' ')}L${p(r - 1.2).join(' ')}`); }
    l.pinta('Palmera, cogollo', P.oro, gota([X, Y + 0.8], [X, Y - 1.2], 1.2));
    l.pinta('Bastón', P.pardo, vara(-3.9, 5.4, X, Y + 0.4, 0.75));
    for (const t of [0.35, 0.62]) l.pinta('Bastón, anillos', P.plata, vara(-3.9 + (X + 3.9) * t, 5.4 + (Y - 5) * t - 0.3, -3.9 + (X + 3.9) * t, 5.4 + (Y - 5) * t + 0.3, 1.05));
    aureola(l, CUERPO.cabeza[0], CUERPO.cabeza[1] - 0.6, 3.6);
    vestido(l, { forma: 'santo', tunica: P.verde, tunicaSombra: P.verdeOscuro, manto: P.bermellon, mantoSombra: '#a8331d', forro: P.oro, brocado: 'flor', brocadoTunica: 'punto', cara: 'barba', manos: [null, [3.6, -6.4, -150]] });
    mano(l, -4.5, -4.2, -20, 1.1, 'Mano con el bastón');
    // el Niño, sentado sobre el hombro izquierdo, bendiciendo
    nino(l, 4.6, -16.7, 'hombro', 0.95, P.celeste, 'aureola');
  },
});
