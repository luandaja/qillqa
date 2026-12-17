import { pon, text } from '../_taller/_b';
import { LAGUNAS } from '../_taller/_amigos-lagunas';
import { justas } from '../_taller/_justa';
const B = '#f8f8f6', L = '#5fc6c0', F = { font: 'Space Grotesk Variable', weight: 700, color: B, size: 18.5 };
// dónde va cada una: en ronda, como el circuito, y del lado que les toca, pero más juntas que en el mapa
const SITIO = [[-103, -62], [-36, -73], [-46, -19], [50, -32], [64, -130], [110, -82], [-34, -135]] as const;
// las siete lagunas del Ausangate vistas desde arriba, con su forma verdadera
export default { order: 1, id: 'ami-polo-viaje-2', name: 'Polo del viaje: siete lagunas', style: 'Tipográfico', occasion: 'Grupo de amigos', product: 'polo', zone: 'espalda', base: '#1f3b6e', tech: 'impreso',
  make: () => ({ layers: justas([
    ...LAGUNAS.map((d, i) => pon(`Laguna ${i + 1}`, L, d, { holes: true, x: SITIO[i][0], y: SITIO[i][1] })),
    text('subir, seguir subiendo,\nnegar que se acaba', { ...F, name: 'Frase', size: 21, y: 43, maxW: 262 }), text('siete lagunas, Ausangate 2026', { ...F, name: 'Destino y año', color: L, size: 17, y: 80, maxW: 264 }),
    text('LA QUE MANEJA', { name: 'Quién', font: 'Anton', size: 61, color: L, y: 121, maxW: 268 }),]) }) };
