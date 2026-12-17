// Waka Waka: sátira colonial de la corrida de toros española, con un toro y sus toreros (Andina 2015 y 2019). El que hace de toro
// va de blanco, con máscara de malla negra y la enjalma a la espalda, y lleva en las manos la figura de un toro de lidia.
import { H, curva, danza, gota, par, punto, puno, rostro, sim, traje, type Lienzo } from './_paucartambo';

const TORO = '#221d1f', TORO_LUZ = '#4a4246';
/** La figura del toro, de perfil, mirando a la izquierda: cuerpo, cabeza gacha, cuernos, rabo y la divisa de cintas. */
const toro = (l: Lienzo, x: number, y: number) => {
  const P = (pts: readonly (readonly [number, number, 1?])[]) => pts.map(([a, b, q]) => (q ? [x + a, y + b, 1] : [x + a, y + b]) as [number, number] | [number, number, 1]);
  l.pinta('Toro', TORO, curva(P([[-6.4, -1.6], [-4.2, -3.4], [0.4, -3.6], [4.2, -3.2], [6.2, -1.8], [6.2, 0.8], [5.4, 1.8], [5.6, 4.6, 1], [4.6, 4.6, 1], [4.2, 2.2], [-2.4, 2.2], [-2.8, 4.6, 1], [-3.8, 4.6, 1], [-4, 1.6], [-5, 1.4], [-7.6, 0.6], [-8.2, -0.6]])));
  l.pinta('Toro, luz', TORO_LUZ, curva(P([[-3.6, -2.8], [0.4, -3.2], [4, -2.8], [0.4, -2.2]])));
  l.pinta('Toro, cuernos', H.crema, curva(P([[-6.2, -1.8], [-7.4, -4.2], [-6, -5.6], [-6.6, -4], [-5.4, -2.2]])));
  l.pinta('Toro, rabo', TORO, gota([x + 6.1, y - 1.2], [x + 7.4, y + 3.6], 0.45, -0.4));
  l.pinta('Toro, divisa', H.rojo, gota([x - 2.6, y - 3.4], [x - 1.4, y - 6], 0.7, 0.3), gota([x - 2.2, y - 3.4], [x - 0.2, y - 5.4], 0.6, -0.2));
  l.pinta('Toro, divisa verde', H.verde, gota([x - 2.4, y - 3.4], [x - 3.4, y - 5.8], 0.6, -0.2));
  l.pinta('Toro, ojo', H.blanco, punto(x - 6.4, y - 0.8, 0.28));
};

export default danza({
  id: 'waka-waka', nombre: 'Waka Waka', orden: 11, que: 'Sátira de la corrida', fondo: 2,
  dibujo: (l) => {
    // el pañuelo blanco que cubre la cabeza y cae a la nuca
    l.pinta('Pañuelo', H.blanco, curva([[-6.8, -4], [-6.4, -10.6], [0, -13], [6.4, -10.6], [6.8, -4], [7.4, 2.6], [4.4, 1.6], [0, -1], [-4.4, 1.6], [-7.4, 2.6]]));
    l.raya('Pañuelo, pliegue', '#d6cdb9', 0.3, par((s) => curva(sim([[5.6, -9], [6.4, -3], [6.4, 1.6]], s), true)));
    traje(l, { ropa: H.blanco, sombra: '#d6cdb9', oro: H.rojo, cuello: H.blanco, pecho: (l) => {
      l.raya('Camisa, bordado', H.rojo, 0.35, par((s) => curva(sim([[1.6, 2.6], [2.2, 6.6], [1.8, 12.6]], s), true)));
    } });
    rostro(l, { tecnica: 'malla', piel: '#2b2729', sombra: '#4b4448', ojos: { iris: '#5a4a3a' }, cejas: { color: '#0d0b0c', forma: 'gruesa' }, nariz: 'larga', boca: 'cerrada', filo: '#6d6670', y0: -10.8, y1: 2.4 });
    // el toro, cargado a la altura del pecho
    toro(l, 0.6, 8.6);
    puno(l, -5.8, 9.6); puno(l, 6.4, 9.6);
  },
});
