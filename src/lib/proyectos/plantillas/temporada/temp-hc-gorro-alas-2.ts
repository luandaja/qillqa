import { curva, hoja, lleva, ov, pincelada, pon, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la calavera jaranera de perfil, con sombrero de paja de ala ancha echado a la frente; dos vinilos, los rasgos se calan
const W = '#f8f8f6', O = '#ea7b2e', sube = -0.3;
const g = (p: Nodo[]) => curva(lleva(p, 0, sube, 1, 5)), corte = (p: [number, number, number][]) => pincelada(p.map(([x, y, w]) => [x, y + sube, w] as const));
const CRANEO: Nodo[] = [[-18.6, -7, 1], [-20.6, 0], [-18.4, 7.6], [-12.4, 12], [-7, 11.6], [-3, 10.4, 1], [2.4, 11.4], [4, 15.6, 1], [10, 16.4], [17.4, 15.8, 1], [18, 12.6], [17, 10.2], [19, 9, 1], [15.2, 7.6], [14.4, 4.6], [17, 2.4], [18.8, 2.2, 1], [17, -1.2], [17.4, -3.6], [18, -6, 1]];
const QUIJADA: Nodo[] = [[-5.6, 13.4, 1], [-0.4, 12.8, 1], [1.8, 17.8], [9.6, 18.8], [16.8, 18.2, 1], [17, 21], [18, 24], [15.4, 26.6], [10, 26.4], [1.6, 24.6], [-3.4, 21.4]];
const ALA: Nodo[] = [[-35, -10.4], [-28, -12.6], [-16, -12.2], [0, -11.4], [16, -12.2], [28, -12.4], [35, -9.6], [27, -6.6], [12, -4.8], [-12, -5], [-27, -7.2]];
const COPA: Nodo[] = [[-16.4, -16, 1], [-15.6, -21], [-13.4, -24], [-8, -25.2], [-1, -23.2], [6, -24.8], [12, -23.8], [14.8, -21], [16.2, -15.8, 1], [0, -14.8]];
export default { order: 26, id: 'temp-hc-gorro-alas-2', name: 'Calavera con sombrero de paja', style: 'Chicha', occasion: 'Halloween y Canción Criolla', product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({ layers: justas([
    pon('Calavera', W, [curva(lleva(CRANEO, 0, sube)), curva([[6.4, -2.6], [10, -3.6], [13.6, -2], [13.4, 2.4], [10.4, 5], [6.6, 3.6], [5.2, 0.4]]), corte([[-8.6, 6.4, 1.3], [-3, 6.8, 1.7], [2.6, 8.2, 1.3]]), ...[7, 10.4, 13.8].map((x) => corte([[x, 11.8, 1.2], [x + 0.1, 15, 1.3]]))], { holes: true }),
    pon('Quijada', W, [curva(lleva(QUIJADA, 0, sube)), ...[7, 10.4, 13.8].map((x) => corte([[x, 20, 1.3], [x, 22.6, 1.2]]))], { holes: true }),
    pon('Ala del sombrero', O, g(ALA)), pon('Copa del sombrero', O, [g(COPA), hoja([-5, -22.4], [-8.4, -17.6], 1.8, 0.1), hoja([4.4, -22.2], [6.8, -17.2], 1.8, -0.1)], { holes: true }),
  ]) }) };
