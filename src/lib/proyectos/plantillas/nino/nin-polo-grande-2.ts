import { text } from '../_taller/_b';
// la letra de siete años, que parte la palabra donde se acaba el renglón: se escribe lo que quiere ser, en uno o dos renglones
const F = { font: 'Space Grotesk Variable', weight: 700, color: '#f3d23b' };
export default { order: 3, id: 'nin-polo-grande-2', name: 'Cuando sea grande (espalda)', style: 'Manuscrito', occasion: 'Día del Niño', product: 'polo', zone: 'espalda', base: '#1f3b6e',
  make: () => ({ layers: [ text('cuando sea grande', { ...F, name: 'Frase', size: 23, x: -118.5, align: 'left', y: -106, maxW: 237 }),
    text('astro-\nnauta', { name: 'Qué quiere ser', font: 'Fredoka Variable', weight: 400, size: 98, color: '#f8f8f6', y: 4, rot: -3, maxW: 246 }),
    text('Piero, 7 años', { ...F, name: 'Nombre y edad', size: 17, x: 104, align: 'right', y: 120, maxW: 150 }) ] }) };
