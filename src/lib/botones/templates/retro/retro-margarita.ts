// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // margarita gigante que sale por una esquina y palabra inclinada
  id: 'retro-margarita', name: 'Chévere', style: 'Retro',
  make: (s) => {
    const { F, round } = dims(s);
    const k = F / 50;
    const big = 42 * k, small = round ? 12 : 13;
    // la grande sale por la esquina de abajo (en el círculo se asoma más para que se vea el centro)
    const [bx, by] = round ? [14, 15] : [17, 19];
    const [sx, sy] = round ? [-12, -18] : [-15, -17];
    return {
      bg: bg({ a: '#F2CC8F' }),
      layers: [
        shape('margarita', big, { points: 18, inner: 0.34, fill: '#ffffff', x: bx, y: by, name: 'Margarita' }),
        shape('circle', big * 0.27, { fill: '#E07A5F', x: bx, y: by, name: 'Centro' }),
        shape('margarita', small, { points: 14, inner: 0.36, fill: '#ffffff', x: sx, y: sy, name: 'Margarita chica' }),
        shape('circle', small * 0.28, { fill: '#E07A5F', x: sx, y: sy, name: 'Centro' }),
        text('chévere', { font: 'Shrikhand', size: round ? 10.6 : 9.6, color: '#3D405B', y: -5 * k, rot: -7, shadowX: 0.9, shadowY: 0.9, shadowBlur: 0, shadowColor: '#E07A5F' }),
      ],
    };
  },
};

export default plantilla;
