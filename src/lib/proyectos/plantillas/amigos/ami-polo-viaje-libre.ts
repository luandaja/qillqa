import { curva, linea, ov, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const B = '#f3efe2', M = '#f2b632', F = { font: 'Space Grotesk Variable', weight: 700, color: B, size: 21 };
// la ruta cuenta el viaje: entra derecha, se enreda donde se perdieron y al final no quiere terminar
const NUDO: Nodo[] = Array.from({ length: 50 }, (_, i) => { const t = i / 49, a = -Math.PI / 2 + t * Math.PI * 7, r = 31 + 9 * Math.sin(t * 9 + 0.4); return [72 - 16 * t + 13 * Math.sin(t * 8) + Math.cos(a) * r * 1.12, -94 + 12 * t + 7 * Math.cos(t * 7) + Math.sin(a) * r]; });
const RUTA: Nodo[] = [[-137, -157], [-116, -160], [-92, -154], [-60, -150], [-24, -156], [8, -152], [36, -138], ...NUDO, [20, -30], [-20, -30], [-64, -22], [-100, -4], [-92, 12], [-68, 4], [-44, -8], [-20, 10], [4, -6], [28, 11], [52, -5], [76, 11], [100, -4], [122, 9], [137, 2]];
export default { order: 3, id: 'ami-polo-viaje-libre', name: 'Polo del viaje: cualquier destino', style: 'Tipográfico', occasion: 'Grupo de amigos', product: 'polo', zone: 'espalda', base: '#2f5d4a', tech: 'impreso',
  make: () => ({ layers: justas([
    linea('Ruta', B, 3.6, curva(RUTA, true)), pon('Punto de salida', M, ov(-92, -154, 7)),
    text('salir tarde', { ...F, name: 'Frase 1', x: -121.5, align: 'left', y: -130, maxW: 122 }), text('perderse', { ...F, name: 'Frase 2', x: -85, align: 'left', y: -82, maxW: 104 }), text('negar que se acaba', { ...F, name: 'Frase 3', x: 0, y: 30, maxW: 250 }),
    text('a donde sea, 2026', { ...F, name: 'Destino y año', color: M, size: 25, y: 69, maxW: 250 }),
    text('LA COPILOTO', { name: 'Quién', font: 'Anton', size: 61, color: M, y: 121, maxW: 268 }),]) }) };
