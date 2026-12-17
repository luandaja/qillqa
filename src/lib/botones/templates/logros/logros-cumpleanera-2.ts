import { boton, caja, photo, pon, redonda, text } from '../../../proyectos/plantillas/_taller/_b';
// credencial colgada: la cinta entra por la ranura y la foto llega a los bordes
export default { order: 2, id: 'logros-cumpleanera-2', name: 'Credencial de cumpleañera', style: 'Fiesta', occasion: 'Cumpleaños',
  make: (s: any) => boton(s, '#f7f5ef', () => [ photo(64, { photo: '', muestra: 'viajera@500,480,440,260', y: -10 }),
    pon('Franja', '#f7f5ef', caja(-40, 4.6, 80, 38)), pon('Filo', '#d8175e', caja(-40, 3.4, 80, 1.7)),
    pon('Cinta', '#d8175e', 'M-4.6 -40H4.6V-23.4H-4.6Z'), pon('Cinta, costuras', '#f58bb0', [caja(-3.8, -40, 0.4, 16.4), caja(3.4, -40, 0.4, 16.4)]),
    pon('Ranura', '#2a1b24', redonda(-8, -24.2, 16, 3.4, 1.7)), pon('Ranura, canto', '#f7f5ef', redonda(-8.9, -25.1, 17.8, 5.2, 2.6) + redonda(-8, -24.2, 16, 3.4, 1.7), { holes: true }), pon('Cinta que entra', '#a50f45', caja(-4.6, -24.2, 9.2, 1.5)),
    text('Ximena', { name: 'Nombre', font: 'Archivo Black', size: 9.4, color: '#1d1620', x: -1, y: 11, maxW: 40 }), text('cumpleañera, acceso total', { name: 'Cargo', font: 'Space Grotesk Variable', weight: 700, size: 2.95, color: '#d8175e', x: -0.9, y: 17.6, maxW: 38 }) ]) };
