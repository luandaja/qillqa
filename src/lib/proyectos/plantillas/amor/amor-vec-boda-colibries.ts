import { asset, bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado, repetir } from '../_piezas';

const TINTAS: [string, string, string] = ['#2a2550', '#e6496f', '#8fd3c8'];

export default {
  order: 41,
  id: 'amor-vec-boda-colibries', name: 'Boda de colibríes', style: 'Ilustrado', occasion: 'Boda',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'solid', a: '#fdf1dc' }),
    layers: [
      drawing('M0 14C0 4 0 -2 0 -10M0 8C-6 8-11 5-13 0M0 8C6 8 11 5 13 0M0 13C-8 14-15 12-19 8M0 13C8 14 15 12 19 8', [38, 24], { name: 'Tallos', y: 0.4, filled: false, stroke: 0.9, strokeColor: '#2f7d5b', group: 'ramo' }),
      ...repetir('hoja', 'Hoja', [[-4.4, 2.6, 6, -80], [4.4, 2.6, 6, 10], [-12.4, 10, 6.4, 190], [12.4, 10, 6.4, 80], [-6.6, 12, 5.6, 170], [6.6, 12, 5.6, 100]], { tint: '#2f7d5b', group: 'ramo' }),
      ...repetir('tulipan-icono', 'Tulipán', [[-13.4, -1, 7.6, -24], [13.4, -1, 7.6, 24]], { tint: '#f2a03d', group: 'ramo' }),
      ...repetir('flor', 'Flor', [[-20.4, 7, 6.6, 10], [20.4, 7, 6.6, -10]], { tint: '#e6496f', group: 'ramo' }),
      shape('flor', 14, { name: 'Flor grande', points: 8, inner: 0.6, y: -10.6, fill: '#e6496f', group: 'ramo' }),
      asset('corazon-icono', 5.6, { name: 'Corazón', tint: '#fdf1dc', y: -10.4, group: 'ramo' }),
      pintado('dibujo-colibri', 18, TINTAS, { name: 'Colibrí derecho', x: 15.9, y: -12.6 }),
      pintado('dibujo-colibri', 18, TINTAS, { name: 'Colibrí izquierdo', x: -15.9, y: -12.6, flip: true }),
      text('Eduardo y Yas', { name: 'Novios', font: 'Pacifico', size: 5.4, color: '#2a2550', y: 19.4, maxW: 33 }),
      text('12 · 06 · 2027', { name: 'Fecha', font: 'Bebas Neue', size: 3.6, spacing: 0.6, color: '#e6496f', y: 25.4, maxW: 24 }),
    ],
  }),
} satisfies Template;
