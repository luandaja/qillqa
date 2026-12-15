import { asset, bg, dims, frame, text, type Template } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

export default {
  order: 37,
  id: 'fiesta-foto-estreno', name: 'Próximo estreno (ecografía)', style: 'Fotos', occasion: 'Baby shower',
  make: (s) => {
    const { round } = dims(s), marco = frame('luces', { a: '#8f1626', b: '#ffd35c', c: '#fff6d8', d: '#ffd35c', width: round ? 5 : 4.6 });
    return {
      bg: bg({ kind: 'solid', a: '#14100f' }),
      frame: marco,
      layers: [
        text('PRÓXIMAMENTE', { name: 'Anuncio', font: 'Bebas Neue', size: round ? 3.6 : 4.2, spacing: round ? 0.6 : 0.9, color: '#ffd35c', x: 0.4, y: round ? -17.6 : -16.8 }),
        hueco('rect', round ? 34 : 36, 0, round ? -4.8 : -4.6, { h: round ? 18.4 : 18.8, stroke: 0.8, color: '#fff6d8', filter: { mode: 'bn', contrast: 10 }, name: 'Ecografía' }),
        text('BEBÉ QUISPE', { name: 'Título', font: 'Anton', size: 6.4, spacing: 0.3, color: '#ffffff', y: round ? 10 : 10.2, maxW: 35 }),
        text('EN SALAS DE PARTO', { name: 'Dónde', font: 'Bebas Neue', size: 3, spacing: 0.4, color: '#fff6d8', y: round ? 15.2 : 14.9, maxW: 30 }),
        text('JUNIO 2027', { name: 'Fecha', font: 'Bebas Neue', size: 3.3, spacing: 0.4, color: '#ffd35c', y: round ? 19 : 18.3 }),
        asset('canchita', 10, { name: 'Canchita', x: round ? 18.4 : 16.6, y: round ? 0.4 : 0.8, rot: 10 }),
      ],
    };
  },
} satisfies Template;
