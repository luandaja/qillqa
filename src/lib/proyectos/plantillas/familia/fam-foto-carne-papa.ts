import { bg, dims, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { girar, hueco } from '../_piezas';

const DATOS = [['ESPECIALIDAD', 'Chistes malos'], ['VENCE', 'Nunca']];

export default {
  order: 31,
  id: 'fam-foto-carne-papa', name: 'Carné oficial de papá', style: 'Fotos', occasion: 'Día del Padre', fits: ['square'],
  make: (s) => {
    const { side } = dims(s);
    return {
      bg: bg({ kind: 'pattern', a: '#cfe0ea', b: '#f3f8fa', pattern: 'ondas', tile: 5, alpha: 0.6 }),
      layers: [
        shape('rect', side + 2, { name: 'Cabecera', h: 18, y: -22.4, fill: '#17476b' }),
        text('CARNÉ OFICIAL', { name: 'Carné', font: 'Archivo Black', size: 2.9, spacing: 0.9, color: '#ffd35c', y: -21.5 }),
        text('DE PAPÁ', { name: 'De quién', font: 'Anton', size: 4.7, spacing: 0.8, color: '#ffffff', y: -16.3 }),
        hueco('rect', 19, -12.2, 0.2, { h: 22, stroke: 1, color: '#17476b' }),
        text('NOMBRE', { name: 'Rótulo nombre', font: 'Bricolage Grotesque Variable', weight: 700, size: 2.5, color: '#17476b', x: 10.5, y: -9.2 }),
        text('Luis Quispe', { name: 'Nombre', font: 'Archivo Black', size: 4, color: '#18211d', x: 10.5, y: -5.4, maxW: 23 }),
        ...DATOS.flatMap(([rotulo, dato], i) => [
          text(rotulo, { name: `Rótulo ${rotulo.toLowerCase()}`, font: 'Bricolage Grotesque Variable', weight: 700, size: 2.5, color: '#17476b', x: 10.5, y: 0 + i * 7.4 }),
          text(dato, { name: dato, font: 'Archivo Black', size: 3.2, color: '#18211d', x: 10.5, y: 3.4 + i * 7.4, maxW: 23 }),
        ]),
        shape('rect', side + 2, { name: 'Pie', h: 14, y: 22.6, fill: '#ffd35c' }),
        text('Jefe del control remoto', { name: 'Cargo', font: 'Bricolage Grotesque Variable', weight: 800, size: 3.5, color: '#17476b', y: 19.6, maxW: 43 }),
        ...girar([
          ring('rounded', 23, 0.8, '#c8202f', { name: 'Marco del sello', h: 6.6 }),
          text('APROBADO', { name: 'Sello', font: 'Archivo Black', size: 3.1, color: '#c8202f' }),
        ], -12, -11.5, 10.6),
      ],
    };
  },
} satisfies Template;
