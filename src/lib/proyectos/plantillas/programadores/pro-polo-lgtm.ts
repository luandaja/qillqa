import { text, type AreaTemplate } from '../../../botones/templates/kit';

// el resumen del PR que nadie abrió
export default {
  order: 12,
  id: 'pro-polo-lgtm', name: 'LGTM (4127 líneas)', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('87 archivos cambiados', { name: 'Archivos', font: 'JetBrains Mono', weight: 700, size: 13, color: '#161616', y: -112, maxW: 220 }),
      text('+4127', { name: 'Suma', font: 'JetBrains Mono', weight: 700, size: 30, color: '#161616', x: -54, y: -78, maxW: 104 }),
      text('−2803', { name: 'Resta', font: 'JetBrains Mono', weight: 700, size: 30, color: '#c3242f', x: 54, y: -78, maxW: 104 }),
      text('LGTM', { name: 'Frase', font: 'Anton', size: 112, color: '#161616', y: 4, maxW: 232 }),
      text('// no lo abrí', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 17, color: '#c3242f', y: 84, maxW: 226 }),
    ],
  }),
} satisfies AreaTemplate;
