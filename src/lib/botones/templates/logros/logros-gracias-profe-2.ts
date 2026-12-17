import { azar, boton, cada, caja, curva, hoja, n, ov, pincelada, pon, redonda, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
let r = azar(23);
const P = '#235341';
export default { order: 5, id: 'logros-gracias-profe-2', name: 'Gracias, profe', style: 'Ilustrado', occasion: 'Día del Maestro',
  make: (s: any) => (r = azar(23), boton(s, P, () => [
    // lo que dejó la mota de la clase anterior
    pon('Borrones', '#2f6350', [pincelada([[-34, -18, 2], [-14, -23, 10], [8, -21, 9], [34, -27, 3]]), pincelada([[-36, 4, 3], [-18, 1, 9], [10, 6, 11], [36, 0, 4]])]), pon('Borrones, vetas', '#3a6f5b', cada(16, (i) => { const x = r(-30, 22), y = r(-25, 10); return hoja([x, y], [x + r(8, 18), y + r(-3, 0)], r(0.2, 0.5)); })),
    text('gracias,', { name: 'Gracias', font: 'Caveat Variable', weight: 700, size: 17.4, color: '#f6f3e6', x: -4, y: -11.6, rot: -5, maxW: 44 }), text('profe', { name: 'Profe', font: 'Caveat Variable', weight: 700, size: 20, color: '#ffe08a', x: 6.2, y: 0.6, rot: -5, maxW: 42 }),
    pon('Grano de la tiza', P, cada(150, () => { const x = r(-25, 25), y = r(-20, 11), a = r(0.3, 0.9); return `M${n(x)} ${n(y)}l${n(a)} ${n(-a * 0.4)}l0.12 0.2l${n(-a)} ${n(a * 0.4)}Z`; })),
    // la repisa
    pon('Repisa', '#b4753c', caja(-40, 17.4, 80, 24)), pon('Repisa, canto', '#d79a58', caja(-40, 17.4, 80, 2)), pon('Repisa, sombra', '#8a5427', caja(-40, 24.6, 80, 18)), pon('Polvo de tiza', '#f3e7d0', cada(34, () => ov(r(-22, 24), r(17.6, 19), r(0.12, 0.4), 0.14))),
    pon('Mota, fieltro', '#3b3a44', redonda(-23.6, 13.4, 13.8, 5.2, 0.9)), pon('Mota, capas del fieltro', '#6d6b78', cada(5, (i) => caja(-21.6 + i * 2.5, 14.2, 0.5, 4.4))), pon('Mota, tiza pegada', '#e9e6da', [curva([[-23.2, 18.6, 1], [-20, 17.6], [-17, 18], [-13, 17.4], [-10, 18.6, 1]])]), pon('Mota, madera', '#e0a860', redonda(-23.6, 9.8, 13.8, 4, 1.2)), pon('Mota, madera en sombra', '#b97c39', caja(-23.4, 12.6, 13.4, 1.1)),
    pon('Tizas', '#fbf8ee', [redonda(-0.4, 15.6, 9.4, 2.8, 1), redonda(15.6, 15.8, 4.6, 2.6, 0.9)]), pon('Tizas, gastadas', '#d5d0bf', [caja(0.2, 17.4, 8.4, 0.9), caja(16, 17.5, 3.8, 0.8), curva([[8, 15.6, 1], [9.2, 16.2], [9, 18.2, 1], [7.4, 18.4, 1], [8.4, 17]])]), pon('Tiza rosada', '#f09ab0', curva([[10.2, 16.6], [10.8, 15.8, 1], [14, 15.9, 1], [14.5, 17.1], [14, 18.4, 1], [10.6, 18.4, 1]])),
  ] as Layer[])) };
