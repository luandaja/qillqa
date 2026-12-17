import { boton, text } from '../_taller/_b';
// letra de cartel chicha, en un solo texto: las dos tintas se encuentran en la misma pasada de malla, naranja arriba y fucsia abajo, con filo limón
const F = { font: 'Shrikhand', color: '#fff22e' };
export default { order: 2, id: 'amor-sv-boton-chicha-2', name: 'Más que al ceviche (chicha)', style: 'Chicha', occasion: 'San Valentín',
  make: (s: any) => boton(s, '#0c0a10', () => [
    text('MÁS', { name: 'Palabra', font: 'Alfa Slab One', size: 31, color: '#ff9a0a', fill2: '#ff1590', gradient: true, outline: 1.1, outlineColor: '#c6f22b', x: -0.6, y: 1.2, rot: -5, maxW: 50 }),
    text('te quiero', { ...F, name: 'Frase 1', size: 6.8, x: -5.6, y: -16.6, rot: -5, maxW: 30 }), text('que al ceviche', { ...F, name: 'Frase 2', size: 6.4, x: 1.4, y: 19, rot: -5, maxW: 38 }),
  ]) };
