import { boton, curva, linea, ov, pon, text, type Layer } from '../../../proyectos/plantillas/_taller/_b';
// placa de escritorio, con su mordida en la esquina
const PLACA = curva([[-24, -12, 1], [14.2, -12, 1], [14.6, -9.6], [16.2, -8.4], [17.4, -8.8, 1], [17.4, -6.4], [19.2, -4.8], [21, -5.6, 1], [21.4, -3.6], [24, -3, 1], [24, 9, 1], [-24, 9, 1]]), PERFIL = curva([[-22.4, -10.4, 1], [12.6, -10.4, 1], [13.2, -8.6], [15.8, -6.8, 1], [16.2, -5], [18.6, -3.2], [20.2, -3.6, 1], [22.4, -1.6, 1], [22.4, 7.4, 1], [-22.4, 7.4, 1]]);
export default { order: 8, id: 'reacciones-perro-jefe-2', name: 'Gerente general', style: 'Varsity', occasion: 'Mascotas',
  make: (s: any) => boton(s, '#4a5157', () => [
    pon('Base', '#2a2f33', 'M-25.6 9h51.2l1.2 3.4h-53.6Z'), pon('Canto', '#9a7024', PLACA, { y: 0.9 }), pon('Placa', '#dcb04c', PLACA), linea('Filete', '#8a621c', 0.35, PERFIL), pon('Marcas de dientes', '#9a7024', [ov(11.4, -6, 0.75, 0.6), ov(14, -3.2, 0.8, 0.65), ov(17.6, -0.9, 0.7, 0.6)]),
    text('Bruno', { name: 'Nombre', font: 'DM Serif Display', size: 12, color: '#2f2410', x: -5, y: -4, maxW: 28 }), text('gerente general', { name: 'Cargo', font: 'Space Grotesk Variable', weight: 500, size: 3.6, color: '#2f2410', x: -4, y: 4.9, maxW: 36 }),
    text('yo solo trabajo aquí', { name: 'Frase', font: 'Space Grotesk Variable', weight: 400, size: 3.1, color: '#d9dee1', y: 18, maxW: 36 }),
  ] as Layer[]) };
