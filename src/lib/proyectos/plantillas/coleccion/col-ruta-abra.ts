import type { Layer } from '../../../botones/model';
import { shape } from '../../../botones/templates/kit';
import { cerca, claro, curva, lejos, tierra } from '../_coleccion';
import { apacheta } from './_abra';
import { capa, ichu, lomas, pie, puesto, type Pt } from './_biomas';
import { imanDeRuta, type Paisaje } from './_paisaje';

// el abra: dos paredes de roca que llenan el imán y, entre ellas, la carretera. Una sola pista, la del imán: de lado a
// lado sube al paso y baja; en los demás recorridos se mete por el medio de las paredes. El origen es el paso, al pie.
interface Pared { perfil: readonly Pt[]; luz: readonly (readonly Pt[])[]; nieve: readonly Pt[]; /** Las piedras caídas al pie. */ derrumbe: readonly Pt[]; grietas: readonly (readonly Pt[])[] }
const IZQ: Pared = {
  perfil: [[-25, 0], [-24.2, -3], [-22.8, -4.6], [-22.2, -8], [-20.4, -10.2], [-19.6, -13.4], [-17.8, -15.6], [-16.2, -14.4], [-15, -14.8], [-13.6, -11.6], [-12.4, -10.8], [-11.6, -7.8], [-9.6, -6.4], [-8.4, -3.8], [-5.6, -2.4], [-4, -0.8], [-1, 0]],
  luz: [
    [[-17.8, -15.6], [-19.6, -13.4], [-20.4, -10.2], [-22.2, -8], [-22.8, -4.6], [-24.2, -3], [-25, 0], [-21.6, 0], [-20.2, -4.2], [-18.8, -6.4], [-18.9, -9.4], [-17.4, -11.4]],
    [[-15, -14.8], [-16.2, -11], [-15.2, -7.6], [-16.6, -3], [-16, 0], [-13, 0], [-13.4, -3.4], [-12.2, -6.6], [-13.4, -10]],
    [[-9.6, -6.4], [-11, -3.4], [-10.2, 0], [-7.4, 0], [-7.8, -2.4], [-8.4, -3.8]],
  ],
  nieve: [[-17.8, -15.6], [-16.2, -14.4], [-15, -14.8], [-14, -12.5], [-14.9, -13], [-15.6, -11.2], [-16.4, -12.8], [-17.2, -11], [-17.9, -12.6], [-19.2, -11], [-19.6, -13.4]],
  derrumbe: [[-25, 0], [-24.2, -1.6], [-22.6, -1.2], [-20.8, -2.8], [-18.8, -1.4], [-16.2, -2.4], [-14.4, -1.1], [-11.4, -2.6], [-9.4, -1.2], [-7, -1.7], [-4, -0.5], [-1, 0]],
  grietas: [[[-18.2, -8], [-17.4, -5.4], [-18, -2.6], [-18.6, -5.2]], [[-11.8, -5.6], [-11.2, -3.8], [-11.8, -1.6], [-12.3, -3.6]]],
};
const DER: Pared = {
  perfil: [[1.2, 0], [4.4, -0.8], [5.8, -3], [8, -4.2], [9.4, -7.6], [11.4, -8.8], [12.4, -11.8], [14.2, -12.6], [15.6, -15.8], [17.2, -16.4], [18.6, -14.6], [20, -14.2], [21, -10.6], [22.6, -8.8], [23.2, -5], [24.6, -2.8], [25, 0]],
  luz: [
    [[15.6, -15.8], [14.2, -12.6], [12.4, -11.8], [11.4, -8.8], [9.4, -7.6], [8, -4.2], [5.8, -3], [4.4, -0.8], [1.2, 0], [6.6, 0], [9, -2.4], [10.8, -3], [12.2, -6.4], [13.8, -7.6], [14.4, -10.6], [16.2, -12.4]],
    [[18.6, -14.6], [17.4, -10.6], [18.2, -7], [16.4, -2.8], [17, 0], [20, 0], [19.4, -3.4], [20.6, -6.8], [19.4, -10.4]],
  ],
  nieve: [[15.6, -15.8], [17.2, -16.4], [18.6, -14.6], [20, -14.2], [20.6, -12], [19.6, -12.8], [19, -11.2], [18, -13], [17.2, -11], [16.5, -12.6], [15.4, -11.4], [15, -13.9]],
  derrumbe: [[1.2, 0], [4, -0.5], [6.4, -1.5], [8.8, -1], [11, -2.6], [13.4, -1.2], [15.8, -2.2], [17.6, -1.1], [20, -2.7], [22, -1.3], [24.2, -1.8], [25, 0]],
  grietas: [[[14.8, -6.4], [15.5, -4], [14.9, -1.4], [14.2, -4]], [[21.4, -6.6], [21.9, -4.4], [21.4, -2.4], [20.9, -4.4]]],
};
/** Las paredes, con el pie a la altura `y`. */
function pared(p: Pared, x: number, y: number, k: number, suelta = true): Layer[] {
  const en = puesto(x, y, k), medio = x + (p === IZQ ? -13 : 13) * k;
  return [
    capa('Pared', cerca, [en(p.perfil)]), capa('Luz en la roca', lejos, p.luz.map(en)), capa('Piedras del pie', cerca, [en(p.derrumbe)]), capa('Grietas', tierra, p.grietas.map(en), { opacity: 0.55 }), capa('Nieve', claro, [en(p.nieve)]),
    ...(suelta ? [pie(medio, y + 0.4, 27 * k, k, 5)] : []),
  ];
}
const pasto = (...p: readonly (readonly [number, number, number])[]) => capa('Ichu', cerca, p.flatMap(([x, y, k], i) => ichu(x, y, k, 5 + i * 4, 15)));

export const paisaje: Paisaje = {
  km: { y: -14.2, size: 6.8, maxW: 21 },
  trazos: {
    'izq-der': curva([-25, 9], [[-17, 9], [-11, 2.6], [0, 2.6]], [[11, 2.6], [17, 9], [25, 9]]),
    'izq-aba': curva([-25, 9], [[-18, 9], [-13, 3.6], [-4, 3.6]], [[7, 3.6], [12, 11], [12, 25]]),
    'arr-aba': curva([12, -25], [[12, -18], [12, -15], [10, -9.6]], [[8.4, -5.4], [5.6, -3], [5.6, 2]], [[5.6, 8.4], [12, 12], [12, 25]]),
  },
  fondo: () => [
    capa('Nevado', claro, [[[-12, 0], [-7.4, -4.4], [-5.6, -5], [-3, -8], [-1.8, -8.2], [0.6, -10.2], [2.4, -8.4], [3.4, -8.2], [5.8, -5.2], [7.4, -4.6], [12, 0]]]),
    capa('Sombra del nevado', lejos, [[[0.6, -10.2], [2.4, -8.4], [3.4, -8.2], [5.8, -5.2], [7.4, -4.6], [12, 0], [4, 0], [4.6, -3], [2.6, -4.4], [2.8, -6.2], [1, -7.2]], [[-3, -8], [-1.8, -8.2], [-2.8, -5.6], [-4.4, -4], [-4, -2], [-6, 0], [-8.6, 0], [-5.8, -3]]], { opacity: 0.42 }),
    ...pared(IZQ, 0, -1, 1, false), ...pared(DER, 0, -1, 1, false),
    shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
    capa('Lomo del abra', lejos, 'M-32 -1H-25C-17 -1 -10 -3.4 0 -3.4C10 -3.4 17 -1 25 -1H32V8H-32Z'),
    pasto([-21.8, 3, 2.8], [21.8, 3, 2.8]),
  ],
  frente: () => [
    capa('Talud', cerca, 'M-22 17.6C-15 15 -9 10.4 0 10.2C9 10.4 15 15 22 17.6Z', { opacity: 0.45 }),
    ...apacheta(0, 17, 0.92), pasto([-20.8, 18, 4], [-9.4, 17.6, 3], [8.8, 17.6, 3.4], [20.8, 18, 4]),
  ],
  esquina: () => [...apacheta(-13, 17.2, 0.62), pasto([-21, 18, 4], [-7.6, 17.8, 3], [21.4, 18, 3.6])],
  campo: () => [capa('Loma', cerca, 'M-32 9C-26 5.6 -18 5.2 -11 8.4C-5 11.2 0 14.4 6 18H-32Z', { opacity: 0.45 }), ...apacheta(-12.4, 15.8, 0.95), pasto([-21, 12, 3.4], [-20.8, 18, 4], [-3.6, 15, 3.4], [21.4, 18, 3.6])],
  plano: {
    relieve: () => lomas(), adornos: [],
    en: {
      'arr-aba': [() => [...pared(DER, 6.6, 9, 0.98), ...pared(IZQ, 1.6, 14, 1.28), ...apacheta(21, 15.6, 0.5)]],
      'izq-arr': [() => [...pared(IZQ, 3, 4.4, 0.86), ...pared(DER, -1.4, 16.4, 1.12), ...apacheta(1.4, 16.6, 0.55)]],
      'arr-der': [() => [...pared(DER, 8, 1.6, 0.86), ...pared(IZQ, 5, 15, 1.2), ...apacheta(6, 16.4, 0.62)]],
    },
  },
};
export default imanDeRuta({ order: 9, id: 'col-ruta-abra', name: 'abra', datos: { km: '4316 m', tramo: 'Abra Málaga', fecha: 'jul 2026', numero: 'N.º 3' }, paisaje });
