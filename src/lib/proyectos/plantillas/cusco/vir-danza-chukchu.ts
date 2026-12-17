// Chukchu: la terciana, la malaria; los peones de las comunidades altas que bajaban a las haciendas de la selva y volvían
// enfermos de fiebres (Kawsay Ukhunchay, OSU). Máscara de yeso o papel, blanca o amarilla, pálida; sombrero, saco, camisa y
// pantalón blancos (Andina 2015). Pálido y abrigado, pero sin burla del enfermo: la cara es la de la máscara.
import { H, curva, danza, par, punto, rostro, sim, sombrero, traje } from './_paucartambo';

export default danza({
  id: 'chukchu', nombre: 'Chukchu', orden: 10, que: 'Los de la terciana', fondo: 1,
  dibujo: (l) => {
    traje(l, { ropa: H.blanco, sombra: '#d4cab4', oro: '#c4b89c', cuello: H.blanco, pecho: (l) => {
      l.pinta('Solapas', '#e6dcc6', par((s) => curva(sim([[0.6, 3.4], [4.6, 1.8], [6.8, 3.4], [3.6, 12.6, 1], [1.6, 12.6, 1]], s))));
      l.raya('Solapas, filo', '#bcb096', 0.25, par((s) => curva(sim([[0.6, 3.4], [4.6, 1.8], [6.8, 3.4], [3.6, 12.6]], s), true)));
      l.pinta('Botones', '#bcb096', ...[8.4, 10.8].map((y) => punto(-0.9, y, 0.42)));
      // el pañuelo de abrigo, anudado al cuello
      l.pinta('Pañuelo', H.celeste, curva([[-3.2, 2], [0, 3.2], [3.2, 2], [2.4, 3.6], [0, 4.4], [-2.4, 3.6]]), curva([[-0.6, 3.8], [0.8, 3.8], [1.6, 7.4, 1], [-0.4, 7.4, 1]]));
    } });
    rostro(l, { tecnica: 'pasta', piel: '#eedc92', sombra: '#cdb76a', ojos: { iris: '#6d6150', forma: 'caidos' }, cejas: { color: '#8a7d5a' }, nariz: 'larga', boca: 'pena', filo: '#b9a35e', y0: -10.4, y1: 2.6 });
    sombrero(l, { y: -9.4, ala: 11.4, copa: 5.4, alto: 5.2, color: H.blanco, sombra: '#cfc4ac', cinta: '#cfc4ac', hundida: true });
  },
});
