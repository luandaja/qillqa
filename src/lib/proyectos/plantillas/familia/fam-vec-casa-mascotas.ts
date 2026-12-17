import { asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const VENTANAS = [['perro', 'Perro', -8, -5.4], ['gato', 'Gato', 8, -5.4], ['conejo', 'Conejo', -8, 8], ['hamster', 'Cuy', 8, 8]] as const;

export default {
  order: 41,
  id: 'fam-vec-casa-mascotas', name: 'La casa es de ellos', style: 'Ilustrado', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s), y = round ? 0 : -0.6;
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#8ccfe6', b: '#d9f0e4', angle: 180 }),
      layers: [
        shape('nube', 12, { name: 'Nube izquierda', x: -20, y: -12, fill: '#ffffff' }),
        shape('nube', 10, { name: 'Nube derecha', x: 21, y: -6, fill: '#ffffff' }),
        shape('rect', 5, { name: 'Chimenea', h: 10, x: 9.6, y: y - 19, fill: '#8c3f2d' }),
        ...([[11, -25.2, 2.8], [14.4, -22.2, 2.2]] as const).map(([x, cy, d], i) => asset('corazon-icono', d, { name: `Humo ${i + 1}`, tint: '#e4572e', x, y: y + cy })),
        shape('rect', 34, { name: 'Casa', h: 34, y: y + 3.6, fill: '#f9c95b' }),
        drawing('M-21 6.6L0 -7L21 6.6Z', [42, 13.6], { name: 'Techo', y: y - 18.4, fill: '#d24a32' }),
        asset('patita-icono', 5.6, { name: 'Huella', tint: '#fff4dc', y: y - 16 }),
        ...VENTANAS.flatMap(([id, quien, x, vy]) => [
          shape('rounded', 13, { name: `Marco de ${quien.toLowerCase()}`, x, y: y + vy, fill: '#ffffff' }),
          shape('rounded', 10.8, { name: `Vidrio de ${quien.toLowerCase()}`, x, y: y + vy, fill: '#2f5d7c' }),
          asset(id, 9.4, { name: quien, x, y: y + vy + 0.6 }),
        ]),
        asset('loro', 9.4, { name: 'Loro', x: -13.4, y: y - 19.4 }),
        shape('rect', 72, { name: 'Jardín', h: 26, y: y + 28.6, fill: '#2f7d4f' }),
        text('AQUÍ MANDAN ELLOS', { name: 'Frase', font: 'Titan One', size: round ? 4.4 : 5, color: '#fff4dc', y: round ? 19.6 : 21.2, maxW: round ? 38 : 48 }),
        ...(round ? [] : [text('Bruno, Cata, Bondi y Moyo', { name: 'Nombres', font: 'Caveat Variable', weight: 700, size: 4.8, color: '#ffe08a', y: 26, maxW: 44 })]),
      ],
    });
  },
} satisfies Template;
