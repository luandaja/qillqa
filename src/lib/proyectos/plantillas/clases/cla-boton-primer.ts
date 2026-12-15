import { bg, dims, text, type Template } from '../../../botones/templates/kit';

export default {
  order: 4,
  id: 'cla-boton-primer', name: 'Primer día', style: 'Tipográfico', occasion: 'Vuelta a clases',
  make: (s) => {
    const k = dims(s).round ? 1 : 0.94;
    return {
      bg: bg({ a: '#1f6b4f' }),
      layers: [
        text('primer día de', { name: 'Frase', font: 'Instrument Serif', size: 6.6 * k, color: '#f7f1dd', y: -18 * k, maxW: 34 }),
        text('1.º', { name: 'Grado', font: 'Abril Fatface', size: 29 * k, color: '#f7d046', y: 1.4, maxW: 44 }),
        text('Mateo, 2027', { name: 'Nombre', font: 'Instrument Serif', size: 6.6 * k, color: '#f7f1dd', y: 18.4 * k, maxW: 34 }),
      ],
    };
  },
} satisfies Template;
