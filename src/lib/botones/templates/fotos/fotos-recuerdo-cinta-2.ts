import { azar, boton, cada, linea, look, n, photo, pon, text } from '../../../proyectos/plantillas/_taller/_b';
let r = azar(1540144398);
// una sola tira de cinta de papel, atravesada
export default { order: 5, id: 'fotos-recuerdo-cinta-2', name: 'Recuerdo con cinta de papel', style: 'Punk', occasion: 'Viajes',
  make: (s: any) => (r = azar(1540144398), boton(s, '#22323a', () => [photo(64, { photo: '', muestra: 'pareja@480,300,540,340', filter: look({ sat: -10 }) }),
    pon('Cinta', '#f1e3bf', 'M-40 -4.2H40V4.2H-40Z', { y: 15.2, rot: -6, opacity: 0.94 }), linea('Cinta, pliegues', '#d6c393', 0.18, cada(26, (i) => { const x = -38 + i * 3 + r(-0.8, 0.8); return `M${n(x)} -4.2L${n(x + r(-0.4, 0.4))} 4.2`; }), { y: 15.2, rot: -6, opacity: 0.6 }),
    text('verano 2026', { name: 'Recuerdo', font: 'Special Elite', size: 5.9, color: '#2a2320', x: 0, y: 15.5, rot: -6, maxW: 42 })])) };
