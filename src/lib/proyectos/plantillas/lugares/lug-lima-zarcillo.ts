// Lima, fauna: el zarcillo (Larosterna inca), gaviotín de los acantilados y muelles de Miraflores. Pintado como las aves de los paños de
// Santo Domingo: pájaro de cobalto sobre campo amarillo con roleos. Bigote blanco que nace en el pico, pasa bajo el ojo y cae en curva, pico y patas rojas, carúncula amarilla
// en la comisura y filo blanco en el ala, contados en fotos tomadas en Lima.
import { bg, type Template } from '../../../botones/templates/kit';
import { bola, brocha, cortes, letras, llena, losetas, pano, perfil, roleo, una, VIDRIO as V, type Masa } from './_azulejo';
import { pie } from './_pie';
import type { Nodo } from './_dibujo';

const PIZARRA = '#6d82ae', SOMBRA = '#43588f';
const CUERPO: Nodo[] = [[-12.8, -13.4], [-12.2, -16.4], [-8.8, -19], [-4.6, -18], [-2.2, -14.6], [-0.4, -10.4], [3.6, -7.2], [8.6, -3.4], [12.6, 0.6], [13.6, 4.4, 1], [12, 5.4], [8, 6.4], [3, 8], [-3, 7.6], [-8, 4.2], [-10.8, -1], [-10.9, -6], [-11.6, -10.2, 1]];
const ALA: Nodo[] = [[-4.6, -5.6], [-1.2, -8], [4, -6.8], [9.4, -3.6], [14, 0.4], [18.6, 7, 1], [13.6, 6.5], [8.6, 6], [2.6, 5], [-3, 2.8], [-5.6, -1.2]];
const COLA: Nodo[] = [[11, 2, 1], [16.5, 4.8], [23, 9.8, 1], [18.9, 9.3, 1], [20.4, 13, 1], [14.4, 9.8], [8.4, 6.6, 1]];
const BIGOTE: Nodo[] = [[-13.2, -13.9, 1], [-9.6, -13.3], [-6.8, -11.8], [-5.7, -9.2], [-6.3, -6.4], [-8.2, -4.4, 1], [-7.2, -6.8], [-6.9, -9], [-7.8, -10.9], [-9.8, -12], [-13.2, -12.5, 1]];
const PICO: Nodo[] = [[-12.4, -15.6, 1], [-16, -15.2], [-19.6, -13.6], [-22.4, -11, 1], [-17.4, -11.5], [-12.2, -12, 1]];
const ROCA: Nodo[] = [[-28, 18, 1], [-28, 13, 1], [-21, 12.4], [-17, 10.6], [-11, 11.4], [-5, 10.4], [3, 10.8], [7.4, 12], [9, 14], [12.4, 15.2], [14, 18, 1]];
const pata = (x: number): Masa[] => [brocha([[x + 0.2, 6], [x + 0.5, 8.6], [x + 0.2, 10.8]], 1.7, 0.95), llena([[x + 1.3, 10], [x - 0.6, 9.8], [x - 5.2, 10.9, 1], [x - 4, 11.8], [x - 4.4, 13.1, 1], [x - 2, 12.5], [x - 0.6, 13.6, 1], [x + 1.4, 11.8]], 3)];
const ola = (x: number, y: number): Masa => brocha([[x - 3.4, y + 1.1], [x - 1.4, y - 0.7], [x + 0.8, y - 0.9], [x + 1.6, y + 0.4], [x + 0.6, y + 0.9]], 0.7, 0.4, 4);

export default { order: 1, id: 'lug-lima-zarcillo', name: 'Lima, el zarcillo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pano([...una(losetas(cortes(-28, 8, 7), [-28, -20, -12, -4, 4, 12, 16.4], V.amarillo), -28, -28, 16, 16, V.amarillo), ...losetas([-28, -14.4, -7.2, 0, 7.2, 14.4, 28], [16.4, 23.6], (i) => i > 0 && i < 5 ? V.blanco : V.cobalto), ...losetas(cortes(-31, 7.4, 9), [23.6, 28], V.cobalto)], 11);
    const R = [roleo(13, -14.4, 0.98, 14)], corrido = [0.22, 0.16] as const, campo = { solo: (l: { y: number }) => l.y < 16 };
    p.pinta('Roleo, tallo', V.verde, R.flatMap((q) => q.tallo)).pinta('Roleo, hojas', V.cobalto, R.flatMap((q) => q.hojas)).pinta('Roleo, venas', V.celeste, R.flatMap((q) => q.vena)).pinta('Roleo, flor', V.ocre, R.flatMap((q) => q.flor))
      .pinta('Mar', V.celeste, [llena([[4, 16.4, 1], [4, 11.2, 1], [12, 10.6], [20, 11.4], [28, 10.8, 1], [28, 16.4, 1]])]).pinta('Olas', V.cobalto, [ola(12.6, 13), ola(24.6, 13.2), ola(19, 15.4)])
      // el campo se pinta alrededor del pájaro: queda un filo de blanco
      .pinta('Reserva', V.blanco, [perfil(CUERPO, 2), perfil(PICO, 1.8), perfil(COLA, 1.9), perfil(ALA, 1.9)])
      .pinta('Roca', V.verde, [llena(ROCA)], { hornada: true, ...campo }).pinta('Roca, luz', V.agua, [brocha([[-27, 14.4], [-20.4, 13.8], [-16, 12], [-12, 12.6]], 1.1, 0.3), brocha([[-15, 15.2], [-9, 14.4], [0, 14.9], [6, 15.4]], 0.9, 0.3)])
      .pinta('Cola', V.cobalto, [llena(COLA)], { corrido }).pinta('Patas', V.hierro, [...pata(-3), ...pata(4)])
      .pinta('Cuerpo', PIZARRA, [llena(CUERPO, 6)], { corrido }).pinta('Cuerpo, segunda aguada', SOMBRA, [llena([[-12.6, -14.4], [-12.2, -16.4], [-8.8, -19], [-4.6, -18], [-2.4, -14.8], [-5, -14.2], [-8.6, -15.2]]), llena([[-7.6, 4.4], [-3, 4.6], [3, 6], [10, 6.2], [3, 8], [-3, 7.6]])])
      .pinta('Contorno del cuerpo', V.manganeso, [perfil(COLA, 0.5), brocha([[14.6, 7.4], [18.9, 9.3]], 0.4, 0.4), perfil(CUERPO, 0.62, 6)])
      .pinta('Ala', SOMBRA, [llena(ALA, 5)], { corrido }).pinta('Ala, luz', PIZARRA, [brocha([[-4.6, -2], [-3, -6], [1.6, -6.6], [6, -4.4]], 1.5, 0.3), brocha([[-1.6, 0.4], [3, -2.4], [8.6, -0.8], [13, 1.6]], 1.2, 0.2), brocha([[3, 3], [8, 2.7], [13, 4]], 0.9, 0.2)])
      .pinta('Filo blanco y bigote', V.blanco, [brocha([[2.4, 4.2], [8.6, 5.3], [13.6, 5.8], [17.4, 6.3]], 1.05, 0.4), llena(BIGOTE, 5)])
      .pinta('Pico', V.hierro, [llena(PICO)], { corrido }).pinta('Comisura', V.amarillo, [llena([[-12.8, -12.3, 1], [-10, -11.9], [-8.3, -10.7, 1], [-10.2, -10.1], [-12.2, -10.8]], 3)])
      .pinta('Contorno', V.manganeso, [perfil(ALA, 0.6, 5), perfil(PICO, 0.5), brocha([[-12.4, -13.7], [-16.6, -13.2], [-20.4, -11.8]], 0.36), brocha(ROCA.slice(1, 10), 0.55, 1),
        ...[[[-1, -5.4], [-0.4, -2.6], [1.6, -0.6]], [[3, -4.4], [3.2, -2], [5, 0]], [[6.8, -2], [7.2, 0], [8.6, 1.6]], [[1.6, -0.6], [8, 1.5], [15.6, 4.6]], [[-2, 0.6], [4.6, 2.8], [10.4, 3.9]]].map((q) => brocha(q as unknown as Nodo[], 0.42, 0.3)),
        ...[-3, 4].flatMap((x) => [brocha([[x - 0.75, 7.4], [x - 0.4, 9.7], [x - 5.2, 10.9, 1], [x - 4, 11.8], [x - 4.4, 13.1, 1], [x - 2, 12.5], [x - 0.6, 13.6, 1], [x + 1.4, 11.8], [x + 1.1, 7.4]], 0.4, 0.8, 3), brocha([[x - 0.2, 10.6], [x - 2, 11.2], [x - 4, 12.8]], 0.3, 0.3, 2)])], campo)
      .pinta('Contorno del bigote', V.manganeso, [brocha([[-11.9, -13.75], ...BIGOTE.slice(1, 6)], 0.34, 0.6, 5), brocha([...BIGOTE.slice(5, 10), [-11.9, -12.35]], 0.34, 0.6, 5)])
      .pinta('Ojo, aro', V.celeste, [bola(-8.6, -15.6, 1.25)]).pinta('Ojo', V.manganeso, [bola(-8.6, -15.6, 0.85)]).pinta('Ojo, brillo', V.blanco, [bola(-8.9, -15.9, 0.27, 0.27, 6)])
      .pinta('Lima', V.cobalto, letras('LIMA', [[-10.8, 20], [-3.6, 20], [3.6, 20], [10.8, 20]], 4.7));
    return { bg: bg({ a: V.junta }), layers: [...p.capas, ...pie('Zarcillo', V.cobalto, { letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
