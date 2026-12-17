import { justas } from '../_taller/_justa';
import { boton, curva, hoja, ov, pincelada, pon, text, type Layer } from '../_taller/_b';
import { escala } from '../_taller/_navidad-escala';
import { tajada } from '../_taller/_navidad-paneton';
// jarro enlozado, limpio y lleno, con el panetón ya remojándose
const X = -3.4, loza = '#fbf5e8', azul = '#1d4796';
export default { order: 1, id: 'temp-nav-boton-chocolatada-2', name: 'Chocolatada (jarro)', style: 'Ilustrado', occasion: 'Navidad',
  make: (s: any) => boton(s, '#c9281f', () => justas(escala([
    pon('Sombra', '#9c1512', ov(X + 4, 26, 24, 4)),
    pon('Asa', azul, pincelada([[14, -0.6, 3.6], [21, -2, 4], [26, 2.4, 4.2], [25, 10.6, 4.2], [19.4, 16.6, 4], [12.4, 18.6, 3.6]])), pon('Asa, loza', loza, pincelada([[13, -0.2, 2.2], [20.8, -1.1, 2.4], [24.8, 2.8, 2.6], [24, 10.2, 2.6], [18.8, 15.6, 2.4], [12, 17.6, 2.2]])),
    pon('Jarro', loza, curva([[X - 19, -5, 1], [X - 18.4, 10], [X - 16.8, 22, 1], [X - 10, 26.2], [X, 27.2], [X + 10, 26.2], [X + 16.8, 22, 1], [X + 18.4, 10], [X + 19, -5, 1]])),
    pon('Jarro, lado en sombra', '#e0d6c2', curva([[X + 19, -5, 1], [X + 18.4, 10], [X + 16.8, 22, 1], [X + 11, 25.8, 1], [X + 13.4, 12], [X + 14, -3, 1]])),
    pon('Pie azul', azul, curva([[X - 17, 20.6, 1], [X - 16.7, 22.6, 1], [X - 10, 26.8], [X, 27.8], [X + 10, 26.8], [X + 16.7, 22.6, 1], [X + 17, 20.6, 1], [X + 10, 24.6], [X, 25.6], [X - 10, 24.6]])),
    pon('Filo azul', azul, ov(X, -5, 20, 7.2)), pon('Boca', '#e9dfca', ov(X, -4.8, 18.2, 5.9)), pon('Chocolate', '#4a1f12', ov(X, -3.9, 17.2, 4.9)),
    pon('Espuma', '#8d4d2c', curva([[X - 16.6, -4], [X - 13, -7], [X - 6, -8.4], [X + 1, -8.4], [X - 3, -7], [X - 8, -5.6], [X - 9, -3.6], [X - 5, -1.8], [X + 2, -1], [X - 3, 0.7], [X - 10, -0.2], [X - 15, -1.8]])), pon('Espuma, luz', '#c98a5c', [curva([[X - 15, -4.2], [X - 12, -6.2], [X - 6, -7.5], [X - 9, -5.8], [X - 11.4, -3.6], [X - 10, -1.6], [X - 13.6, -2.6]]), ov(X - 5.4, -0.9, 1.3, 0.45), ov(X - 2, -0.4, 0.7, 0.25)]),
    ...tajada(3.4, -14.2, 0.84, 14),
    pon('Chocolate que sube', '#4a1f12', curva([[X - 6.4, -3.8], [X - 5, -6.8], [X - 3, -5], [X - 0.6, -6], [X + 1.6, -4], [X + 4, -5], [X + 6.4, -3.2], [X + 9, -5.4], [X + 12.2, -4.4], [X + 13.4, -2.6], [X + 10, -0.8], [X + 4, 0.5], [X - 3, -0.4]])),
    pon('Filo de adelante', azul, curva([[X - 20, -5, 1], [X - 17, -1.2], [X - 10, 1.4], [X, 2.2], [X + 10, 1.4], [X + 17, -1.2], [X + 20, -5, 1], [X + 18.2, -4.6, 1], [X + 15.4, -1.9], [X + 9, 0.2], [X, 1], [X - 9, 0.2], [X - 15.4, -1.9], [X - 18.2, -4.6, 1]])),
    text('Familia', { name: 'Familia', font: 'Shrikhand', size: 5.8, color: '#c9281f', x: X - 0.6, y: 7.6, maxW: 27 }), text('Jacobo', { name: 'Apellido', font: 'Shrikhand', size: 10.4, color: '#c9281f', x: X - 0.6, y: 15.8, maxW: 30 }),
    pon('Vapor', '#e77a63', [pincelada([[-14, -11.4, 0.3], [-16.6, -15, 1.8], [-13, -18.6, 2.2], [-15.4, -23.4, 1.6], [-13.6, -27, 0.2]]), pincelada([[-7.4, -12.6, 0.3], [-9.2, -15.6, 1.6], [-6, -19, 1.9], [-8, -22.8, 0.2]])]),
  ] as Layer[], 0.9, 0.2, 0.6))) };
