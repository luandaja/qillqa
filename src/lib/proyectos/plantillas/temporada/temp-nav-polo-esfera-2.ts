import { arco, cada, curva, linea, pon, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la bola del árbol es la familia: cada nombre ocupa su franja, y la panza es el apellido
const O = '#f0b44a', C = '#fbeccb', B = '#b3202a', R = 122, CY = 36, COMBA = 13;
const ancho = (y: number) => Math.sqrt(Math.max(0, R * R - (y - CY) ** 2));
const franja = (a: number, b: number) => { const orilla = (y: number, s: number) => cada(21, (i): Nodo => { const t = s * (-1 + i / 10), p: [number, number] = [t * ancho(y), y + COMBA * (1 - t * t)]; return i % 20 ? p : [...p, 1]; }), lado = (s: number, y0: number, y1: number) => cada(6, (i): Nodo => { const y = y0 + ((y1 - y0) * (i + 1)) / 7; return [s * ancho(y), y]; });
  return curva([...orilla(a, 1), ...lado(1, a, b), ...orilla(b, -1), ...lado(-1, b, a)]); };
const FR: [string, number, number, number, string][] = [['Remy', -80, -46, 22, O], ['Allison', -40, -4, 30, C], ['Jacobo', 2, 58, 50, O], ['Ximena', 64, 100, 30, C], ['Amaru', 106, 147, 23, O]];
export default { order: 5, id: 'temp-nav-polo-esfera-2', name: 'La bola de la familia', style: 'Tipográfico', occasion: 'Navidad', product: 'polo', tech: 'impreso', zone: 'espalda', base: B,
  make: () => ({ layers: justas([
    linea('Cordel', O, 3, 'M0 -178C4 -158 -4 -134 0 -112'), pon('Casquillo', C, curva([[-17, -79, 1], [-15, -98, 1], [-7, -100], [-6, -110], [0, -115], [6, -110], [7, -100], [15, -98, 1], [17, -79, 1], [0, -75]])),
    ...FR.map(([, a, b, , c], i) => pon(`Franja ${i + 1}`, c, franja(a, b))),
    ...FR.map(([n, a, b, z], i) => { const y = (a + b) / 2, r = (ancho(y) ** 2) / (2 * COMBA); return arco(n, r, 'abajo', { name: i === 2 ? 'Apellido' : `Nombre ${i < 2 ? i + 1 : i}`, font: 'Fraunces Variable', weight: 900, size: z, color: B, maxW: ancho(Math.abs(a - CY) > Math.abs(b - CY) ? a : b) * 2 - 22 }, y + COMBA + (b - a) * 0.02 - r); }),
  ]) }) };
