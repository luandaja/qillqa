// Santiago Apóstol, de su distrito: la única imagen a caballo. Caballo blanco con arreos azul y oro; el santo de pelo largo,
// bigote negro y barbita, chaleco bordado, pantalón de felpa roja, manto de seda blanca y la espada en alto (Millones 2000,
// citando a un viajero; Andina 2019). Las tallas lo ponen sobre un soldado caído: aquí no va. Ver docs/v2/santos-y-danzas.md.
import { cur, rot, vara } from './_atributos';
import { P, cara, curva, gota, mano, n, pincelada, punto, santo, type Nodo } from './_corpus';

const BLANCO = '#f7f3ea', SOMBRA = '#d8d1c4', AZUL = '#2a55a8';

export default santo({
  id: 'santiago', nombre: 'Santiago Apóstol', orden: 7, sale: 'Parroquia de Santiago', fondo: 2, pie: { esquina: 'arriba-derecha' },
  anda: { ancho: 11.6 },
  dibujo: (l) => {
    const C = (pts: readonly Nodo[]) => curva(pts);
    // patas de atrás (las del lado lejano, en sombra)
    l.pinta('Caballo, sombra', SOMBRA, pincelada([[3, 0, 1.9], [3.4, 2.6, 1.1], [3.2, 5.2, 0.9]]), pincelada([[-6.6, 0, 1.8], [-6.8, 2.8, 1], [-6.6, 5.2, 0.85]]));
    // la cola y el manto que vuela detrás
    l.pinta('Caballo, crin', SOMBRA, pincelada([[8.2, -3.4, 0.8], [10, -2, 1.5], [10.2, 0.8, 1.3], [9.4, 3.2, 0.3]]));
    l.pinta('Manto', BLANCO, C([[1.2, -12.6], [3.6, -12], [7.8, -9.4], [10.6, -6.4, 1], [8.4, -6.6], [9.4, -4.4, 1], [6, -5.4], [2.6, -6.6]]));
    l.pinta('Manto, pliegues', SOMBRA, gota([8.6, -6.4], [3.6, -10.6], 0.8, 0.3));
    // el caballo, de perfil, con la mano levantada
    l.pinta('Caballo', BLANCO, C([[-14.4, -7.2], [-13.9, -5.4], [-12, -4.8], [-10.4, -3.2], [-9.2, -0.8], [-6.5, 0.8], [-1, 1], [3.5, 0.8], [6.8, 0], [8.2, -2], [8.4, -3.8], [6.5, -5.2], [2, -5.2], [-4, -5.6], [-6.4, -6.6], [-9.2, -9.4], [-10.8, -11], [-11.5, -12.2, 1], [-11.7, -10.8], [-12.6, -9.9], [-13.8, -8.6]]),
      pincelada([[-8.2, 0, 1.9], [-10.4, 1.8, 1.3], [-9.4, 3.4, 1]]), pincelada([[5.2, 0, 2.2], [6.4, 2.6, 1.2], [5.8, 5.2, 0.95]]));
    l.pinta('Caballo, sombra', SOMBRA, gota([6.2, -0.4], [-4, 0.4], 1.6, -0.3), gota([-11.6, -5.4], [-9.6, -8.6], 1.3, 0.2));
    l.pinta('Cascos', P.negro, ...([[-9.2, 3.9, -40], [5.7, 5.5, 0], [3.2, 5.5, 0], [-6.6, 5.5, 0]] as const).map(([x, y, g]) => cur(rot(x, y, g), [[-0.6, -0.5, 1], [0.6, -0.5, 1], [0.75, 0.25, 1], [-0.75, 0.25, 1]])));
    l.raya('Caballo, crin', SOMBRA, 0.45, ...[0, 1, 2, 3, 4].map((i) => `M${n(-10.6 + i * 1)} ${n(-10.6 + i * 1.05)}q${n(0.9)} ${n(0.2)} ${n(1.2)} ${n(1.6)}`));
    l.pinta('Caballo, rasgos', P.rasgo, punto(-12.5, -8.7, 0.3), punto(-14, -6.6, 0.18));
    // arreos azul y oro: cabezada, pretal, gualdrapa con fleco
    l.raya('Arreos', AZUL, 0.5, `M-13.6 -7.8L-11.4 -10.2M-14 -6L-11.6 -6.4L-11.2 -9.6`, `M-9.8 -3.4Q-7.6 -1.4 -5.6 -4.2`);
    l.pinta('Arreos', AZUL, C([[-3.6, -5.8, 1], [4.6, -5.6, 1], [4.8, -0.9, 1], [-3.2, -1, 1]]));
    l.pinta('Arreos, oro', P.oro, ...Array.from({ length: 9 }, (_, i) => gota([-2.9 + i * 0.95, -1.1], [-2.9 + i * 0.95, 0.4], 0.42)), C([[-3.6, -5.8, 1], [4.6, -5.6, 1], [4.6, -5, 1], [-3.6, -5.2, 1]]), punto(-11.4, -9.6, 0.4), punto(-7.6, -2.8, 0.45));
    l.raya('Riendas', P.oro, 0.28, `M-13.8 -6.4Q-9 -8 -3.6 -8.6`);
    // el santo: la pierna de felpa roja con su bota, el chaleco bordado, el pelo hasta la cintura
    l.pinta('Pantalón', P.carmin, pincelada([[0.6, -5.6, 2.6], [-0.6, -3.2, 2], [-1, -0.6, 1.6]]));
    l.pinta('Bota', P.negro, C([[-1.9, -1.2], [-0.2, -1.2], [-0.2, 1.5], [-2.4, 1.6, 1], [-2.5, 0.9, 1]]));
    l.pinta('Pelo', P.negro, C([[-1.4, -16.4], [1.8, -16.6], [2.6, -13], [2.4, -9], [1.6, -7.6], [-0.6, -9], [-1.6, -12.6]]));
    l.pinta('Chaleco', P.carmin, C([[-2, -11.6], [0, -12.3], [2.2, -11.6], [2.4, -7.6], [1.6, -5.4], [-1.6, -5.4], [-2.2, -7.6]]));
    l.raya('Chaleco, bordado', P.oro, 0.32, curva([[-2, -11.4], [-1.2, -8], [-1.4, -5.6]], true), curva([[0, -12.1], [0.1, -5.6]], true));
    l.pinta('Chaleco, botones', P.oroClaro, ...[-10.8, -9.4, -8, -6.6].map((y) => punto(0.7, y, 0.28)));
    // el brazo que lleva las riendas y el que levanta la espada
    l.pinta('Mangas', BLANCO, pincelada([[-1.6, -10.6, 1.4], [-3, -9.4, 1.1], [-3.6, -8.6, 0.9]]), pincelada([[-1.2, -11.2, 1.4], [-2.8, -13.6, 1.1], [-3.4, -15.8, 0.95]]));
    mano(l, -4, -8.5, 180, 0.95, 'Manos');
    l.pinta('Espada', P.plataClara, vara(-3.6, -16.6, -8, -21.4, 0.55), C([[-8.15, -21.55, 1], [-8.5, -22.2, 1], [-7.75, -21.25, 1]]));
    l.raya('Espada, filo', P.plataOscura, 0.15, `M-4.2 -17.4L-7.6 -21.1`);
    mano(l, -3.4, -16.2, -50, 0.95, 'Mano con la espada');
    l.pinta('Espada, guarnición', P.oro, vara(-2.6, -17.8, -4.6, -15.6, 0.45), punto(-3.2, -15.9, 0.35));
    cara(l, 0.2, -14.2, 'barba', 1.05, P.negro);
  },
});
