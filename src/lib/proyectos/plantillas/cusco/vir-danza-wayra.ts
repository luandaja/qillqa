// Wayra o Siqlla, los «doctorcitos»: la burla de los abogados y las autoridades que administran in-justicia (PUCP 2011); wayra es
// viento, puro aire y puro hablar (El Búho 2025). Máscara de nariz grande; sombrero de copa negro, levita, guantes blancos, la
// tarjeta en la solapa y el librote de los códigos en la mano (PUCP 2011; Andina 2015).
import { H, curva, danza, n, par, punto, puno, rostro, sim, sombrero, traje, type Lienzo } from './_paucartambo';

/** El librote abierto, de canto grueso y letras que no se leen. */
const libro = (l: Lienzo, x: number, y: number) => {
  l.pinta('Libro, tapas', H.granate, curva([[x - 7.6, y - 3.4], [x, y - 2.4], [x + 7.6, y - 3.4], [x + 7.8, y + 3.6, 1], [x, y + 4.6], [x - 7.8, y + 3.6, 1]]));
  l.pinta('Libro, hojas', H.blanco, curva([[x - 7, y - 3.8], [x - 3.4, y - 4], [x, y - 2.9], [x + 3.4, y - 4], [x + 7, y - 3.8], [x + 7.2, y + 3, 1], [x + 3.4, y + 2.8], [x, y + 3.9], [x - 3.4, y + 2.8], [x - 7.2, y + 3, 1]]));
  l.raya('Libro, renglones', '#9b9384', 0.2, ...[-2.4, -1.4, -0.4, 0.6, 1.6].flatMap((d) => [`M${n(x - 6.4)} ${n(y + d - 0.2)}Q${n(x - 3.4)} ${n(y + d - 0.6)} ${n(x - 0.8)} ${n(y + d + 0.5)}`, `M${n(x + 0.8)} ${n(y + d + 0.5)}Q${n(x + 3.4)} ${n(y + d - 0.6)} ${n(x + 6.4)} ${n(y + d - 0.2)}`]));
  l.raya('Libro, lomo', '#9b9384', 0.25, `M${n(x)} ${n(y - 2.9)}V${n(y + 3.9)}`);
};

export default danza({
  id: 'wayra', nombre: 'Wayra', orden: 12, que: 'Los doctorcitos', fondo: 3,
  dibujo: (l) => {
    traje(l, { ropa: H.negro, sombra: '#000000', oro: '#3b3539', cuello: H.blanco, pecho: (l) => {
      // levita con solapas, camisa, corbatín y la tarjeta prendida
      l.pinta('Camisa', H.blanco, curva([[-3.4, 2.4], [0, 1.8], [3.4, 2.4], [1.8, 12.6, 1], [-1.8, 12.6, 1]]));
      l.pinta('Solapas', '#2f2a2d', par((s) => curva(sim([[0.8, 4.4], [4.6, 2], [7.2, 3.6], [3.4, 12.6, 1], [1.8, 12.6, 1]], s))));
      l.pinta('Corbatín', H.negro, curva([[-2, 2.6], [0, 3.4], [2, 2.6], [2, 4.6], [0, 3.8], [-2, 4.6]]));
      l.pinta('Tarjeta', H.blanco, 'M-7.6 2.4L-4.4 1.9L-4.1 3.9L-7.3 4.4Z');
      l.raya('Tarjeta, letras', '#9b9384', 0.18, 'M-6.9 2.9L-4.8 2.6M-6.8 3.6L-5.4 3.4');
    } });
    rostro(l, { tecnica: 'pasta', piel: '#f0b29a', sombra: '#cf8a74', ojos: { iris: '#3d5f8a' }, cejas: { color: H.negro, forma: 'gruesa' }, nariz: 'enorme', boca: 'chica', chapas: '#d95d63', bigote: { color: H.negro, forma: 'fino' }, filo: '#a96650', y0: -10.4, y1: 2.6 });
    sombrero(l, { y: -9.6, ala: 8.6, copa: 5.4, alto: 9.4, color: H.negro, sombra: '#3b3539', cinta: '#3b3539' });
    l.raya('Sombrero, brillo', '#55505a', 0.3, 'M-3.6 -18.2V-11.8');
    // el librote, sostenido con guantes blancos
    libro(l, 0.4, 8.2);
    puno(l, -7.4, 8.6, H.blanco, 'Guantes'); puno(l, 8.2, 8.6, H.blanco, 'Guantes');
  },
});
