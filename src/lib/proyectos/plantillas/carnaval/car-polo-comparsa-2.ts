import { pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { el, ella, panuelo } from '../_taller/_verano-baile';
// seis que bailan de la mano: una sola silueta de omóplato a omóplato, y los pañuelos sueltos
const B = '#f8f8f6', A = '#f3d23b', xs = [-115, -69, -23, 23, 69, 115], Y = -86;
const fila = xs.map((x, i) => i % 2 ? el(x, i === 3 ? -1 : 1) : ella(x, i === 2 ? -1 : 1));
export default { order: 4, id: 'car-polo-comparsa-2', name: 'La comparsa en fila', style: 'Gráfico', occasion: 'Carnaval', product: 'polo', zone: 'espalda', base: '#2f5d4a',
  make: () => ({ layers: justas([
    text('Ximena, guía', { name: 'Nombre', font: 'DM Serif Display', size: 21, color: A, y: -162, maxW: 200 }),
    ...[0, 2, 4].map((i) => pon(`Pareja ${i / 2 + 1}`, B, fila.slice(i, i + 2).flatMap((f) => [...f.cuerpo, ...f.resto]), { y: Y })), pon('Polleras', B, fila.map((f) => f.pollera + f.franja), { y: Y, holes: true }),
    pon('Pañuelos', A, [-92, -46, 0, 46, 92].map((x, i) => panuelo(x, -17, i % 2 ? -1 : 1)), { y: Y, holes: true }),
    text('Los del Barrio', { name: 'Comparsa', font: 'DM Serif Display', size: 42, color: B, y: -8, maxW: 270 }),
  ]) }) };
