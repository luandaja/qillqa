import { bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco, pintado } from '../_piezas';

const papel = (n: number) => [
  shape('rect', 22.6, { name: `Sombra ${n}`, h: 25.6, x: 0.8, y: 0.9, fill: '#0c3d4a', opacity: 0.35 }),
  shape('rect', 22.6, { name: `Papel ${n}`, h: 25.6, fill: '#ffffff' }),
  hueco('rect', 19.8, 0, -1.8, { name: `Foto ${n}`, h: 19 }),
];

export default {
  order: 30,
  id: 'peru-foto-feriado', name: 'Feriado largo (2 fotos)', style: 'Fotos', occasion: 'Fiestas Patrias',
  make: (s) => {
    const { round } = dims(s), y = round ? 18.4 : 19.4;
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#3fb0bf', b: '#c9ecdf', angle: 180 }),
      layers: [
        shape('circle', 17, { name: 'Sol', x: 1, y: -21, fill: '#ffd04a' }),
        shape('triangulo', 52, { name: 'Cerro de atrás', h: 30, x: -15, y: 4, fill: '#2f8c7a' }),
        shape('triangulo', 60, { name: 'Cerro', h: 34, x: 17, y: 5, fill: '#25705f' }),
        ...girar(papel(1), -9, round ? -11 : -12.6, round ? -7.4 : -8.6),
        ...girar(papel(2), 7, round ? 11 : 12.4, round ? -3.4 : -5),
        shape('rect', 72, { name: 'Pista', h: 30, y: y + 9.6, fill: '#c8202f' }),
        shape('rect', 72, { name: 'Filete', h: 1.3, y: y - 5.2, fill: '#ffffff' }),
        pintado('dibujo-combi', 19, ['#18211d', '#ffffff', '#ffd04a'], { name: 'Combi', x: round ? -12 : -18, y: y - 11.2 }),
        text('FERIADO LARGO', { name: 'Título', font: 'Anton', size: 7.2, spacing: 0.4, color: '#ffffff', y: y + 0.6, maxW: round ? 37 : 47 }),
        text('28 Y 29 DE JULIO', { name: 'Fecha', font: 'Bebas Neue', size: 3.6, spacing: 0.7, color: '#ffd9a0', y: y + 6.3, maxW: 28 }),
      ],
    });
  },
} satisfies Template;
