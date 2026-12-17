import { pon, text } from '../_taller/_b';
import { pieza } from '../_taller/_verano-pieza';
// la pieza de la derecha: recibe la lengüeta de «Encajo contigo», a la misma altura. La letra va en lo que deja libre el hueco.
const X = 0, Y = -20;
export default { order: 7, id: 'amor-sv-polo-mitad-der', name: 'Y yo contigo', style: 'Gráfico', occasion: 'San Valentín', product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: [
    pon('Pieza con hueco', '#f5adc4', pieza('lengua', 'recto', 'hueco', 'hueco'), { x: X, y: Y }),
    text('Y YO', { name: 'Frase', font: 'Titan One', size: 45, color: '#c3242f', x: X + 21, y: Y - 37, maxW: 106 }),
    text('CONTIGO', { name: 'Remate', font: 'Titan One', size: 31, color: '#c3242f', x: X + 21, y: Y + 3, maxW: 106 }),
  ] }) };
