import { photo, text } from '../_taller/_b';
// El borde lo pone el propio sticker alrededor de la foto sin fondo. La lengüeta no es un dibujo: es ese mismo borde, que envuelve también
// al nombre. Crece o se achica con él, y si se borra el texto queda solo la foto con su contorno.
const C = '#fbf0da';
export default { order: 13, id: 'stk-mascota-2', name: 'Tu foto, recortada', style: 'Foto', occasion: 'Grupo de amigos', product: 'sticker', zone: 'contorno', base: C, edge: 3.2,
  make: () => ({ layers: [
    photo(46, { photo: '', muestra: 'persona-recorte@408,785,350,240', x: 4, y: -5.5 }),
    text('Ximena', { name: 'Nombre (opcional)', font: 'DM Serif Display', size: 7.6, color: '#3d240a', outline: 1.2, outlineColor: C, y: 22.4, maxW: 42 }),
  ] }) };
