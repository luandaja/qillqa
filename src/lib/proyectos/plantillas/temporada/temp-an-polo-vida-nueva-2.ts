import { curva, girar, linea, n, pon, redonda, ov, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
export default { order: 14, id: 'temp-an-polo-vida-nueva-2', name: 'Vida nueva, sin cambio', style: 'Gráfico', occasion: 'Año Nuevo', product: 'polo', tech: 'impreso', zone: 'frente', base: '#24272b',
  make: () => ({ layers: justas([
    text('VIDA', { name: 'Frase 1', font: 'Anton', size: 112, color: '#f8f8f6', x: -14, y: -72, maxW: 212 }), text('NUEVA', { name: 'Frase 2', font: 'Anton', size: 104, color: '#f8f8f6', x: 0, y: 28, maxW: 240 }),
    linea('Hilo', '#f5c62c', 1.8, 'M96 40C104 58 72 64 82 86'),
    ...girar([ pon('Etiqueta', '#f5c62c', 'M-21 0L-10 -10H10L21 0V58H-21Z' + ov(0, 1, 3), { holes: true }),
      text('sin', { name: 'Etiqueta 1', font: 'Special Elite', size: 17, color: '#24272b', y: 22, maxW: 37 }), text('cambio', { name: 'Etiqueta 2', font: 'Special Elite', size: 14, color: '#24272b', y: 40, maxW: 37 }) ], 9, 82, 82),
  ]) }) };
