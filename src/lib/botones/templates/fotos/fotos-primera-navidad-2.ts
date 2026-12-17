import { boton, caja, girar, ov, photo, pon, text } from '../../../proyectos/plantillas/_taller/_b';
import { qr } from '../kit';
// la pulsera que le pusieron al nacer. El QR es de verdad y sigue al nombre y a la fecha: al cambiarlos, cambia el código
const R = '#c3161c';
export default { id: 'fotos-primera-navidad-2', name: 'Primera Navidad', style: 'Fotos', occasion: 'Navidad', fits: ['round', 'square'],
  make: (s: any) => boton(s, '#d8c0a0', () => [ photo(66, { photo: '', muestra: 'bebe@500,330,520,350', y: 1 }),
    ...girar([ pon('Pulsera, sombra', '#3a1d1a', caja(-45, -6.6, 90, 15.4), { opacity: 0.33 }), pon('Pulsera', '#fbfbf8', caja(-45, -7.4, 90, 14.8)),
      pon('Broche', '#dfe5e6', [ov(-25.6, 0, 1.9)]), pon('Broche, hueco', '#aebabd', ov(-25.6, 0, 0.9)),
      qr('{nombre}, {dato}', 15.54, { name: 'Código QR', fill: '#1b1b1d', x: 13.6, y: 0 }),
      text('Amaru', { name: 'Nombre', dato: 'nombre', font: 'Special Elite', size: 9, color: R, x: -7.6, y: -2.1, maxW: 27 }), text('primera Navidad, 2026', { name: 'Dato', dato: 'dato', font: 'Special Elite', size: 3.3, color: R, x: -7.6, y: 4, maxW: 27 }) ], -6, 0, 11.6) ]) };
