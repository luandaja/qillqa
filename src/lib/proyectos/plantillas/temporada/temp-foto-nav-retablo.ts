import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

export default {
  order: 32,
  id: 'temp-foto-nav-retablo', name: 'Retablo de la familia', style: 'Andino', occasion: 'Navidad',
  make: (s) => {
    const { round } = dims(s);
    const flores = ([[-18.6, -8, 5.4], [18.6, -8, 5.4], [-18.6, 7, 5.4], [18.6, 7, 5.4]] as const);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#f2b134', b: '#143d59', pattern: 'estrellas', c: '#f2b134', alpha: 0.28, tile: 8 }),
      layers: [
        drawing('M-13-14L-24.6-18L-24.6 17L-13 13Z', [49.2, 35], { name: 'Puerta izquierda', y: 0.5, fill: '#d81e5b' }),
        drawing('M13-14L24.6-18L24.6 17L13 13Z', [49.2, 35], { name: 'Puerta derecha', y: 0.5, fill: '#d81e5b' }),
        drawing('M-14.6-12.6L-23.2-15.8L-23.2 14.8L-14.6 11.6ZM14.6-12.6L23.2-15.8L23.2 14.8L14.6 11.6Z', [46.4, 30.6], { name: 'Filete de las puertas', y: 0.5, filled: false, stroke: 0.6, strokeColor: '#ffd9a0' }),
        ...repetir('flor', 'Flor', flores.map(([x, y, d]) => [x, y, d] as [number, number, number]), { tint: '#ffd35c', group: 'flores' }),
        ...flores.map(([x, y], i) => shape('circle', 1.6, { name: `Botón ${i + 1}`, x, y, fill: '#143d59', group: 'flores' })),
        ...repetir('hoja', 'Hoja', [[-18.8, -2.4, 4.6, -20], [-18.4, 1.6, 4.6, 160], [18.8, -2.4, 4.6, 70], [18.4, 1.6, 4.6, 250]], { tint: '#7fd1ae', group: 'flores' }),
        drawing('M-16.4 5L0-5.6L16.4 5Z', [32.8, 10.6], { name: 'Techo', y: -18.6, fill: '#f2b134' }),
        repetir('estrella-icono', 'Estrella', [[0, -17.2, 5.4]], { tint: '#d81e5b' })[0],
        shape('rect', 29, { name: 'Caja', h: 28.6, y: -0.4, fill: '#f2b134' }),
        hueco('rect', 25.6, 0, -0.4, { h: 25.2 }),
        shape('rect', round ? 35 : 40, { name: 'Base', h: 8, y: 16.6, fill: '#f2b134' }),
        shape('rect', round ? 33 : 38, { name: 'Tabla', h: 6, y: 16.6, fill: '#d81e5b' }),
        text('NUESTRA NAVIDAD', { name: 'Frase', font: 'Alfa Slab One', size: 3.7, color: '#ffffff', y: 16.7, maxW: round ? 30 : 35 }),
        text('Familia Quispe', { name: 'Familia', font: 'Pacifico', size: 4.2, color: '#ffd9a0', y: 24.6, maxW: round ? 26 : 40 }),
      ],
    });
  },
} satisfies Template;
