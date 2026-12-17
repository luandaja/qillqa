import { boton, pon, redonda, text } from '../../../proyectos/plantillas/_taller/_b';
export default { order: 1, id: 'familia-en-visto-2', name: 'Me dejaste en visto (11:58)', style: 'Punk', occasion: 'San Valentín',
  make: (s: any) => boton(s, '#f7efe2', () => [
    pon('Burbuja', '#d2d1cf', [redonda(-21, -12.4, 45, 14.4, 4.6), 'M24 -4C24 -0.4 24.8 1.8 26.6 3C23.8 3.2 21.4 2.6 19.6 1.2Z']),
    text('¿llegaste bien?', { name: 'Mensaje', font: 'Space Grotesk Variable', weight: 500, size: 5, color: '#22211f', x: 0.9, y: -6.8, maxW: 38 }),
    text('11:58 p. m.', { name: 'Hora', font: 'Space Grotesk Variable', weight: 500, size: 2.7, color: '#77736c', x: 14.6, y: -1.4, maxW: 14 }),
    text('visto', { name: 'Visto', font: 'Space Grotesk Variable', weight: 700, size: 3.4, color: '#77736c', x: 18, y: 6.6, maxW: 10 }),
  ]) };
