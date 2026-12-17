import { boton, cada, caja, pon, text } from '../../../proyectos/plantillas/_taller/_b';
const X = -18.5, J = (t: string, name: string, y: number, o: any = {}) => text(t, { name, font: 'JetBrains Mono', weight: 500, size: 3.9, color: '#26231f', ...o, x: X + (t.length * 0.6 * (o.size ?? 3.9)) / 2, y });
const raya = (y: number) => cada(19, (i) => caja(X + i * 2.02, y, 1.2, 0.35));
export default { order: 2, id: 'emojis-estoy-asado-2', name: 'Estoy asado', style: 'Punk', occasion: 'Memes',
  make: (s: any) => boton(s, '#ffffff', () => [J('Pollería', 'Local', -17.4, { weight: 700, maxW: 19.4 }), pon('Rayas', '#26231f', [...raya(-12.6), ...raya(2.2)]), J('1 asado', 'Pedido', -7.6, { maxW: 17.5 }), J('término: bien cocido', 'Término', -1.6, { size: 3.1, maxW: 38.5 }), J('total', 'Total', 15.2, { maxW: 12.4 }),
    text('yo', { name: 'Quién', font: 'Anton', size: 16, color: '#e0281c', x: 11, y: 12.2, maxW: 22 })]) };
