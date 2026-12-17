import { girar, pincelada, pon, text } from '../_taller/_b';
import { corre, enCaja } from '../_taller/_area';
// la raya va en su sitio, en rojo y por detrás de la letra: lo que se escriba en «Palabra tachada» queda tachado
const N = '#161616', F = { font: 'Instrument Serif', size: 24.6, color: N, y: -13 };
export default { order: 3, id: 'com-tomatodo-chisme-2', name: 'No es chisme', style: 'Tipográfico', occasion: 'Compadres y comadres', product: 'tomatodo', zone: 'frente', base: '#b9a5cf',
  make: () => ({ layers: girar([
    ...enCaja(62, 7, [pon('Tachado', '#c3242f', corre(pincelada([[-9, -9.4, 1], [4, -11.2, 3], [26, -11.8, 3.4], [42, -13.2, 3], [51.6, -14.2, 1]]), -21.3, 11.8), { x: 21.3, y: -11.8 })]),
    text('no es', { ...F, name: 'Frase', x: -33.2, maxW: 39 }), text('chisme', { ...F, name: 'Palabra tachada', x: 21.2, maxW: 63 }),
    text('es información', { name: 'Remate', font: 'Anton', size: 17.5, color: N, y: 13, maxW: 106 }),
  ], -90) }) };
