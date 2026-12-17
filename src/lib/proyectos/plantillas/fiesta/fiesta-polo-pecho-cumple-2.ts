import { pincelada, pon, text } from '../_taller/_b';
import { crece, comun, funde, menos, palo, traza } from '../_taller/_cumple-cera';
import { justas } from '../_taller/_justa';
// recién soplada: la mecha ya no prende y el humo sube hasta el pie de la edad, que es texto del mismo grueso e inclinada como él
const B = '#f8f8f6', A = '#f3d23b';
const cuerpo = funde(3, palo([[-6, 22, 7.4], [-6, 36, 7.8]]), palo([[-12, 20, 1.9], [-12.4, 33, 2.5]]), palo([[0.6, 20, 1.8], [0.9, 26, 2.3]]), palo([[-13.6, 42.2, 1.4], [-6, 41.4, 2.4], [3.4, 42.4, 1.2]]));
const capa = comun(cuerpo, funde(2, (x, y) => y - 19.4 - 0.5 * Math.sin(x), palo([[-12.2, 18, 2.2], [-12.4, 33, 3]]), palo([[0.6, 18, 2.2], [0.9, 26, 3]])));
const vela = traza(menos(cuerpo, menos(crece(capa, 1.3), capa)), [-20, 10, 10, 45], 0.4);
export default { order: 6, id: 'fiesta-polo-pecho-cumple-2', name: 'Vela recién soplada', style: 'Retro', occasion: 'Cumpleaños', product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({ layers: justas([ pon('Vela', A, vela, { holes: true, x: 6, y: 0.4 }), pon('Mecha', B, pincelada([[-6, 15.4, 1.6], [-5.8, 11.4, 1.6], [-4.6, 8.8, 2]]), { x: 6, y: 0.4 }),
    pon('Humo', B, pincelada([[1.6, 7, 0.4], [3.8, 3.8, 1.5], [1.2, 0.4, 2], [-4, -2.8, 2.3], [-7.4, -6.2, 2.5], [-5.6, -9.4, 2.5], [-3.5, -12.2, 2.4]])),
    text('7', { name: 'Número', font: 'Fredoka Variable', weight: 300, size: 39, color: B, x: 1.6, y: -23.4, rot: 11, maxW: 62 }) ]) }) };
