import { photo, text } from '../_taller/_b';
// La misma idea, para la mascota: el nombre asoma abajo, a un costado, y el borde del sticker hace su lengüeta del largo que tenga.
const C = '#fbf0da';
export default { order: 14, id: 'stk-mascota-nombre', name: 'Tu mascota, recortada (a un costado)', style: 'Foto', occasion: 'Mascotas', product: 'sticker', zone: 'contorno', base: C, edge: 3.2,
  make: () => ({ layers: [
    photo(46, { photo: '', muestra: 'perro-recorte@505,740,330,230', x: -2.5, y: -5.5 }),
    text('Aria', { name: 'Nombre (opcional)', font: 'DM Serif Display', size: 8, color: '#3d240a', outline: 1.2, outlineColor: C, x: 6.6, y: 21.8, rot: -4, maxW: 34 }),
  ] }) };
