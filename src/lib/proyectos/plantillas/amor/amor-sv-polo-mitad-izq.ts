import { pon, text } from '../_taller/_b';
import { pieza } from '../_taller/_verano-pieza';
// la pieza de la izquierda: su lengüeta es el hueco de la otra. El cuerpo va corrido para que pieza y lengüeta queden centradas.
const X = -21.5, Y = -20;
export default { order: 6, id: 'amor-sv-polo-mitad-izq', name: 'Encajo contigo', style: 'Gráfico', occasion: 'San Valentín', product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: [
    pon('Pieza con lengüeta', '#c3242f', pieza('lengua', 'lengua', 'hueco', 'recto'), { x: X, y: Y }),
    text('ENCAJO', { name: 'Frase', font: 'Titan One', size: 38, color: '#f5adc4', x: X, y: Y - 35, maxW: 146 }),
    text('CONTIGO', { name: 'Remate', font: 'Titan One', size: 31, color: '#f5adc4', x: X, y: Y + 4, maxW: 146 }),
  ] }) };
