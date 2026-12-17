import { boton, pincelada, pon, text } from '../../../proyectos/plantillas/_taller/_b';
export default { order: 4, id: 'logros-ingeniera-casi-2', name: 'Casi ingeniera', style: 'Tipográfico', occasion: 'Graduación',
  make: (s: any) => boton(s, '#f6f1e2', () => [ text('ingeniera', { name: 'Carrera', font: 'DM Serif Display', size: 11.2, color: '#1c3f94', x: 2.6, y: 7.6, maxW: 47 }),
    text('casi', { name: 'Corrección', font: 'Permanent Marker', size: 17, color: '#d62a1e', x: -4, y: -10, rot: -7, maxW: 33 }),
    pon('Flechita', '#d62a1e', [pincelada([[-20.4, -5.6, 0.6], [-24.6, -3.4, 1.3], [-26.4, 1.2, 1.4], [-24.6, 5.6, 1.3], [-22.2, 7.6, 0.9]]), pincelada([[-26.6, 8.6, 0.5], [-24.2, 8.5, 1.2], [-21.8, 8, 1.1]]), pincelada([[-22.4, 3.6, 0.5], [-21.8, 6, 1.2], [-21.6, 8.2, 1.1]])]) ]) };
