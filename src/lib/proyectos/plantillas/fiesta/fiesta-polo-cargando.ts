import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

const BATERIA = 'M-86.32-40.85L68.35-40.85C80.27-40.57 89.25-31.59 89.53-19.67L89.53 19.68C89.25 31.6 80.27 40.58 68.35 40.86L-86.32 40.86C-98.24 40.58-107.22 31.6-107.49 19.68L-107.49-19.67C-107.22-31.59-98.24-40.57-86.32-40.85ZM-86.32-31.17C-92.89-30.93-97.58-26.24-97.82-19.67L-97.82 19.68C-97.58 26.25-92.89 30.94-86.32 31.19L68.35 31.19C74.92 30.94 79.61 26.25 79.86 19.68L79.86-19.67C79.61-26.24 74.92-30.93 68.35-31.17ZM97.75-16.34L101.21-16.34C104.65-16.32 107.48-13.49 107.5-10.05L107.5 10.05C107.48 13.49 104.65 16.32 101.21 16.34L97.75 16.34C94.32 16.33 91.47 13.48 91.46 10.05L91.46-10.05C91.47-13.48 94.32-16.33 97.75-16.34Z';
// cada barra es un 20 % y va en su capa: se muestran u ocultan hasta llegar al porcentaje que diga el texto. La quinta sale apagada
const BARRA = 'M-9.535-22.47L9.535-22.47A3.01 3.01 0 0 1 12.545-19.46L12.545 19.46A3.01 3.01 0 0 1 9.535 22.47L-9.535 22.47A3.01 3.01 0 0 1-12.545 19.46L-12.545-19.46A3.01 3.01 0 0 1-9.535-22.47Z';
const BARRAS = [-76.575, -42.775, -8.985, 24.805, 58.595];

export default {
  order: 12,
  id: 'fiesta-polo-cargando', name: 'Cargando bebé', style: 'Gráfico', occasion: 'Baby shower',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('MAMÁ', { name: 'Quién', font: 'Titan One', size: 70.86, color: '#1f2b4d', y: -73.4, maxW: 230.1 }),
      drawing(BATERIA, [214.99, 81.7], { name: 'Batería', y: 10.05, fill: '#1f2b4d', group: 'bateria' }),
      ...BARRAS.map((x, i) => drawing(BARRA, [25.09, 44.94], { name: `Carga ${i + 1}`, x, y: 10.06, fill: '#ef8fb1', group: 'bateria', hidden: i === 4 })),
      text('CARGANDO 80%', { name: 'Estado', font: 'Press Start 2P', size: 19.17, color: '#1f2b4d', y: 78.73, maxW: 230.1 }),
      drawing('M-15.81-5.27L-5.27-5.27L-5.27 5.27L-15.81 5.27ZM5.27-5.27L15.81-5.27L15.81 5.27L5.27 5.27Z', [31.62, 10.54], { name: 'Puntos', x: -10.54, y: 110.84, fill: '#1f2b4d', group: 'puntos' }),
      shape('rect', 10.54, { name: 'Punto de color', x: 21.08, y: 110.84, fill: '#ef8fb1', group: 'puntos' }),
    ],
  }),
} satisfies AreaTemplate;
