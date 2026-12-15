import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from './_formas';

export default {
  order: 4,
  id: 'stk-terminal', name: 'La terminal', style: 'Tipográfico', occasion: 'Programadores',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      placa(58, 36, 3.5, { name: 'Ventana', fill: '#161a22' }),
      shape('circle', 2.4, { name: 'Cerrar', x: -24.5, y: -13.6, fill: '#ef6a5b' }), shape('circle', 2.4, { name: 'Bajar', x: -20.8, y: -13.6, fill: '#f3c34b' }), shape('circle', 2.4, { name: 'Agrandar', x: -17.1, y: -13.6, fill: '#5fc27a' }),
      text('git commit -m', { name: 'Orden', font: 'JetBrains Mono', weight: 700, size: 5.6, color: '#8fa3b8', y: -3.6, maxW: 50 }),
      text('"ahora sí"', { name: 'Mensaje', font: 'JetBrains Mono', weight: 700, size: 9, color: '#f8f8f6', y: 6.4, maxW: 50 }),
    ],
  }),
} satisfies AreaTemplate;
