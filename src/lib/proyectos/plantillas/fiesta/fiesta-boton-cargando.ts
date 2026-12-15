import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { PIXELES } from './_dibujos';

const BATERIA = 'M-13.66-6.96L10.6-6.96C12.71-6.93 14.3-5.34 14.34-3.23L14.34 3.22C14.3 5.33 12.71 6.92 10.6 6.96L-13.66 6.96C-15.77 6.92-17.36 5.33-17.39 3.22L-17.39-3.23C-17.36-5.34-15.77-6.93-13.66-6.96ZM-13.66-5.06C-14.71-5.02-15.45-4.28-15.48-3.23L-15.48 3.22C-15.45 4.27-14.71 5.01-13.66 5.05L10.6 5.05C11.65 5.01 12.39 4.27 12.43 3.22L12.43-3.23C12.39-4.28 11.65-5.02 10.6-5.06ZM16.33-2.79L15.79-2.79C15.2-2.79 14.72-2.31 14.72-1.72L14.72 1.71C14.72 2.3 15.2 2.78 15.79 2.78L16.33 2.78C16.92 2.78 17.4 2.3 17.4 1.71L17.4-1.72C17.4-2.31 16.92-2.79 16.33-2.79Z';
const CARGA = 'M-9.19-3.32L-6.52-3.32A0.42 0.42 0 0 1-6.1-2.9L-6.1 2.91A0.42 0.42 0 0 1-6.52 3.33L-9.19 3.33A0.42 0.42 0 0 1-9.61 2.91L-9.61-2.9A0.42 0.42 0 0 1-9.19-3.32ZM-3.96-3.32L-1.29-3.32A0.42 0.42 0 0 1-0.87-2.9L-0.87 2.91A0.42 0.42 0 0 1-1.29 3.33L-3.96 3.33A0.42 0.42 0 0 1-4.38 2.91L-4.38-2.9A0.42 0.42 0 0 1-3.96-3.32ZM1.28-3.32L3.95-3.32A0.42 0.42 0 0 1 4.37-2.9L4.37 2.91A0.42 0.42 0 0 1 3.95 3.33L1.28 3.33A0.42 0.42 0 0 1 0.86 2.91L0.86-2.9A0.42 0.42 0 0 1 1.28-3.32ZM6.52-3.32L9.19-3.32A0.42 0.42 0 0 1 9.61-2.9L9.61 2.91A0.42 0.42 0 0 1 9.19 3.33L6.52 3.33A0.42 0.42 0 0 1 6.1 2.91L6.1-2.9A0.42 0.42 0 0 1 6.52-3.32Z';

export default {
  order: 11,
  id: 'fiesta-boton-cargando', name: 'Cargando bebé', style: 'Gráfico', occasion: 'Baby shower',
  make: (s) => enCara(s, {
    bg: bg({ a: '#fdf3e7' }),
    layers: [
      drawing(...PIXELES, { name: 'Píxeles', x: 1.5, y: 1.5, fill: '#f6c2cf', opacity: 0.3 }),
      text('BEBÉ', { name: 'Título', font: 'Titan One', size: 11.6, color: '#2c2f6b', y: -10.99, maxW: 34.8 }),
      drawing(BATERIA, [34.8, 13.92], { name: 'Batería', y: 3.49, fill: '#2c2f6b', group: 'bateria' }),
      drawing(CARGA, [19.22, 6.65], { name: 'Carga', x: -4.15, y: 3.48, fill: '#7fd1b9', group: 'bateria' }),
      text('CARGANDO', { name: 'Estado', font: 'Press Start 2P', size: 3.94, color: '#2c2f6b', y: 15.29, maxW: 33.6 }),
      drawing('M-2.4-0.9L-0.6-0.9L-0.6 0.9L-2.4 0.9ZM0.6-0.9L2.4-0.9L2.4 0.9L0.6 0.9Z', [4.8, 1.8], { name: 'Puntos', x: -1.5, y: 21.32, fill: '#2c2f6b', group: 'puntos' }),
      shape('rect', 1.8, { name: 'Punto apagado', x: 3, y: 21.32, fill: '#2c2f6b', opacity: 0.35, group: 'puntos' }),
    ],
  }),
} satisfies Template;
