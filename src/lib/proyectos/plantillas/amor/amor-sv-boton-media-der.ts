import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { GAJOS, PEPITAS } from './_dibujos';

// la naranja va entera y centrada en el borde izquierdo de la cara: lo que pasa del borde lo completa el otro imán
export default {
  order: 4,
  id: 'amor-sv-boton-media-der', name: 'Media naranja (derecha)', style: 'Ilustrado', occasion: 'San Valentín',
  fits: ['square'],
  make: (s) => enCara(s, {
    bg: bg({ a: '#fbe8d0' }),
    layers: [
      shape('circle', 38.6, { name: 'Cáscara', x: -29, y: 1.2, fill: '#ec7f12', group: 'naranja' }),
      shape('circle', 35.4, { name: 'Parte blanca', x: -29, y: 1.2, fill: '#fff4dd', group: 'naranja' }),
      drawing(...GAJOS, { name: 'Gajos', x: -29, y: 1.2, fill: '#f7a531', group: 'naranja' }),
      drawing(...PEPITAS, { name: 'Pepitas', x: -29, y: 1.2, fill: '#fff4dd', group: 'naranja' }),
      text('NARANJA', { name: 'Frase', font: 'Fredoka Variable', size: 8, weight: 700, color: '#1f3b6e', y: -21.6, spacing: 0.4, maxW: 49 }),
      text('José', { name: 'Nombre', font: 'Pacifico', size: 11.5, color: '#1f3b6e', x: 10.5, y: 1.2, maxW: 28 }),
    ],
  }),
} satisfies Template;
