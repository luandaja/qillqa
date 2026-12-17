import { boton, pincelada, pon, text } from '../../../proyectos/plantillas/_taller/_b';
// letrero de carrocería: esmalte, sombra de bulto y filo blanco. La voluta va suelta, por debajo, así acompaña a cualquier palabra
const V = pincelada([[22.6, 6.4, 0.3], [21.6, 9.6, 1.9], [18.6, 12, 3], [12, 13.4, 3.2], [3, 14, 2.6], [-8.4, 14.8, 2.2], [-15.4, 17.2, 1.9], [-15.6, 21, 1.8], [-11.4, 22, 1.6], [-9.4, 19.4, 1.4], [-11.8, 18, 1.7]]);
const LUZ = pincelada([[18.6, 11.3, 0.1], [11.6, 12.7, 0.7], [2, 13.5, 0.6], [-6, 14.3, 0.1]]), AZ = '#0a2d66', CR = '#fff8e8', R = '#e5281f';
export default { order: 2, id: 'chicha-que-bacan-2', name: 'Bacán', style: 'Chicha',
  make: (s: any) => boton(s, '#0f4fa8', () => [
    pon('Voluta, sombra', AZ, V, { x: 1.2, y: 1.5, stroke: 1.9, strokeColor: AZ }), pon('Voluta, filo', CR, V, { stroke: 1.9, strokeColor: CR }), pon('Voluta', R, V), pon('Voluta, brillo', '#ff9c7c', LUZ),
    text('Bacán', { name: 'Palabra', font: 'Abril Fatface', size: 26, color: R, x: -0.4, y: -4.4, rot: -8, maxW: 50, outline: 1, outlineColor: CR, shadowX: 1.4, shadowY: 1.7, shadowBlur: 0, shadowColor: AZ }),
  ]) };
